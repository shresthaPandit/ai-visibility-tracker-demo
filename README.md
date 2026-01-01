# AI Visibility Tracker

> **Dominate the AI Landscape.**
> A next-generation analytics dashboard to track, measure, and optimize your brand's presence across Generative AI responses.

![Dashboard UI](assets/images/Ai_seo_ui1.png)

## 🚀 Overview

**AI Visibility Tracker** is an end-to-end analytics pipeline designed to answer one critical question: *How visible is my brand when users ask AI for recommendations?*

It simulates real-world user queries (e.g., "Best CRM for startups") against LLMs like GPT-4, analyzes the responses to detect brand mentions, and aggregates the data into actionable insights.

### Key Features
- **Real-Time Simulation**: diverse prompt generation based on market categories.
- **Deep Analysis**: Extracts mentions, sentiment, and context from AI responses.
- **Brand Leaderboard**: Compare your Share of Voice against competitors.
- **Prompt Explorer**: Drill down into exact AI responses to see where you won or lost.

---

## 📸 Architecture & Workflow

The system is composed of a **Next.js Frontend** and an **n8n Automation Backend**.

![n8n Workflow](assets/images/AI_seo_n8n_.png)

### How It Works (The Pipeline)

1.  **Trigger**: You enter a **Category** and **Brands** in the Dashboard.
2.  **Orchestration (n8n)**:
    *   **Generate Prompts**: The system creates varied user personas and questions.
    *   **Query AI**: It asks GPT-4 these questions.
    *   **Analyze Response**: A secondary AI agent scans the text for your specific brands.
    *   **Store Data**: Results are saved to a Postgres database.
3.  **Visualization**: The Dashboard aggregates this data to show your **Visibility Score** and **Citation Share**.

![Dashboard Analysis](assets/images/Ai_seo_ui2.png)

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), TailwindCSS, Shadcn/UI, Lucide Icons.
- **Backend / Automation**: n8n (Workflow Orchestration), PostgreSQL (Supabase/Neon).
- **AI Models**: GPT-4o / GPT-4o-mini (via OpenAI).

## 🚀 Getting Started

### Prerequisites
- Node.js & npm
- n8n instance (Self-hosted or Cloud)
- PostgreSQL Database
- OpenAI API Key

### Installation

1.  **Clone the repo**
    ```bash
    git clone https://github.com/yourusername/ai-visibility-tracker.git
    cd ai-visibility-tracker
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Setup Environment**
    Create a `.env.local` file:
    ```env
    NEXT_PUBLIC_API_URL=http://localhost:3000
    ```

4.  **Import n8n Workflow**
    *   Import `My workflow.json` into your n8n instance.
    *   Configure your Postgres and OpenAI credentials in n8n.

5.  **Run Development Server**
    ```bash
    npm run dev
    ```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
