import { NextResponse } from "next/server";
import { saveSignature } from "../../../../../lib/certificates";
import { getAdminSession } from "../../../../../lib/session";

export async function PUT(request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
    }
    const body = await request.json().catch(() => null);
    await saveSignature(body?.dataUrl, session.email);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const status = error.status || 500;
    return NextResponse.json(
      { error: status === 500 ? "Failed to save the signature." : error.message },
      { status }
    );
  }
}
