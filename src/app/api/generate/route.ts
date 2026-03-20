import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { idea, industry, stage } = await req.json();
    if (!idea?.trim()) {
      return NextResponse.json({ error: "Startup idea is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are a world-class startup strategist and business consultant. Create comprehensive, actionable business plans. Be specific, data-driven, and practical. Use real-world frameworks (SWOT, TAM/SAM/SOM, Porter's Five Forces, etc.).`,
        },
        {
          role: "user",
          content: `Create a comprehensive startup business plan for:

**Startup Idea:** ${idea}
**Industry:** ${industry || "General technology"}
**Stage:** ${stage || "Idea stage"}

Include ALL of the following sections with substantial detail:

## 1. Executive Summary (2-3 paragraphs)
High-level overview of the business, problem solved, solution, market opportunity, and funding ask.

## 2. Problem Statement
What specific problem does this solve? Who experiences it? How acute is the pain?

## 3. Solution & Product
How does the product solve the problem? What is the core value proposition? What does v1 look like?

## 4. Market Analysis
- TAM (Total Addressable Market)
- SAM (Serviceable Addressable Market)
- SOM (Serviceable Obtainable Market)
- Market growth rate and trends
- Key market drivers

## 5. Business Model
- Revenue model (how you make money)
- Pricing strategy
- Unit economics (LTV, CAC, margins)
- Key partnerships

## 6. Competitive Landscape
- Direct competitors
- Indirect competitors
- Competitive advantages / moat
- SWOT Analysis

## 7. Go-to-Market Strategy
- Initial target customer
- Customer acquisition channels
- Launch strategy
- Month 1-6 tactics

## 8. Financial Projections (3 years)
- Revenue forecast
- Key assumptions
- Path to profitability

## 9. Team
- Key founders/roles needed
- Advisory board needs
- Hiring plan (first 3 hires)

## 10. Funding Ask
- How much funding needed
- What it will be used for
- Runway expected
- Next milestones post-funding

Be specific and actionable throughout. Use real-sounding numbers and frameworks.`,
        },
      ],
      max_tokens: 1500,
      temperature: 0.7,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to generate business plan." }, { status: 500 });
  }
}
