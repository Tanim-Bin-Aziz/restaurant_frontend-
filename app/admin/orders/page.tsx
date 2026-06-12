import { Card } from "@/components/ui/card";

const orders = [
  { id: "#1023", customer: "Rahim", items: 3, total: 25, status: "Preparing" },
  { id: "#1024", customer: "Karim", items: 2, total: 18, status: "Delivered" },
  { id: "#1025", customer: "Sohan", items: 5, total: 40, status: "Pending" },
  { id: "#1026", customer: "Jamal", items: 1, total: 10, status: "Cancelled" },
];

const getColor = (status: string) => {
  switch (status) {
    case "Delivered":
      return "text-green-600";
    case "Preparing":
      return "text-yellow-600";
    case "Pending":
      return "text-blue-600";
    case "Cancelled":
      return "text-red-600";
    default:
      return "";
  }
};

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Orders</h1>
        <p className="text-muted-foreground text-sm">Manage customer orders</p>
      </div>

      <Card className="p-4">
        <div className="space-y-3">
          {orders.map((o) => (
            <div
              key={o.id}
              className="flex justify-between border-b py-2 text-sm"
            >
              <div>
                <p className="font-medium">
                  {o.id} - {o.customer}
                </p>
                <p className="text-muted-foreground">Items: {o.items}</p>
              </div>

              <div className="text-right">
                <p className="font-semibold">${o.total}</p>
                <p className={getColor(o.status)}>{o.status}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
