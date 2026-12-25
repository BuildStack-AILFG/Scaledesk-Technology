import { NextResponse } from "next/server";
import { createCertificate, listCertificates } from "../../../../lib/certificates";
import { getAdminSession } from "../../../../lib/session";

export async function GET() {
  try {
    if (!(await getAdminSession())) {
      return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
    }
    return NextResponse.json({ certificates: await listCertificates() });
  } catch {
    return NextResponse.json({ error: "Unable to load certificates." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
    }
    const body = await request.json().catch(() => null);
    const certificate = await createCertificate(body, session.email);
    return NextResponse.json({ certificate }, { status: 201 });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json(
      { error: status === 500 ? "Failed to issue the certificate." : error.message },
      { status }
    );
  }
}
