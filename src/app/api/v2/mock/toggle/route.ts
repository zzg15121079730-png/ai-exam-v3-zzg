import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const config = await prisma.mappingRule.findUnique({
      where: { fingerprint: "v2-mock-config" }
    });
    const online = config ? JSON.parse(config.mappings).v2Online !== false : true;
    return NextResponse.json({ success: true, v2Online: online });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { v2Online } = await request.json();
    
    await prisma.mappingRule.upsert({
      where: { fingerprint: "v2-mock-config" },
      create: {
        fingerprint: "v2-mock-config",
        mappings: JSON.stringify({ v2Online: !!v2Online }),
        templateName: "V2 Mock Online Switch"
      },
      update: {
        mappings: JSON.stringify({ v2Online: !!v2Online })
      }
    });

    return NextResponse.json({ success: true, v2Online: !!v2Online });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
