import { Card } from "@/components/ui/card";

const inventory = [
  { item: "Chicken", stock: "15kg", status: "Low" },
  { item: "Rice", stock: "40kg", status: "Good" },
  { item: "Cheese", stock: "3kg", status: "Low" },
  { item: "Oil", stock: "22L", status: "Good" },
];

const statusColor = (status: string) => {
  return status === "Low" ? "text-red-600" : "text-green-600";
};

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Inventory</h1>
        <p className="text-muted-foreground text-sm">Stock management system</p>
      </div>

      <Card className="p-4">
        <div className="space-y-3">
          {inventory.map((i) => (
            <div key={i.item} className="flex justify-between border-b py-2">
              <span>{i.item}</span>

              <div className="text-right">
                <p>{i.stock}</p>
                <p className={statusColor(i.status)}>{i.status}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
