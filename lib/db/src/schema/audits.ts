import { pgTable, text, timestamp, integer, jsonb, uuid } from "drizzle-orm/pg-core";

export const auditsTable = pgTable("audits", {
  id: uuid("id").primaryKey().defaultRandom(),
  url: text("url").notNull(),
  finalUrl: text("final_url").notNull(),
  scoreOverall: integer("score_overall").notNull(),
  scorePerformance: integer("score_performance").notNull(),
  scoreSeo: integer("score_seo").notNull(),
  scoreAccessibility: integer("score_accessibility").notNull(),
  scoreConversion: integer("score_conversion").notNull(),
  summary: text("summary").notNull(),
  findings: jsonb("findings").notNull(),
  signals: jsonb("signals").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Audit = typeof auditsTable.$inferSelect;
