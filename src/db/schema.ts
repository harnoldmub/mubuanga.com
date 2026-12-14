import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const quoteRequests = pgTable("quote_requests", {
  id: uuid("id").defaultRandom().primaryKey(),
  firstName: text("first_name"),
  projectType: text("project_type").notNull(),
  projectDescription: text("project_description").notNull(),
  deadline: text("deadline").notNull(),
  budgetRange: text("budget_range"),
  currency: text("currency").notNull().default("EUR"),
  contactMethod: text("contact_method").notNull(),
  email: text("email"),
  phone: text("phone"),
  countryCode: text("country_code"),
  sourcePage: text("source_page"),
  relatedProject: text("related_project"),
  relatedService: text("related_service"),
  status: text("status").notNull().default("Nouveau"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export type QuoteRequestRow = typeof quoteRequests.$inferSelect;
export type NewQuoteRequestRow = typeof quoteRequests.$inferInsert;
