import fs from "fs";
import path from "path";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";
import * as schema from "./schema";

const root = process.cwd();
const candidates = [".env.local", ".env", path.join("public", ".env.local")];

for (const rel of candidates) {
  const p = path.join(root, rel);
  if (fs.existsSync(p)) {
    config({ path: p });
    break;
  }
}

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error(
    `No DATABASE_URL found. Checked: ${candidates.join(
      ", "
    )}. Move your .env file to the project root (e.g. .env.local) or set DATABASE_URL in the environment.`
  );
}

const sql = neon(databaseUrl);
export const db = drizzle(sql, { schema });
