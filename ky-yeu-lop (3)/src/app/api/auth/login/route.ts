import { NextRequest, NextResponse } from "next/server";
import { checkCredentials, signSession, sessionCookieOptions } from "@/lib/auth";

export async function POST(req: NextRequest) {
  let body: { username?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }
  const ok = checkCredentials(body.username, body.password);
  if (!ok) {
    return NextResponse.json(
      { error: "Sai tên đăng nhập hoặc mật khẩu rồi, thử lại nhé!" },
      { status: 401 }
    );
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set({ ...sessionCookieOptions, value: signSession() });
  return res;
}
