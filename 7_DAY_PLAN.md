## Milestone Plan (Realistic, Phase-Based)

Assumptions

- Tech stack: Next.js, NextAuth with Supabase adapter (Supabase as DB), Next.js API routes for backend.
- Users connect Valora (WalletConnect) or MetaMask only when needed (deploy/sign). A header Connect button is available anytime.
- Scope constrained to standard Hardhat repos (hardhat.config.{js,ts} at root, contracts/ present).
- Single-contract deploy; constructor types limited to string, uint256, address.
- Minimal backend appears later, only to sandbox-compile and return ABI/bytecode, with user-visible build logs.

---

### Phase 1 (Week 1–2): Foundations & Landing

- Landing page: hero section, feature highlights, CTA (Get started)
- Auth: NextAuth + GitHub (sign in/out flows), session persistence
- Header/footer: brand, optional Connect Wallet button
- Theming & design system: shadcn components, typography, dark mode
- Deliverable: Production-quality landing + auth with consistent styling

### Phase 2 (Week 3): Dashboard & Data Model

- Dashboard route: previous deployments list (schema only; use mocked data first)
- Empty state with “New deployment” CTA
- Supabase schema (tables): deployments (userId, repoFullName, contractName, network, address, createdAt, status)
- Deliverable: Vercel-like dashboard UI wired to Supabase (CRUD for deployments later)

### Phase 3 (Week 4): Repo Picker & Eligibility

- Repo picker UI with search/pagination using GitHub API
- Eligibility check (no clone):
  - hardhat.config.js/ts present at root
  - contracts/ with at least one .sol
  - Optional: package.json includes hardhat dep
- Show “Eligible / Not supported” with reasons and link to “What’s supported”
- Deliverable: Eligibility UI and gating before build

### Phase 4 (Week 5): Jobs & Build Logs Schema

- Supabase tables:
  - jobs: id, userId, repoFullName, status (pending|installing|compiling|success|error), createdAt, updatedAt, errorMessage, artifactContractName, network
  - job_logs: id, jobId, ts, level (info|warn|error), source (clone|npm|hardhat), line
- UI: Build Logs panel (collapsible), polling for logs by jobId
- Deliverable: Log plumbing in place (UI + DB), still mocked backend

### Phase 5 (Week 6): Contract & Constructor UX

- Contract preview: detect candidate contract name (naive) with user override
- Constructor form UI for string, uint256, address with validation
- Stepper layout: Validate → Build → Deploy → Done; mobile sticky CTA
- Deliverable: Polished deploy configuration screen

### Phase 6 (Week 7–8): Sandbox Compile API + Real Logs

- Next.js API route to: clone repo → Docker → npm install → hardhat compile
- Emit logs to job_logs in near-real-time; update jobs.status across phases
- Enforce Docker limits: timeout, memory cap, block outbound network after install
- FE calls compile; shows live logs; on success, proceeds to Deploy
- Deliverable: End-to-end compile with logs on Alfajores (no deploy yet)

### Phase 7 (Week 9): User-Signed Deployment

- Wallet deploy path using wagmi/ethers `deployContract`
- Prompt wallet only at Deploy step; user pays gas
- Success UI: contract address, tx hash, Celoscan links, copy buttons
- Deliverable: End-to-end deploy on Alfajores using connected wallet

### Phase 8 (Week 10): Hardening & UX Polish

- Better errors: invalid repo, compile errors, constructor mismatch, wrong network, user rejection
- Rate limits per user; abuse protection; ensure no secret leakage in logs
- Cleanup UI states (loading, empty, failed), toasts, responsive fixes
- Deliverable: Demo-ready MVP with guardrails and smooth UX

---

### Optional Phase 9 (Post-MVP): Self Protocol & Verification

- Add verification step before deployment (preflight):
  - Show summary of repo + contract + constructor args
  - Explicit user confirmation UI gate
- Persist verification status (boolean) in Supabase (e.g., deployments.verificationPassed)
- Integrate Self SDK in the frontend (non-PII usage):
  - Use Self SDK to attest a simple verification signal for the deployment flow
  - Keep storage minimal (boolean + timestamp), no personal data
- Deliverable: Verified deploys with minimal, privacy-first signals

---

## Milestones

### M1 — Foundations (4 days)

Establish a production-quality base: responsive landing page, authentication, and design system. Users can sign in with GitHub and navigate a cohesive UI.

- Deliverables: Landing (hero, CTA), NextAuth + GitHub with session persistence, header/footer, shadcn theming, dark mode.
- Acceptance: CI/build passes; GitHub login works end-to-end.

### M2 — Dashboard & Repo Eligibility (4 days)

Introduce a Vercel-like dashboard and a gated repo selection flow that validates standard Hardhat structure via GitHub API before proceeding.

- Deliverables: Dashboard (list view + empty state + “New deployment”), Repo Picker (search/pagination), Eligibility checks (hardhat.config, contracts/, optional hardhat dep).
- Acceptance: Sign in → pick repo → see eligibility status and reasons.

### M3 — Jobs & Build Logs Plumbing (1 week)

Lay the groundwork for build observability with a jobs model and structured logs. Frontend polling renders log lines in real time.

- Deliverables: Supabase tables (jobs, job_logs), Build Logs panel UI (collapsible), polling by jobId.
- Acceptance: Logs render from mocked backend; status transitions visible.

### M4 — Sandbox Compile (1 Week)

Run real compiles in a Docker sandbox with security and resource limits. Stream logs and update job status throughout the pipeline.

- Deliverables: API route (clone → Docker → npm install → hardhat compile), real-time log emission to job_logs, status transitions, outbound network blocked post-install, time/memory caps.
- Acceptance: Eligible repo compiles; artifacts returned; logs and statuses visible.

### M5 — Deploy Configuration UX (1 week)

Deliver a polished configuration stepper to preview contract details and provide constructor inputs with strong validation.

- Deliverables: Contract name preview + manual override; constructor form (string, uint256, address); stepper (Validate → Build → Deploy → Done); mobile sticky CTA.
- Acceptance: Validation solid; clear errors; smooth navigation on mobile/desktop.

### M6 — User-Signed Deployment (4 days)

Enable user-paid deploys on Celo (Alfajores) using wallet prompts only at the final step, and present a professional success summary.

- Deliverables: wagmi/ethers `deployContract` wiring; wallet prompt at Deploy only; success screen with contract address, tx hash, Celoscan links, copy buttons.
- Acceptance: Successful deploy flow from eligible repo to Alfajores.

### M7 — Hardening & UX Polish (2 days)

Improve resilience, error handling, and experience. Add rate limiting and ensure secrets do not leak into logs; refine states and toasts.

- Deliverables: Error surfaces (invalid repo, compile errors, constructor mismatch, wrong network, user rejection), rate limiting/abuse guards, safe logging, loading/empty/failed states.
- Acceptance: Smooth demo with graceful error paths and responsive UI.

### M8 — Human Verification with Self Protocol (Post‑MVP, Optional)

Self is a privacy‑first identity protocol that uses zero‑knowledge proofs to verify users are human without revealing personal information. Integrate Self to gate deployments behind a human verification step.

- Deliverables:
  - Integrate Self SDK in the frontend to request and receive a ZK proof of humanity
  - Verify the proof (client-side or via an API verifier) and persist `isHumanVerified` (boolean) and `humanVerifiedAt` (timestamp) in Supabase (e.g., on `deployments` or per-user)
  - Gate the Deploy step on successful human verification; no personal data stored (only boolean/timestamp)
- Acceptance: User completes Self verification, proof is verified, boolean/timestamp stored, and Deploy proceeds only after verification

Out of Scope (for MVP)

- Non-standard Hardhat setups, monorepos, Foundry
- Multi-contract deployments
- Complex constructor types (arrays, structs, nested tuples)
- Managed wallets, MPC/Privy, or gas abstraction

Notes

- Mock aggressively to keep UI moving while backend stabilizes.
- Target Alfajores first; add Mainnet when stable.
- Treat durations as estimates—optimize for quality over speed.
