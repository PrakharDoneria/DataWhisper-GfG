# DataWhisper: Conversational BI Dashboard

DataWhisper is an intelligent, web-based application that transforms the way users interact with their data. It empowers non-technical users to generate fully functional, interactive data dashboards using only natural language prompts. Simply upload a CSV file, ask a question in plain English, and watch as DataWhisper generates beautiful charts and actionable insights in real-time.

![DataWhisper Screenshot](https://storage.googleapis.com/studio-design-assets/portfolio-projects/data-whisper.png)

## ✨ Key Features

- **Natural Language Queries:** Ask questions in plain English (e.g., "What were the total sales by region last quarter?"). No SQL or coding required.
- **Dynamic Dashboard Generation:** Each query creates a new, interactive chart widget on a persistent dashboard grid.
- **Automatic Chart Selection:** The AI intelligently selects the most appropriate chart type (bar, line, pie, gauge, etc.) to best represent your data.
- **AI-Powered Insights:** Every chart is accompanied by a concise, AI-generated insight, highlighting key trends and takeaways.
- **CSV Upload:** Bring your own data! Simply upload a CSV file and start your analysis immediately.
- **Modern & Responsive UI:** A stunning, fully responsive interface built with a "glassmorphism" aesthetic, featuring a dark theme and fluid animations.
- **Context-Aware Follow-ups:** The AI remembers your previous queries, allowing for conversational follow-up questions to refine your analysis (e.g., "Now show that as a line chart").

## 🚀 Tech Stack

- **Frontend:**
  - [Next.js](https://nextjs.org/) (React Framework)
  - [Tailwind CSS](https://tailwindcss.com/) for styling
  - [Shadcn/ui](https://ui.shadcn.com/) for component primitives
  - [Recharts](https://recharts.org/) for data visualization
  - [Lucide React](https://lucide.dev/) for icons
- **Backend API:**
  - Connects to a Python/Node.js backend that handles data processing, storage, and AI logic.
- **Generative AI:**
  - [Genkit](https://firebase.google.com/docs/genkit) integrated with Google's Gemini models to power the conversational AI engine.

## 🏁 Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm, yarn, or pnpm

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <YOUR_REPOSITORY_URL>
    cd <YOUR_REPOSITORY_DIRECTORY>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of your project. The application is pre-configured to use a public backend API, so you can start immediately.
    ```env
    NEXT_PUBLIC_API_BASE_URL=https://gfg-hackathon-5ya3.onrender.com/api
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:9002](http://localhost:9002) in your browser to see the application in action.

## 使い方 (How to Use)

1.  **Upload Data:** Navigate to the **Upload Data** page from the sidebar and upload your CSV file. The system will process it and confirm its readiness.
2.  **Ask a Question:** Go to the main **Dashboard**. Type a question about your data into the query bar at the top (e.g., "What are the total sales per region?").
3.  **View Your Dashboard:** A new chart widget will be generated and added to your dashboard, complete with a visualization, an AI insight, and a data summary.
4.  **Ask Follow-up Questions:** Continue the conversation by asking refining questions (e.g., "Now show that as a pie chart" or "Filter for the 'North' region only"). Your dashboard will update with new widgets, allowing you to build a comprehensive view of your data.
