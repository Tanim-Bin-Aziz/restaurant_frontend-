import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { DollarSign, ShoppingCart, TrendingUp, Package } from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "$24,580",
    icon: DollarSign,
  },
  {
    title: "Orders Today",
    value: "124",
    icon: ShoppingCart,
  },
  {
    title: "Profit",
    value: "$18,320",
    icon: TrendingUp,
  },
  {
    title: "Inventory Value",
    value: "$8,450",
    icon: Package,
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl text-black/60 font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Restaurant overview & analytics
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item, i) => {
          const Icon = item.icon;

          return (
            <Card key={i} className="hover:shadow-md transition">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  {item.title}
                </CardTitle>
                <Icon size={18} />
              </CardHeader>

              <CardContent>
                <p className="text-2xl font-bold">{item.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Middle Section (Fake Chart Box) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Sales Chart Placeholder */}
        <div className="lg:col-span-2 border rounded-xl p-4 bg-white">
          <h2 className="font-semibold mb-2">Weekly Sales</h2>

          <div className="h-64 flex items-center justify-center text-muted-foreground">
            📊 Chart will be here (Recharts)
          </div>
        </div>

        {/* Recent Orders */}
        <div className="border rounded-xl p-4 bg-white text-black/80">
          <h2 className="font-semibold mb-3">Recent Orders</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span>#1023 Rahim</span>
              <span className="text-green-600">Done</span>
            </div>

            <div className="flex justify-between">
              <span>#1024 Karim</span>
              <span className="text-yellow-600">Pending</span>
            </div>

            <div className="flex justify-between">
              <span>#1025 Sohan</span>
              <span className="text-blue-600">Cooking</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
