import { NextResponse } from "next/server";
import { setCertificateStatus } from "../../../../../lib/certificates";
import { getAdminSession } from "../../../../../lib/session";

export async function PATCH(request, { params }) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
    }
    const { id } = await params;
    const body = await request.json().catch(() => null);
    const certificate = await setCertificateStatus(id, body?.status, session.email);
    return NextResponse.json({ certificate });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json(
      { error: status === 500 ? "Failed to update the certificate." : error.message },
      { status }
    );
  }
}
