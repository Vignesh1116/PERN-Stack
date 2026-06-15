import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";

// initialize SQLite connection
const sqlite = new Database("sqlite.db");
console.log("Database connected successfully ✅");

export const db = drizzle(sqlite, { schema });
