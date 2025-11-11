#!/usr/bin/env node

/**
 * This script helps run Supabase migrations via the Supabase MCP server.
 *
 * Usage:
 * node scripts/migrate.js
 *
 * Ensure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in .env.local
 */

const fs = require("fs");
const path = require("path");

console.log("🚀 VSMC Supabase Migration Guide");
console.log("=================================\n");

console.log("To complete Milestone 1, run these SQL migrations in order:\n");

const migrations = [
  {
    file: "supabase-migrations/001_create_nextauth_schema.sql",
    name: "NextAuth Schema & Tables",
    description:
      "Creates next_auth schema with users, sessions, accounts tables",
  },
  {
    file: "supabase-migrations/002_create_deployments_table.sql",
    name: "Deployments Table",
    description: "Creates deployments table for storing contract deployments",
  },
];

migrations.forEach((migration, index) => {
  console.log(`\n${index + 1}. ${migration.name}`);
  console.log(`   📄 File: ${migration.file}`);
  console.log(`   📝 ${migration.description}`);
  console.log(`   Steps:`);
  console.log(`      a) Open: https://app.supabase.com/project/_/sql/new`);
  console.log(`      b) Copy content from: ${migration.file}`);
  console.log(`      c) Paste into SQL Editor`);
  console.log(`      d) Click "Run"`);
});

console.log("\n\n3. Expose next_auth schema in Supabase API");
console.log("   Steps:");
console.log("      a) Go to: Supabase Dashboard → Settings → API");
console.log("      b) Find 'Exposed schemas'");
console.log("      c) Add 'next_auth' to the list");
console.log("      d) Save\n");

console.log("✅ After completing these steps:");
console.log("   - AuthJS will manage all authentication via Supabase");
console.log("   - Deployments data will be securely stored");
console.log("   - Row-level security (RLS) policies protect user data");
console.log("   - Milestone 1 will be COMPLETE! 🎉\n");

// Print actual SQL snippets for reference
console.log("\n📋 SQL PREVIEW:");
console.log("=" * 50);

migrations.forEach((migration) => {
  const filePath = path.join(process.cwd(), migration.file);
  if (fs.existsSync(filePath)) {
    const sql = fs.readFileSync(filePath, "utf-8");
    console.log(`\n\n### ${migration.name} ###\n`);
    console.log(sql.substring(0, 500) + "...\n");
  }
});
