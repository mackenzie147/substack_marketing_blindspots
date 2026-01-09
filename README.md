# Substack Atlas

**Market Intelligence & Partnership Platform** built for Substack's Technical Analyst role.

🔗 **Live Demo**: [your-vercel-url-here]

## Overview

Substack Atlas is a full-stack internal tool demonstrating LLM-powered market analysis, data synthesis, and partnership intelligence. Built to showcase the capabilities needed for Substack's Technical Analyst - Market Intelligence position.

## Features

### 📊 Market Intelligence Dashboard
- **Scatter plot analysis** of content market dynamics (external supply vs. Substack penetration)
- **Underserved categories** identification with supply gap calculations
- **50+ acquisition leads** with platform filtering and CSV export
- **Top opportunities** analysis with TAM, penetration rates, and growth trajectories

### 🎯 Niche Scout
- Deep-dive market analysis for specific content verticals
- Subcategory opportunity scoring
- 10-15 prioritized creator targets with engagement metrics, LTV estimates, and outreach angles

### 🔄 Creator Converter
- URL-based creator migration analysis
- Financial projections (current revenue → Substack revenue → 24mo LTV)
- Fit scoring with strengths/concerns breakdown
- Personalized outreach strategy generation

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TailwindCSS, Recharts
- **Backend**: Next.js API Routes
- **AI**: OpenAI GPT-4o-mini with structured JSON outputs
- **Data Visualization**: Recharts (scatter plots, bar charts)
- **Deployment**: Vercel
- **Styling**: Substack-inspired design system (Crimson Text serif + Inter sans-serif)

## Key Technical Decisions

1. **LLM-First Architecture**: Uses GPT-4o-mini with `response_format: { type: "json_object" }` to ensure structured, parseable outputs
2. **Client-Side API Key Storage**: Users provide their own OpenAI key via localStorage, enabling instant demo without backend auth
3. **Single-Page Application**: Tab-based navigation with React state management
4. **CSV Export**: Direct browser-based CSV generation for lead lists
5. **Responsive Design**: Mobile-first approach with Substack's minimalist aesthetic

## Setup Instructions

### For Hiring Managers / Reviewers

1. Visit the [live demo](your-vercel-url)
2. Click **⚙️ API Settings** in the header
3. Get a free OpenAI API key at [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
4. Paste your key and click "Save Key"
5. Generate a Market Intelligence Report to see the full platform in action

### For Local Development
```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/substack-atlas.git
cd substack-atlas

# Install dependencies
npm install

# Create .env.local (optional - for server-side API key)
echo "OPENAI_API_KEY=sk-proj-your-key-here" > .env.local

# Run development server
npm run dev
```

Visit `http://localhost:3000`

## Architecture Highlights

### Data Pipeline
1. User input (niche/URL) → 2. API route with LLM prompt engineering → 3. Structured JSON response → 4. React state update → 5. Data visualization + tables

### LLM Prompt Design
- **System prompts** define role and output format
- **User prompts** provide context and explicit JSON schema
- **Response validation** ensures parseable structured data

### Sample Prompt (Market Overview):
```javascript
Generate comprehensive market intelligence data...
Return JSON with this structure: {
  "market_positioning": [...],
  "underserved_categories": [...],
  "top_opportunities": [...],
  "leads": [...]
}
```

## Demonstrates

✓ **Full-stack product building** (Next.js API routes + React frontend)  
✓ **LLM integration** with structured outputs  
✓ **Data visualization** (scatter plots, bar charts)  
✓ **Product sense** (anticipating stakeholder needs)  
✓ **Sound engineering** (clean code, proper error handling, responsive design)  
✓ **Hacker mindset** (building beyond the spec)  

## Future Enhancements

- **Real web scraping**: Integrate Puppeteer/Playwright for actual creator data
- **Database layer**: PostgreSQL for persistent lead storage
- **Clustering algorithms**: K-means for audience segmentation
- **Graph analysis**: NetworkX for creator network mapping
- **Snowflake integration**: Connect to real Substack data warehouse

## Created By

**Mackenzie Sharp**  
Ex-Founding Engineer @ Ironsite AI | Ex-LinkedIn Data Infrastructure  
[LinkedIn](your-linkedin) | [GitHub](your-github) | [Portfolio](your-portfolio)



---

*This project demonstrates the type of internal tooling I'd build at Substack to power partnership intelligence and go-to-market execution.*