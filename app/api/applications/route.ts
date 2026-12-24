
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

export async function POST(request: Request) {
  try {
    const user = await getUser();

    if (!user || !user.userId) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    if (user.role !== "Job Seeker") {
      return NextResponse.json(
        { message: "Only job seekers can apply" },
        { status: 403 }
      );
    }

    const { jobId, phone, resume } = await request.json();

    if (!jobId || !phone || !resume) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const job = await prisma.job.findUnique({
      where: { id: Number(jobId) },
    });

    if (!job) {
      return NextResponse.json(
        { message: "Job not found" },
        { status: 404 }
      );
    }

    const application = await prisma.application.create({
      data: {
        userId: Number(user.userId),
        jobId: Number(jobId),
        phone,
        resume,
      },
    });

    return NextResponse.json(
      {
        message: "Application submitted successfully",
        application,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Application error:", error);

    return NextResponse.json(
      { message: "Application failed. You may have already applied." },
      { status: 500 }
    );
  }
}
