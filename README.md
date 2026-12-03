# ShareSphere

**ShareSphere** is a hyper-local neighborhood assistance platform where neighbors connect, share skills, request assistance, and build community trust. Built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, **Sanity CMS**, **Clerk Authentication**, and the **Vercel AI SDK**.

---

## 🌟 Overview & Key Capabilities

- **Neighborhood Hubs**: Dedicated community spaces organized by neighborhood with local feeds, member participation, and neighborhood creation.
- **Mutual Aid Workflows**: Dual-mode posting supporting **Offer Help** and **Request Help** workflows across 15 community categories (Childcare, Elder Care, Tutoring, Home & Garden, Pet Care, Grocery Runs, Tech Support, etc.).
- **Interactive Discussions & Voting**: Nested threaded comments, karma/voting mechanism on posts and replies, and real-time relative timestamps.
- **User Activity Profiles**: User dashboards tracking contributions, help offered vs. requested ratios, post history, and community comments.
- **AI-Powered Content Moderation**: Integrated background moderation pipeline powered by the **Vercel AI SDK** (`@ai-sdk/openai`) and **Clerk Agent Toolkit** to inspect newly published content against community guidelines.
- **Built-in CMS Studio**: Embedded Sanity Studio mounted under `/studio` with complete schema definitions for posts, neighborhoods, comments, users, and votes.
- **Demo Seeding Suite**: Built-in CLI and authenticated API routes to seed realistic neighborhood data (Chandigarh community with sample users, posts, and discussions).

---

## ⚙️ Engineering Highlights

- **Server-first rendering**: Feeds, profiles, and neighborhood pages are React Server Components; per-post votes, vote status, and comments are fetched in parallel (`Promise.all`) to avoid request waterfalls.
- **Tag-based caching**: All GROQ reads go through a single `sanityFetch` helper that uses the Next.js data cache with per-entity tags; Server Actions call `revalidateTag` so only affected data is refreshed after a mutation.
- **Type-safe queries**: Query result types are generated from the Sanity schema with `sanity typegen`, keeping UI components in sync with the content model.
- **Graceful degradation**: The app builds and renders without Sanity credentials, and failed CMS reads resolve to empty states instead of crashing the page.
- **Non-blocking AI moderation**: New posts are screened by an LLM with tool calls (censor content, report user); moderation failures never block publishing.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack, React Server Components)
- **UI Library**: [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [Lucide Icons](https://lucide.dev/)
- **State & Mutations**: Next.js Server Actions with tag-based cache revalidation (`revalidateTag`)
- **Content Platform / Database**: [Sanity CMS](https://www.sanity.io/) (GROQ queries, next-sanity, Vision plugin)
- **Authentication**: [Clerk](https://clerk.com/) (Middleware session protection, UserButton, modal auth)
- **AI Moderation**: [Vercel AI SDK](https://sdk.vercel.ai/) (`ai`, `@ai-sdk/openai`, `@clerk/agent-toolkit`)
- **Language & Runtime**: TypeScript 5 (Sanity TypeGen for query result types), Node.js 20+, pnpm

---

## 📁 Project Structure

```
ShareSphere/
├── action/                  # Next.js Server Actions (mutations)
│   ├── createPost.ts        # Post creation with image upload & AI moderation
│   ├── createComment.ts     # Threaded comment creation
│   ├── createCommunity.ts   # Neighborhood creation & slug sanitization
│   ├── upvote.ts / downvote.ts  # Voting logic
│   ├── deletePost.ts / deleteComment.ts  # Soft deletes
│   └── reportContent.ts     # User moderation reporting
├── app/                     # Next.js App Router
│   ├── (admin)/             # Admin route group (Studio, Seed controls)
│   │   ├── seed/            # Seeder admin UI
│   │   └── studio/          # Embedded Sanity Studio (/studio)
│   ├── (app)/               # Primary application route group
│   │   ├── create-post/     # Dynamic post creation form
│   │   ├── help-needed/     # Filtered feed for help requests
│   │   ├── neighborhood/    # Canonical neighborhood views (/neighborhood/[slug])
│   │   ├── search/          # Neighborhood discovery search
│   │   └── user/            # User profile dashboard (/user/[username])
│   ├── api/seed/chandigarh/ # Protected seeding API endpoint
│   ├── globals.css          # Tailwind CSS v4 theme variables
│   └── layout.tsx           # Root layout with ClerkProvider and AppSidebar
├── components/              # Modular UI components
│   ├── admin/               # Admin seed controls
│   ├── comment/             # Comment list, reply, and input components
│   ├── header/              # Top navigation bar & action buttons
│   ├── post/                # Post cards, feeds, filters, and forms
│   ├── subreddit/           # Neighborhood selector combobox
│   └── ui/                  # Shadcn / Radix UI primitive components
├── sanity/                  # Sanity CMS schemas, client, and GROQ queries
│   ├── lib/                 # Typed queries for posts, comments, neighborhoods, users
│   └── schemaTypes/         # Sanity schemas (post, comment, subreddit, user, vote)
└── scripts/                 # CLI seed runner and data generators
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ installed
- A [Clerk](https://clerk.com/) account for authentication
- A [Sanity](https://www.sanity.io/) project for data storage
- *(Optional)* An [OpenAI](https://platform.openai.com/) API key for AI moderation

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/pratstick/ShareSphere.git
   cd ShareSphere
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Configure environment variables**:
   Create a `.env.local` file from the example template:
   ```bash
   cp .env.example .env.local
   ```

   Populate `.env.local`:
   ```env
   # Sanity CMS
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_READ_TOKEN=your_sanity_read_token
   SANITY_API_ADMIN_TOKEN=your_sanity_admin_token

   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...

   # OpenAI (Optional - for AI content moderation)
   OPENAI_API_KEY=your_openai_api_key

   # Base URL
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

4. **Run development server**:
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application.

5. **Seed Demo Neighborhood Data (Optional)**:
   ```bash
   pnpm seed:chandigarh
   ```

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts Next.js development server with Turbopack |
| `pnpm build` | Compiles optimized production build with static prerendering |
| `pnpm start` | Runs the production build server |
| `pnpm typegen` | Extracts Sanity schema and generates TypeScript types |
| `pnpm seed:chandigarh` | Seeds the Chandigarh demo neighborhood with sample posts and discussions |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
