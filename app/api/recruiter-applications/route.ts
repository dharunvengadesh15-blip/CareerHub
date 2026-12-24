
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

async function verifyRecruiter() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token || !process.env.JWT_SECRET) {
    return null;
  }

  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  const { payload } = await jwtVerify(token, secret);

  if (payload.role !== "Recruiter" || !payload.userId) {
    return null;
  }

  return Number(payload.userId);
}

export async function GET() {
  try {
    const recruiterId = await verifyRecruiter();

    if (!recruiterId) {
      return NextResponse.json(
        { message: "Only recruiters can view applications" },
        { status: 401 }
      );
    }

    const applications = await prisma.application.findMany({
      where: {
        job: { recruiterId },
      },
      include: {
        user: {
          select: { name: true, email: true },
        },
        job: {
          select: { title: true, company: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(applications);
  } catch (error) {
    console.error("Applications error:", error);
    return NextResponse.json(
      { message: "Failed to fetch applications" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const recruiterId = await verifyRecruiter();

    if (!recruiterId) {
      return NextResponse.json(
        { message: "Only recruiters can update applications" },
        { status: 401 }
      );
    }

    const { applicationId, status } = await request.json();

    if (
      !applicationId ||
      !["Confirmed", "Rejected"].includes(status)
    ) {
      return NextResponse.json(
        { message: "Invalid application ID or status" },
        { status: 400 }
      );
    }

    const application = await prisma.application.findFirst({
      where: {
        id: Number(applicationId),
        job: { recruiterId },
      },
    });

    if (!application) {
      return NextResponse.json(
        { message: "Application not found" },
        { status: 404 }
      );
    }

    const updatedApplication = await prisma.application.update({
      where: { id: application.id },
      data: { status },
    });

    return NextResponse.json({
      message: `Application ${status.toLowerCase()} successfully`,
      application: updatedApplication,
    });
  } catch (error) {
    console.error("Update application error:", error);
    return NextResponse.json(
      { message: "Failed to update application" },
      { status: 500 }
    );
  }
}
