import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { action, niche, url, apiKey } = await request.json();

    // Use provided API key or fall back to env variable
    const openai = new OpenAI({
      apiKey: apiKey || process.env.OPENAI_API_KEY,
    });

    // ACTION 1: COMPREHENSIVE MARKET OVERVIEW
    if (action === "market_overview") {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a market research analyst for Substack. Return ONLY valid JSON with realistic data."
          },
          {
            role: "user",
            content: `Generate comprehensive market intelligence data for Substack's partnership team.

Return JSON with this structure:
{
  "market_positioning": [
    {
      "topic": "Topic name",
      "external_supply": 500000,
      "substack_supply": 1200,
      "willingness_to_pay": 8.5,
      "avg_engagement": 4.2,
      "opportunity_score": 85
    }
    // Return 15-20 diverse topics covering: Tech, Finance, Lifestyle, Niche hobbies, Professional skills, Local news, etc.
  ],
  "underserved_categories": [
    {
      "category": "Category name",
      "external_creators": 45000,
      "substack_creators": 120,
      "supply_gap": "374x undersupplied",
      "avg_pricing": "$7-12/mo",
      "audience_quality": "High intent, professional demographic"
    }
    // Return 5-7 categories
  ],
  "top_opportunities": [
    {
      "vertical": "Vertical name",
      "market_size": "$450M TAM",
      "current_penetration": "2.3%",
      "growth_trajectory": "+120% YoY",
      "ideal_creator_profile": "Description of who to target"
    }
    // Return 3-5 opportunities
  ],
  "leads": [
    {
      "name": "Realistic creator/publication name",
      "platform": "YouTube/Blog/Medium/LinkedIn/Magazine",
      "audience_size": "125K followers",
      "content_focus": "Specific niche",
      "estimated_revenue_potential": "$15K/mo",
      "contact_priority": "High/Medium/Low",
      "reasoning": "Why they're a good fit"
    }
    // Return 50 diverse, realistic leads across different platforms and niches
  ]
}`
          }
        ],
        response_format: { type: "json_object" }
      });

      return NextResponse.json(JSON.parse(completion.choices[0].message.content));
    }

    // ACTION 2: NICHE SCOUT (existing feature, enhanced)
    if (action === "niche_scout") {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a talent scout for Substack. Return ONLY valid JSON."
          },
          {
            role: "user",
            content: `Deep dive into the "${niche}" niche for Substack acquisition.

Return JSON:
{
  "analysis": "2-3 sentences about market potential, audience demographics, monetization characteristics",
  "market_size": {
    "total_addressable_market": "$X.XM",
    "current_creators": "estimate",
    "substack_creators": "estimate",
    "penetration_rate": "X%"
  },
  "pricing_analysis": {
    "avg_price_point": "$X/mo",
    "willingness_to_pay": "High/Medium/Low",
    "churn_estimate": "X%/mo"
  },
  "subcategories": [
    {"label": "Subcategory 1", "opportunity_score": 0-100},
    {"label": "Subcategory 2", "opportunity_score": 0-100},
    {"label": "Subcategory 3", "opportunity_score": 0-100},
    {"label": "Subcategory 4", "opportunity_score": 0-100}
  ],
  "target_creators": [
    {
      "name": "Realistic name/brand",
      "platform": "YouTube/Twitter/Blog/LinkedIn/TikTok",
      "followers": "50K",
      "engagement_rate": "4.2%",
      "content_style": "Brief description",
      "fit_score": 0-100,
      "estimated_ltv": "$45K",
      "outreach_angle": "One-sentence pitch hook"
    }
    // Return 10-15 creators
  ]
}`
          }
        ],
        response_format: { type: "json_object" }
      });

      return NextResponse.json(JSON.parse(completion.choices[0].message.content));
    }

    // ACTION 3: CREATOR CONVERTER
    if (action === "convert_creator") {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a migration specialist for Substack. Analyze URLs and estimate migration value. Return ONLY valid JSON."
          },
          {
            role: "user",
            content: `Analyze this creator's URL for Substack migration: ${url}

Based on the URL domain and path, infer likely content type and provide realistic estimates.

Return JSON:
{
  "creator_profile": {
    "name": "Inferred or generic name",
    "current_platform": "Platform type",
    "estimated_audience": "Follower estimate",
    "content_quality": "A/B/C",
    "posting_frequency": "X posts/week",
    "audience_engagement": "X%"
  },
  "financial_projection": {
    "current_revenue_estimate": "$X/mo or 'Unknown'",
    "substack_projection": "$X,XXX/mo",
    "revenue_breakdown": {
      "estimated_views": "X/mo",
      "conversion_rate": "X%",
      "avg_subscription": "$X/mo",
      "calculation": "Show math"
    },
    "ltv_estimate": "$XXK over 24 months"
  },
  "migration_analysis": {
    "fit_score": 0-100,
    "strengths": ["Strength 1", "Strength 2", "Strength 3"],
    "concerns": ["Concern 1", "Concern 2"],
    "recommended_strategy": "2-3 sentence migration plan",
    "outreach_email_hook": "One-sentence personalized opener"
  },
  "content_categories": ["Category 1", "Category 2", "Category 3"],
  "competitive_intel": {
    "similar_substacks": ["Example 1", "Example 2"],
    "category_saturation": "High/Medium/Low"
  }
}`
          }
        ],
        response_format: { type: "json_object" }
      });

      return NextResponse.json(JSON.parse(completion.choices[0].message.content));
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });

  } catch (error) {
    console.error("Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}