import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "./schema";

let tableEnsured = false;

export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    return null;
  }
  const sql = neon(url);
  return { db: drizzle(sql, { schema }), sql };
}

export async function ensureQuoteRequestsTable() {
  const conn = getDb();
  if (!conn) return null;
  if (!tableEnsured) {
    await conn.sql`
      CREATE TABLE IF NOT EXISTS quote_requests (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        first_name text,
        project_type text NOT NULL,
        project_description text NOT NULL,
        deadline text NOT NULL,
        budget_range text,
        currency text NOT NULL DEFAULT 'EUR',
        contact_method text NOT NULL,
        email text,
        phone text,
        country_code text,
        source_page text,
        related_project text,
        related_service text,
        status text NOT NULL DEFAULT 'Nouveau',
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      )
    `;
    tableEnsured = true;
  }
  return conn.db;
}
