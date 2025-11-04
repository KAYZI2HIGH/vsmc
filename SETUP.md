# VSMC Setup Guide

## Day 1 Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# NextAuth Configuration
NEXTAUTH_SECRET=your-secret-key-here-generate-a-random-string
NEXTAUTH_URL=http://localhost:3000

# GitHub OAuth
GITHUB_ID=your-github-client-id
GITHUB_SECRET=your-github-client-secret
```

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Set up GitHub OAuth**:

   - Go to [GitHub Developer Settings](https://github.com/settings/developers)
   - Create a new OAuth App
   - Set the callback URL to: `http://localhost:3000/api/auth/callback/github`
   - Copy Client ID and Client Secret to `.env.local`

3. **Generate NEXTAUTH_SECRET**:

   ```bash
   openssl rand -base64 32
   ```

   Or use any random string generator.

4. **Run the development server**:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Day 1 Deliverables ✅

- ✅ **Beautiful Landing Page** - Modern gradient hero with animated elements using shadcn components
- ✅ **NextAuth Setup** - Complete GitHub OAuth integration with session management
- ✅ **Styled Header** - Gradient logo, auth state, user avatar with smooth transitions
- ✅ **Sign-in Page** - Professional card-based UI with GitHub integration
- ✅ **Dashboard Skeleton** - Empty state with Vercel-inspired design
- ✅ **shadcn UI Components** - Button, Card, Badge components installed and configured
- ✅ **Responsive Design** - Mobile-first, dark mode support throughout

## What's Next (Day 2)

- Build dashboard with actual deployment data from Supabase
- Add "New Deployment" flow
- Repo picker UI
- Eligibility checking logic
