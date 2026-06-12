import { Card } from "@/components/ui/card";

const menu = [
  { name: "Burger Deluxe", price: 8.99, category: "Burger" },
  { name: "Pepperoni Pizza", price: 14.99, category: "Pizza" },
  { name: "French Fries", price: 4.99, category: "Snacks" },
  { name: "Coke", price: 1.99, category: "Drinks" },
];

export default function MenuPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Menu</h1>
        <p className="text-muted-foreground text-sm">
          Manage restaurant food items
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {menu.map((item) => (
          <Card key={item.name} className="p-4">
            <div className="h-28 bg-gray-100 rounded-md mb-3 flex items-center justify-center">
              🍽️ Image
            </div>

            <h2 className="font-semibold">{item.name}</h2>
            <p className="text-sm text-muted-foreground">{item.category}</p>

            <p className="mt-2 font-bold">${item.price}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
