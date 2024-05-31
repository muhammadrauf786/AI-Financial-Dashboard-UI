# AI Financial Dashboard UI

A beautifully designed, dark-mode heavy FinTech dashboard template built with Next.js. It showcases interactive financial charts (Recharts) and integrates an AI Agent chat widget that uses function calling to control the dashboard's state.

## Features
- **Premium Visualization:** Recharts integrated with Tailwind CSS for enterprise-grade, responsive data visualizations.
- **AI Agent UI Control:** A floating chat widget powered by Vercel AI SDK. Tell the AI "Show me revenue for last month", and it will invoke a function call to update the React state dynamically.
- **Client-Side State:** Uses Zustand to seamlessly sync the chart data and time ranges across the application.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
