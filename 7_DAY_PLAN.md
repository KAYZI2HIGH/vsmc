# VSMC Development Timeline (Aligned Phases & Milestones)

## 📅 Overall Timeline: 6 Weeks to MVP

| Phase | Timeline | Corresponding Milestone | Key Deliverables |
|-------|-----------|------------------------|------------------|
| **Phase 1** | Week 1 | **M1 - Foundations** | Landing page, NextAuth + GitHub, header/footer, design system, dark mode |
| **Phase 2** | Week 1 | **M1 - Foundations** | Dashboard UI, Supabase schema, empty states, "New deployment" CTA |
| **Phase 3** | Week 2 | **M2 - Dashboard & Repo Eligibility** | Repo picker UI, GitHub API integration, eligibility checks |
| **Phase 4** | Week 2 | **M2 - Dashboard & Repo Eligibility** | Jobs & logs schema, build logs panel UI, polling mechanism |
| **Phase 5** | Week 3 | **M3 - Jobs & Build Logs Plumbing** | Contract preview, constructor form, stepper layout |
| **Phase 6** | Week 4 | **M4 - Sandbox Compile** | Docker sandbox API, real-time logs, security limits |
| **Phase 7** | Week 5 | **M5 - Deploy Configuration UX** | Constructor validation, mobile optimization, smooth navigation |
| **Phase 8** | Week 5 | **M6 - User-Signed Deployment** | Wallet integration, Celo deployment, success screens |
| **Phase 9** | Week 6 | **M7 - Hardening & Polish** | Error handling, rate limiting, responsive fixes, demo readiness |

## 🎯 Detailed Phase Breakdown

### **Phase 1: Foundation Setup (Week 1)**
**Milestone: M1 - Foundations**
- Landing page with hero section and CTA
- NextAuth + GitHub OAuth implementation
- Header/Footer with wallet connection button
- shadcn design system and dark mode

### **Phase 2: Dashboard Core (Week 1)**
**Milestone: M1 - Foundations**
- Vercel-like dashboard UI
- Supabase deployments table schema
- Empty state with "New deployment" CTA
- Mocked data implementation

### **Phase 3: Repo Integration (Week 2)**
**Milestone: M2 - Dashboard & Repo Eligibility**
- GitHub repo picker with search/pagination
- Eligibility checks for Hardhat projects
- Hardhat config detection
- Contracts folder validation

### **Phase 4: Build System Foundation (Week 2)**
**Milestone: M2 - Dashboard & Repo Eligibility**
- Supabase jobs & job_logs tables
- Build logs panel UI (collapsible)
- Real-time log polling mechanism
- Status transition handling

### **Phase 5: Deployment Configuration (Week 3)**
**Milestone: M3 - Jobs & Build Logs Plumbing**
- Contract name detection and override
- Constructor form (string, uint256, address)
- Stepper layout (Validate → Build → Deploy → Done)
- Mobile-responsive sticky CTA

### **Phase 6: Sandbox Compilation (Week 4)**
**Milestone: M4 - Sandbox Compile**
- Docker containerized compilation
- Real-time log streaming to database
- Security limits (timeout, memory, network)
- Hardhat compilation pipeline

### **Phase 7: User Experience Polish (Week 5)**
**Milestone: M5 - Deploy Configuration UX**
- Advanced form validation
- Mobile optimization
- Smooth step navigation
- Constructor argument handling

### **Phase 8: Blockchain Deployment (Week 5)**
**Milestone: M6 - User-Signed Deployment**
- Wallet integration (Valora/MetaMask)
- Celo Alfajores deployment
- Transaction signing flow
- Success screens with Celoscan links

### **Phase 9: Production Ready (Week 6)**
**Milestone: M7 - Hardening & Polish**
- Comprehensive error handling
- Rate limiting and abuse protection
- UI state management (loading/empty/failed)
- Demo preparation and bug fixes

## 🚀 Optional Post-MVP Phase

### **Phase 10: Advanced Features (Post-MVP)**
**Milestone: M8 - Human Verification**
- Self Protocol integration
- Zero-knowledge proof verification
- Privacy-first human verification
- Sybil attack protection

## 📊 Weekly Focus Summary

- **Week 1-2**: Authentication & UI Foundation
- **Week 3-4**: Build System & Compilation
- **Week 5**: Deployment & Blockchain Integration
- **Week 6**: Polish & Production Readiness

## ✅ Success Metrics

- Week 2: Users can authenticate and browse repos
- Week 4: Real contract compilation with live logs
- Week 5: End-to-end deployment on Celo testnet
- Week 6: Production-ready MVP demo