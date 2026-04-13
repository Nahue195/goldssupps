import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Use a fallback placeholder so neon() doesn't throw at build time
// (it only connects when an actual query is executed)
const sql = neon(
  process.env.DATABASE_URL ?? "postgresql://placeholder:placeholder@placeholder/placeholder"
);

export const db = drizzle(sql, { schema });

export * from "./schema";
