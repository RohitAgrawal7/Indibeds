import { listCustomerOrders } from "@/backend/orders";
import { getProfile } from "@/backend/profile";
import { listShopProducts } from "@/backend/products";
import { getCustomer } from "@/lib/customer-session";

export async function GET() {
  const session = await getCustomer();
  if (!session) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }

  try {
    const profile = await getProfile(session.id);
    const [orders, products] = await Promise.all([
      listCustomerOrders({
        customerId: session.id,
        email: profile?.email ?? session.email,
      }),
      listShopProducts(),
    ]);
    const images = new Map(products.map((product) => [product.id, product.image ?? ""]));
    const imagesByName = new Map(
      products.map((product) => [product.name.trim().toLowerCase(), product.image ?? ""]),
    );
    return Response.json({
      user: {
        name: profile?.name ?? session.name,
        email: profile?.email ?? session.email,
      },
      orders: orders.map((order) => ({
        ...order,
        items: order.items.map((item) => ({
          ...item,
          image:
            item.image ||
            images.get(item.productId) ||
            imagesByName.get(item.productName.trim().toLowerCase()) ||
            "",
        })),
      })),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load orders.";
    return Response.json({ error: message }, { status: 500 });
  }
}
