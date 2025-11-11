# Supabase Setup Guide

## Quick Setup (Manual via Supabase UI)

### 1. Create NextAuth Schema

Go to your Supabase Dashboard → SQL Editor → Create a new query → Copy and paste the content of:
`supabase-migrations/001_create_nextauth_schema.sql`

Then click **Run**.

### 2. Create Deployments Table

Go to Supabase Dashboard → SQL Editor → Create a new query → Copy and paste the content of:
`supabase-migrations/002_create_deployments_table.sql`

Then click **Run**.

### 3. Expose next_auth Schema in API

Go to your Supabase Dashboard → Settings → API → **Exposed schemas**

Add `next_auth` to the list of exposed schemas (comma-separated).

Example:

```
public, storage, graphql_public, next_auth
```

Save.

---

## Alternative: Using Supabase CLI (If Installed)

```bash
# 1. Link your local project to Supabase
supabase link --project-ref <your-project-ref>

# 2. Push migrations to Supabase
supabase db push
```

---

## Verify Setup

1. In Supabase Dashboard, navigate to **Table Editor**
2. You should see these schemas/tables:

   - `next_auth` schema with tables: `users`, `sessions`, `accounts`, `verification_tokens`
   - `public` schema with table: `deployments`

3. Try signing in via GitHub in the app at `http://localhost:3000/auth/signin`

---

## Troubleshooting

**Error: "Policy already exists"**

- Drop the existing policy first:
  ```sql
  DROP POLICY IF EXISTS "Users can view their own deployments" ON public.deployments;
  ```

**RLS Errors after signin**

- Ensure `next_auth` schema is exposed in Supabase API settings
- Verify `auth.uid()` function exists in `next_auth` schema

**No data appearing in deployments**

- Check RLS policies are set correctly
- Verify `user_id` matches authenticated user's UUID from `next_auth.users`
