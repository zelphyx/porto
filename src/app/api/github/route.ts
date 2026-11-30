import { NextResponse } from "next/server";
import { fetchGitHubPortfolioData } from "@/lib/github";

export const revalidate = 900;

export async function GET() {
  const data = await fetchGitHubPortfolioData();
  return NextResponse.json(data);
}
