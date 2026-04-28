# Cloudflare & Convex Full-Stack Starter

This is a production-ready starter template for building full-stack applications using Cloudflare Workers for the backend, Convex for the database and authentication, and React/Vite for the frontend.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/fakesomebody1/sahabat-kopi-ubud-app)

## Key Features

- **Serverless Backend:** Cloudflare Workers for a scalable, low-latency API layer, with routing handled by Hono.
- **Real-time Database:** Convex provides a fully-managed, real-time database with TypeScript-native data modeling and querying.
- **Authentication:** Secure and easy-to-implement authentication (password-based and anonymous) powered by `@convex-dev/auth`.
- **File Storage:** Integrated file upload and storage management via Convex File Storage.
- **Modern Frontend:** A fast and responsive frontend built with React, Vite, and TypeScript.
- **UI Components:** Styled with Tailwind CSS and includes a pre-configured set of accessible components from Shadcn/ui.
- **Type-Safe:** End-to-end type safety from the database schema to the frontend components.
- **Ready to Deploy:** Streamlined deployment process for both Convex backend and Cloudflare services.

## Technology Stack

- **Backend:** Cloudflare Workers, Hono
- **Database & Auth:** Convex
- **Frontend:** React, Vite, React Router, TanStack Query
- **Styling:** Tailwind CSS, Shadcn/ui
- **Language:** TypeScript
- **Package Manager:** Bun
- **Deployment:** Wrangler CLI, Convex CLI

## Prerequisites

Before you begin, ensure you have the following installed:
- [Bun](https://bun.sh/) (v1.0 or higher)
- A [Cloudflare Account](https://dash.cloudflare.com/sign-up)
- A [Convex Account](https://convex.dev/)

You will also need to be logged into both the Wrangler and Convex CLIs:
```bash
bunx wrangler login
bunx convex login
```

## Getting Started

Follow these steps to get your project up and running locally.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Install Dependencies

Install all project dependencies using Bun.

```bash
bun install
```

### 3. Initialize Convex

Set up your Convex backend. This command will walk you through creating a new project if you haven't already.

```bash
bunx convex dev
```

After running this command, Convex will create a `.env.local` file with your `VITE_CONVEX_URL`. Keep the `convex dev` process running in a separate terminal to get live updates.

### 4. Configure Environment Variables

Your Convex backend requires a few environment variables for authentication and email services. Set these in the [Convex Dashboard](https://dashboard.convex.dev) under your project's settings (`Settings -> Environment Variables`).

- `CONVEX_SITE_URL`: The public URL of your deployed Cloudflare application (e.g., `https://my-app.pages.dev`). For local development, `convex dev` handles this automatically.
- `ANDROMO_SMTP_URL`: The URL for your email sending service.
- `ANDROMO_SMTP_API_KEY`: The API key for your email sending service.

*Note: The `ANDROMO_*` variables are only required if you use the password-based authentication which sends OTP emails.*

### 5. Start the Development Server

Run the development server, which starts both the Vite frontend and a local instance of the Cloudflare Worker.

```bash
bun run dev
```

Your application should now be running on `http://localhost:3000`.

## Development

The `bun run dev` command is your primary tool for local development. It uses `vite` to serve the frontend with Hot Module Replacement (HMR) and runs a local development server for your Cloudflare Worker.

- **Frontend:** All frontend code is located in the `src` directory. Changes here will be reflected instantly in your browser.
- **Backend (Worker):** The Cloudflare Worker code is in the `worker` directory. API routes are defined in `worker/userRoutes.ts`.
- **Backend (Convex):** All Convex functions (queries, mutations, actions) and the database schema are in the `convex` directory. The Convex CLI will automatically push changes to your development backend when you save files.

## Deployment

Deploying your application involves two main steps: deploying the Convex backend and deploying the frontend/worker to Cloudflare.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/fakesomebody1/sahabat-kopi-ubud-app)

### Manual Deployment Steps

#### 1. Deploy Convex Backend

Push your latest database schema and functions to your Convex production environment.

```bash
bun run backend:deploy
```

**Important:** Make sure you have set your production environment variables (`CONVEX_SITE_URL`, etc.) in the Convex Dashboard for your production deployment.

#### 2. Deploy to Cloudflare

This command will build the React application and deploy it along with the worker to Cloudflare Pages.

```bash
bun run deploy
```

Wrangler will guide you through the process and provide you with the public URL for your deployed application.

## License

This project is licensed under the MIT License. See the LICENSE file for details.