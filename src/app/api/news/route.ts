import { NextResponse } from "next/server";
import { allArticles, pairedStories, trendingKeywords } from "@/data/mockNews";

export function GET() {
  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    articles: allArticles,
    pairedStories,
    trendingKeywords,
  });
}
