import { getCustomer } from "@/lib/customer-session";

export async function GET() {
  const user = await getCustomer();
  if (!user) {
    return Response.json({ authed: false }, { status: 401 });
  }
  return Response.json({ authed: true, user });
}
