import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete("airplane_token");
  response.cookies.delete("airplane_role");
  return response;
}
