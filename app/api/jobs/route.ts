
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token || !process.env.JWT_SECRET) return null;

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch {
    return null;
  }
}

// Get all jobs
export async function GET() {
  try {
    const jobs = await prisma.job.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(jobs);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}

// Recruiter posts a job
export async function POST(request: Request) {
  try {
    const user = await getUser();

    if (!user || !user.userId) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    if (user.role !== "Recruiter") {
      return NextResponse.json(
        { message: "Only recruiters can post jobs" },
        { status: 403 }
      );
    }

    const {
      title,
      company,
      location,
      type,
      salary,
      category,
      description,
    } = await request.json();

    if (
      !title || !company || !location || !type ||
      !salary || !category || !description
    ) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const job = await prisma.job.create({
      data: {
        title,
        company,
        location,
        type,
        salary,
        category,
        description,
        recruiterId: Number(user.userId),
      },
    });

    return NextResponse.json(
      { message: "Job posted successfully", job },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to post job" },
      { status: 500 }
    );
  }
}
