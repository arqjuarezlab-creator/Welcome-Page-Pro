import { Router, type IRouter } from "express";
import { schemas } from "@workspace/api-zod";
import * as cheerio from "cheerio";
import { eq } from "drizzle-orm";
import { auditsTable } from "@workspace/db/schema";
import { anthropic } from "@workspace/integrations-anthropic-ai";
import { db } from "../lib/db";

const router: IRouter = Router();

type Signals = {
  statusCode: number;
  responseTimeMs: number;
  htmlBytes: number;
  title: string | null;
  description: string | null;
  h1Count: number;
  imgCount: number;
  imgWithoutAlt: number;
  linkCount: number;
  hasViewport: boolean;
  hasOgImage: boolean;
  hasFavicon: boolean;
  hasCanonical: boolean;
  usesHttps: boolean;
  scriptCount: number;
  cssCount: number;
  wordCount: number;
};

function normalizeUrl(input: string): string {
  let u = input.trim();
  if (!/^https?:\/\//i.test(u)) u = "https://" + u;
  return u;
}

async function fetchAndAnalyze(rawUrl: string): Promise<{ finalUrl: string; signals: Signals; htmlSnippet: string }> {
  const url = normalizeUrl(rawUrl);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  const start = Date.now();
  let response: Response;
  try {
    response = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent": "AuroraBot/1.0 (+https://aurora.mx) Mozilla/5.0",
        "Accept": "text/html,application/xhtml+xml",
      },
    });
  } finally {
    clearTimeout(timeout);
  }
  const responseTimeMs = Date.now() - start;
  const html = await response.text();
  const finalUrl = response.url || url;
  const $ = cheerio.load(html);

  const title = $("head > title").first().text().trim() || null;
  const description = $('meta[name="description"]').attr("content")?.trim() || null;
  const h1Count = $("h1").length;
  const imgs = $("img");
  const imgCount = imgs.length;
  let imgWithoutAlt = 0;
  imgs.each((_, el) => {
    const alt = $(el).attr("alt");
    if (!alt || !alt.trim()) imgWithoutAlt++;
  });
  const linkCount = $("a[href]").length;
  const hasViewport = $('meta[name="viewport"]').length > 0;
  const hasOgImage = $('meta[property="og:image"]').length > 0;
  const hasFavicon = $('link[rel*="icon"]').length > 0;
  const hasCanonical = $('link[rel="canonical"]').length > 0;
  const scriptCount = $("script").length;
  const cssCount = $('link[rel="stylesheet"]').length;
  const text = $("body").text().replace(/\s+/g, " ").trim();
  const wordCount = text ? text.split(" ").length : 0;

  const signals: Signals = {
    statusCode: response.status,
    responseTimeMs,
    htmlBytes: Buffer.byteLength(html, "utf8"),
    title,
    description,
    h1Count,
    imgCount,
    imgWithoutAlt,
    linkCount,
    hasViewport,
    hasOgImage,
    hasFavicon,
    hasCanonical,
    usesHttps: finalUrl.startsWith("https://"),
    scriptCount,
    cssCount,
    wordCount,
  };

  // Snippet of meaningful content for the LLM
  const headings: string[] = [];
  $("h1, h2, h3").each((_, el) => {
    const t = $(el).text().replace(/\s+/g, " ").trim();
    if (t) headings.push(`${el.tagName.toUpperCase()}: ${t}`);
  });
  const snippet = [
    `URL: ${finalUrl}`,
    `TITLE: ${title ?? "(sin título)"}`,
    `META DESCRIPTION: ${description ?? "(sin meta description)"}`,
    `HEADINGS:\n${headings.slice(0, 30).join("\n")}`,
    `BODY (primeras 1500 palabras):\n${text.split(" ").slice(0, 1500).join(" ")}`,
  ].join("\n\n");

  return { finalUrl, signals, htmlSnippet: snippet };
}

const PROMPT = `Eres Aurora, una auditora senior de sitios web especializada en SEO, performance, accesibilidad, conversión, copy y diseño. Audiences: empresas y marcas de LATAM (México principalmente). Tono: humano, claro, cordial, en español de México, tuteando al lector. Sin emojis. Sé honesta y específica.

Recibirás señales medidas del sitio y un fragmento del contenido. Devuelve ÚNICAMENTE un objeto JSON válido con esta forma exacta:

{
  "scoreOverall": 0-100,
  "scorePerformance": 0-100,
  "scoreSeo": 0-100,
  "scoreAccessibility": 0-100,
  "scoreConversion": 0-100,
  "summary": "Resumen ejecutivo de 2-3 oraciones, cálido y honesto, en español de México.",
  "findings": [
    {
      "title": "Título corto y específico del hallazgo",
      "description": "Qué encontraste y por qué importa (1-3 oraciones).",
      "severity": "critico|alto|medio|bajo",
      "category": "seo|performance|accesibilidad|conversion|copy|diseno|seguridad",
      "impact": "Impacto esperado si se atiende (negocio).",
      "recommendation": "Acción concreta y accionable."
    }
  ]
}

Reglas:
- Devuelve entre 6 y 10 hallazgos, ordenados de mayor a menor severidad.
- Calibra los scores con base en las señales medidas, no inventes métricas.
- Si el HTML es muy grande o lento, baja performance. Si faltan title/description/canonical/viewport, baja SEO. Si imgWithoutAlt es alto, baja accesibilidad. Si no hay CTAs claras o copy débil, baja conversión.
- Recommendations específicas: menciona qué cambiar, dónde y cómo medir el resultado.
- NO incluyas texto fuera del JSON. NO uses bloques markdown.`;

async function generateReport(signals: Signals, snippet: string) {
  const userMessage = `SEÑALES MEDIDAS:\n${JSON.stringify(signals, null, 2)}\n\nCONTENIDO:\n${snippet}`;
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: PROMPT,
    messages: [{ role: "user", content: userMessage }],
  });
  const block = message.content[0];
  const text = block && block.type === "text" ? block.text : "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("La IA no devolvió un JSON válido");
  const parsed = JSON.parse(jsonMatch[0]);
  return parsed as {
    scoreOverall: number;
    scorePerformance: number;
    scoreSeo: number;
    scoreAccessibility: number;
    scoreConversion: number;
    summary: string;
    findings: Array<{
      title: string;
      description: string;
      severity: "critico" | "alto" | "medio" | "bajo";
      category: "seo" | "performance" | "accesibilidad" | "conversion" | "copy" | "diseno" | "seguridad";
      impact: string;
      recommendation: string;
    }>;
  };
}

router.post("/audits", async (req, res) => {
  const parsed = schemas.CreateAuditBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "URL inválida" });
  }
  try {
    const { finalUrl, signals, htmlSnippet } = await fetchAndAnalyze(parsed.data.url);
    const report = await generateReport(signals, htmlSnippet);
    const [row] = await db
      .insert(auditsTable)
      .values({
        url: parsed.data.url,
        finalUrl,
        scoreOverall: report.scoreOverall,
        scorePerformance: report.scorePerformance,
        scoreSeo: report.scoreSeo,
        scoreAccessibility: report.scoreAccessibility,
        scoreConversion: report.scoreConversion,
        summary: report.summary,
        findings: report.findings,
        signals,
      })
      .returning();
    res.status(201).json({
      id: row.id,
      url: row.url,
      finalUrl: row.finalUrl,
      scoreOverall: row.scoreOverall,
      scorePerformance: row.scorePerformance,
      scoreSeo: row.scoreSeo,
      scoreAccessibility: row.scoreAccessibility,
      scoreConversion: row.scoreConversion,
      summary: row.summary,
      findings: row.findings,
      signals: row.signals,
      createdAt: row.createdAt.toISOString(),
    });
  } catch (err) {
    req.log?.error({ err }, "audit failed");
    const message = err instanceof Error ? err.message : "No pudimos analizar la URL";
    res.status(502).json({ error: `No pudimos analizar la URL: ${message}` });
  }
});

router.get("/audits/:id", async (req, res) => {
  const { id } = req.params;
  const rows = await db.select().from(auditsTable).where(eq(auditsTable.id, id)).limit(1);
  const row = rows[0];
  if (!row) return res.status(404).json({ error: "Auditoría no encontrada" });
  res.json({
    id: row.id,
    url: row.url,
    finalUrl: row.finalUrl,
    scoreOverall: row.scoreOverall,
    scorePerformance: row.scorePerformance,
    scoreSeo: row.scoreSeo,
    scoreAccessibility: row.scoreAccessibility,
    scoreConversion: row.scoreConversion,
    summary: row.summary,
    findings: row.findings,
    signals: row.signals,
    createdAt: row.createdAt.toISOString(),
  });
});

export default router;
