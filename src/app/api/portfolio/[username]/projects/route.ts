import { NextResponse } from "next/server";

import { portfolioUsername } from "@/lib/auth/username";
import { listPortfolioProjects } from "@/lib/portfolio/projects";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ username: string }>;
};

/** Public portfolio project cards for one user. */
export async function GET(_request: Request, context: RouteContext) {
  const username = portfolioUsername((await context.params).username);
  if (!username) {
    return NextResponse.json(
      { error: "PORTFOLIO_NOT_FOUND", message: "Portfolio not found" },
      { status: 404 },
    );
  }

  try {
    const projects = await listPortfolioProjects(username);
    if (!projects) {
      return NextResponse.json(
        { error: "PORTFOLIO_NOT_FOUND", message: "Portfolio not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ projects });
  } catch (error) {
    return NextResponse.json(
      {
        error: "PORTFOLIO_ERROR",
        message: error instanceof Error ? error.message : "Failed to read portfolio projects",
      },
      { status: 500 },
    );
  }
}
