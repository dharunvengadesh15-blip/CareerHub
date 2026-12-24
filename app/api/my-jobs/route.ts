
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token || !process.env.JWT_SECRET) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);

    if (payload.role !== "Recruiter" || !payload.userId) {
      return NextResponse.json(
        { message: "Only recruiters can access this dashboard" },
        { status: 403 }
      );
    }

    const jobs = await prisma.job.findMany({
      where: {
        recruiterId: Number(payload.userId),
      },
      include: {
        _count: {
          select: { applications: true },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(jobs);

  } catch (error) {
    console.error("Dashboard error:", error);

    return NextResponse.json(
      { message: "Failed to load recruiter jobs" },
      { status: 500 }
    );
  }
}

