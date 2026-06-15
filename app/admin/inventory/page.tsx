import { AlertTriangle, Package, Boxes, CircleAlert } from "lucide-react";
import { Card } from "@/components/ui/card";
import { InventoryTable } from "@/components/admin/inventory-table";

const stats = [
  {
    title: "Total Items",
    value: "248",
    icon: Package,
  },
  {
    title: "Available",
    value: "219",
    icon: Boxes,
  },
  {
    title: "Low Stock",
    value: "18",
    icon: CircleAlert,
  },
  {
    title: "Out of Stock",
    value: "11",
    icon: AlertTriangle,
  },
];

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Inventory</h1>
        <p className="text-muted-foreground">
          Manage restaurant ingredients and stock.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.title} className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>

                  <h2 className="mt-2 text-3xl font-bold">{stat.value}</h2>
                </div>

                <div className="rounded-lg border p-3">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="border-red-200 bg-red-50 p-4 dark:bg-red-950/20">
        <div className="flex gap-3">
          <AlertTriangle className="mt-1 h-5 w-5 text-red-600" />

          <div>
            <h3 className="font-medium text-red-600">Low Stock Alert</h3>

            <p className="text-sm text-muted-foreground">
              Chicken Breast, Cheese and Lettuce are running low. Restock soon.
            </p>
          </div>
        </div>
      </Card>

      <InventoryTable />
    </div>
  );
}
