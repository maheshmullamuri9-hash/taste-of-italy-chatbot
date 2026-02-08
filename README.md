# 🍝 Taste of Italy - AI Customer Support Chatbot

An intelligent customer support chatbot for an Italian restaurant, 
built with Next.js and OpenAI GPT-4o-mini.

## Features
- **AI-Powered Support**: answers questions about menu, hours, location, and policies.
- **Restaurant Context**: Custom system prompt with full restaurant details.
- **Italian Theme**: Beautiful UI with warm colors and elegant typography.
- **Responsive Design**: Works on mobile and desktop.

## Tech Stack
- [Next.js 14](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/)
- [OpenAI API](https://platform.openai.com/)
- [Lucide React](https://lucide.dev/) (Icons)

## Getting Started

### Prerequisites
- Node.js 18+ installed.
- An OpenAI API Key.

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/ai-chatbot.git
    cd ai-chatbot
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up environment variables:
    - Create a file named `.env.local` in the root directory.
    - Add your OpenAI API key:
        ```env
        OPENAI_API_KEY=sk-your-api-key-here
        ```

4.  Run the development server:
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

This project is optimized for deployment on [Vercel](https://vercel.com/):

1.  Push your code to a GitHub repository.
2.  Import the repository in Vercel.
3.  Add the `OPENAI_API_KEY` to the Environment Variables in Vercel project settings.
4.  Deploy!

## Restaurant Details
The chatbot is pre-configured with:
- **Menu**: Pasta, Pizza, Appetizers, Drinks, Desserts.
- **Hours**: Tue-Thu 5-10 PM, Fri-Sat 5-11 PM, Sun 12-9 PM.
- **Location**: 456 Main Street, Downtown.
- **Contact**: (555) 234-5678.

Enjoy your meal! 🍷
