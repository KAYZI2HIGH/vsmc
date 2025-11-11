# VSMC Copilot Instructions

## Project Overview

**VSMC** ("Vercel for Smart Contracts") is a Next.js + TypeScript application enabling one-click smart contract deployments from GitHub to Celo blockchain. The architecture spans authentication, GitHub API integration, sandboxed compilation, and wallet-signed on-chain deployments.

## Architecture & Key Concepts

### Core Stack

- **Framework**: Next.js 16 (App Router) with React 19
- **Auth**: NextAuth.js v5 (GitHub OAuth) + Supabase Adapter (manages users, sessions, accounts)
- **Styling**: Tailwind CSS v4 + shadcn UI components
- **Blockchain**: Wagmi + Viem for wallet/Celo interaction, RainbowKit for wallet UI
- **State Management**: TanStack React Query
- **Database**: Supabase (authentication via NextAuth adapter, deployments + jobs tables)
- **Backend Services**: Docker sandbox for Hardhat compilation (future)

### Major Data Flows

1. **Auth Flow**: GitHub OAuth → NextAuth session → Protected routes (`app/dashboard`)
2. **Repo Selection**: GitHub OAuth token → Repo picker → Eligibility check (Hardhat structure)
3. **Deployment Flow**: Contract detection → Constructor validation → Compile (sandbox) → Deploy (user-signed via Wagmi)
4. **Async Jobs**: Deployments tracked via `Job` records (validate → compile → deploy states stored in Supabase)

### File Structure & Responsibilities

```
app/
  layout.tsx        # Root layout: AuthProvider, ThemeProvider wrapper
  page.tsx          # Landing page (hero, features, CTAs)
  dashboard/        # Protected route—shows deployment history
  auth/signin/      # Custom GitHub signin UI
  api/auth/[...nextauth]/route.ts
lib/
  auth.ts           # NextAuth config with GitHub provider
  types.d.ts        # TypeScript interfaces (Deployment, Job, ConstructorArg, etc.)
  data.ts           # Dummy data for development (replace with Supabase calls)
  utils.ts          # Helper: cn() for Tailwind merging
components/
  AuthProvider.tsx  # SessionProvider wrapper ("use client")
  Header.tsx        # Navbar with auth state, logo, user avatar
  theme-provider.tsx # next-themes wrapper for dark mode
  ui/               # shadcn primitives (button, input, dialog, etc.)
  sections/         # Page-level sections (hero, features, stats)
```

## Developer Workflows

### Setup & Local Development

```bash
npm install
# Fill in .env.local (see SETUP.md)
npm run dev                 # http://localhost:3000
```

**Key Env Vars** (see `SETUP.md` & `SUPABASE_SETUP.md`):

- `AUTH_SECRET`: Generate via `npx auth secret`
- `AUTH_URL`: http://localhost:3000
- `GITHUB_ID` / `GITHUB_SECRET`: Create OAuth app at https://github.com/settings/developers
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anon key (public)
- `SUPABASE_URL`: Same as NEXT_PUBLIC_SUPABASE_URL
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key (secret, for server-side auth)

### Build & Deployment

```bash
npm run build   # Next.js static build
npm start       # Production server (requires build)
npm run lint    # ESLint check
```

### Development Milestones (from `7_DAY_PLAN.md`)

- **Phase 1**: Landing page + Auth.js v5 + Header/Footer + Dark mode
- **Phase 2**: Dashboard UI + Supabase schema + Empty states
- **Phase 3**: Repo picker + GitHub API + Eligibility checks (Hardhat detection)
- **Phase 4**: Jobs schema + Build logs polling
- **Phase 5**: Contract preview + Constructor form + Stepper (Validate → Build → Deploy)
- **Phase 6**: Docker sandbox compilation
- **Phase 7**: Deployment configuration UX
- **Phase 8**: Wallet integration (Wagmi/RainbowKit) + Celo deployment
- **Phase 9**: Hardening, rate limiting, responsive fixes

## Project-Specific Patterns & Conventions

### 1. **Protected Routes & Authentication**

- Use NextAuth session to guard routes (check `session` in server/client components)
- Example: `app/dashboard/page.tsx` redirects unauthenticated users to `/auth/signin`
- All auth logic originates from `lib/auth.ts` (handlers, signIn, signOut, auth exported)

### 2. **Component Patterns**

- **Server Components (default)**: Preferred for data fetching, layout structure
- **Client Components ("use client")**: Required for interactivity (`Header`, `AuthProvider`, form inputs)
- **shadcn UI**: Used for consistent, accessible UI (button, input, dialog, dropdown-menu, etc.)
- Example: `Header.tsx` uses `useSession()` hook → must be "use client"

### 3. **Styling & Theme**

- **Tailwind CSS v4**: Primary styling approach; use `cn()` utility (`lib/utils.ts`) to merge conflicting classes
- **CSS Variables**: Custom colors via `globals.css` (e.g., `--primary`, `--border`)
- **Dark Mode**: `next-themes` with `ThemeProvider` wrapper in `layout.tsx`
- **Gradients & Animations**: Framer Motion, motion library for advanced animations (e.g., hero section)

### 4. **Type Safety**

- Extend NextAuth types in `lib/types.d.ts` (Session, User interface modules)
- Define domain types (Deployment, Job, ConstructorArg) in same file
- Example types consumed by:
  - `lib/data.ts` (dummy data objects)
  - Components receiving props (e.g., `<DeploymentCard deployment={deployment} />`)
  - API route handlers (request/response typing)

### 5. **Data & State Management**

- **Currently**: Mocked via `lib/data.ts` (dummy objects like `dummyDeployment`, `dummyRepoEligibilityCheck`)
- **Future**: Replace mock calls with Supabase queries (RLS policies, real-time subscriptions)
- **Client State**: TanStack React Query for async server state (queries, mutations, polling)
- Example: Deployment list will query `SELECT * FROM deployments WHERE user_id = $1` with React Query

### 6. **Image & External Assets**

- Allowed domains in `next.config.ts`: `ui.aceternity.com`, `images.unsplash.com`, `assets.aceternity.com`
- Add new domains before using remote images (Next.js `<Image>` component)

## Integration Points & External Dependencies

### GitHub API

- OAuth tokens stored in NextAuth session
- Use tokens to:
  - List user repos (paginated)
  - Check Hardhat structure (hardhat.config.js, contracts/ folder)
  - Clone/download repo for compilation
- Type: `GitHubRepository`, validation logic: `RepoEligibilityCheck`

### Celo Blockchain

- Networks: Alfajores (testnet), Mainnet
- Wallet connection: RainbowKit + Wagmi
- Deployment: User signs via MetaMask/Valora, contract bytecode sent on-chain
- Type: `CeloTransaction`, network config: `CeloNetworkConfig` (from `lib/types.d.ts`)

### Supabase (Future)

- Tables: `deployments`, `jobs`, `job_logs` (schema in types.d.ts)
- RLS policies: Deployments scoped to authenticated user
- Real-time: Job status polling (check `JobStatus` enum)
- **Auth Schema**: Managed by NextAuth.js via `@auth/supabase-adapter` in `next_auth` schema

### Docker Sandbox (Future)

## AI Agent Tools & MCP Servers

AI agents have access to specialized MCP (Model Context Protocol) servers for blockchain and database operations:

### Celo MCP Server

- **Purpose**: Interact with Celo blockchain (Alfajores testnet, Mainnet)
- **Available Operations**:
  - Query contract deployments and transaction history
  - Validate contract addresses on-chain
  - Check network status and gas prices
  - Retrieve deployment receipts and logs
- **Use Cases**: When verifying deployments in Phase 8, checking transaction status, or validating contract addresses before UI display
- **Example**: AI agent can verify a deployment succeeded by querying the transaction hash directly

### Supabase MCP Server

- **Purpose**: Direct database access for schema management, migrations, and data queries
- **Available Operations**:
  - List/create tables and migrations
  - Execute SQL queries safely
  - Manage database schema (deployments, jobs, job_logs)
  - Apply migrations programmatically
  - Query real-time data without REST overhead
- **Use Cases**: When setting up Supabase integration in Phase 2, creating job logging infrastructure in Phase 4, or querying deployment history
- **Schema Reference**: All types defined in `lib/types.d.ts` match Supabase table structures
- **Example**: AI agent can create the jobs table with appropriate columns and RLS policies, or query deployment status across users

**Key Advantage**: AI agents use these MCP servers for direct backend operations (schema setup, migrations, verification), eliminating manual database setup and reducing integration errors.

## Common Tasks & Examples

### Add a New Page

1. Create `app/newpage/page.tsx` (Server Component by default)
2. Import and use existing components from `components/ui/` or `components/sections/`
3. Export metadata for SEO:
   ```typescript
   export const metadata: Metadata = {
     title: "Page Title",
     description: "...",
   };
   ```

### Add a New shadcn UI Component

```bash
npx shadcn@latest add [component-name]  # e.g., npx shadcn@latest add card
```

Located in `components/ui/`, use as:

```tsx
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
```

### Create a Protected API Route

```typescript
// app/api/deployments/route.ts
import { auth } from "@/lib/auth";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user) return new Response("Unauthorized", { status: 401 });
  // Fetch user deployments from Supabase
}
```

### Integrate Supabase (Replace Mock Data)

- Update `lib/data.ts` imports to use `@supabase/supabase-js` client
- Create Supabase tables matching types in `lib/types.d.ts`
- Update React Query hooks to query Supabase instead of returning dummy data

## Edge Cases & Known Constraints

1. **Constructor Validation**: Currently supports `string`, `uint256`, `address`, `bool`, `bytes` (see `ConstructorArgType`). Expand type support in types and form validation.
2. **Repo Eligibility**: Checks for `hardhat.config.js` and `contracts/` folder. Monorepos/Yarn workspaces not yet supported (see `RepoEligibilityCheck.errors`).
3. **Rate Limiting**: GitHub API (60 req/hour unauthenticated, 5000 authenticated). Implement request caching via React Query.
4. **License**: BUSL-1.1 (production use requires commercial license until Change Date).

## Quick Reference

| Pattern               | Location                     | Example                                         |
| --------------------- | ---------------------------- | ----------------------------------------------- |
| Add auth to component | `lib/auth.ts` + "use client" | `Header.tsx`                                    |
| Extend types          | `lib/types.d.ts`             | `ConstructorArg`, `Deployment`                  |
| Mock data             | `lib/data.ts`                | `dummyDeployment`                               |
| Style with Tailwind   | Any component                | `className="flex gap-4 bg-muted p-4"`           |
| Dark mode             | `ThemeProvider` in layout    | `theme="dark"` applied via CSS                  |
| Async operations      | `TanStack React Query`       | Future: `useQuery(["deployments"], ...)`        |
| Protected routes      | Check `session` in component | `if (!session) return redirect("/auth/signin")` |

| MCP: Celo Blockchain | Celo MCP Server | Query deployments, validate addresses, check gas |
| MCP: Database Schema | Supabase MCP Server | Create migrations, manage tables, query data |

---

**Last Updated**: November 2025  
**Branch**: `feat/auth-landing-foundations`  
For questions, refer to `SETUP.md`, `7_DAY_PLAN.md`, or `CONTRIBUTING.md`.
