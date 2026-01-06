This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# 🚀 MCODE Dev Console | Atlassian Codegeist 2025

**Accelerating teamwork through Forge-powered automation.**

MCODE Dev Console is a developer-focused dashboard that bridges the gap between Git workflows and Jira Sprint management. Built for the **Atlassian Codegeist 2025: Williams Racing Edition Hackathon**, it allows developers to update Jira tickets automatically via `git push`, eliminating context switching.

---

## 🌟 Key Features

* **⚡ Git-Triggered Automation:** Updates Jira tickets (To Do → Done) automatically based on commit messages (e.g., `"SCRUM-12: Fixed login bug"`).
* **🔮 Glassmorphic UI:** A stunning, dark-mode first interface built with Next.js, Framer Motion, and Tailwind CSS.
* **🤖 3D Visualizations:** Interactive 3D robot integration using Spline to visualize the automation process.
* **📊 Real-Time Sprint Board:** A live Kanban board that reflects Jira status instantly without refreshing.
* **🔐 3-Step Auth Flow:** Secure authentication simulating Login, 2FA verification, and Jira/Git onboarding.
* **🎉 Gamification:** Confetti celebrations upon completing sprint tasks.

---

## 🛠️ Tech Stack

* **Frontend:** Next.js 15 (App Router), React
* **Styling:** Tailwind CSS, Lucide React (Icons)
* **Animation:** Framer Motion, Spline 3D
* **Backend Integration:** Atlassian Forge (Resolvers & Webtriggers)
* **Deployment:** Static Export (Client-Side Rendering)

---



### Prerequisites
* Node.js 18+ installed
* npm or yarn installed

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/CSEsubham/DevConsole.git](https://github.com/CSEsubham/DevConsole.git)
    cd DevConsole
    ```


## 📂 Project Structure

```bash
├── app/
│   ├── components/      # Reusable UI (Navbar, Cards, Icons)
│   ├── Pages/           # Main Views (LandingPage, AuthPage, DashboardPage)
│   ├── globals.css      # Tailwind & Global Styles
│   ├── layout.tsx       # Root Layout
│   └── page.tsx         # Main Entry & Route Logic
├── public/              # Static assets
└── tailwind.config.js   # Style configurations