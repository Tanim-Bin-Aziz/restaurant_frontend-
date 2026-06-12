import { Card, CardContent } from "@/components/ui/card";

const expenses = [
  { name: "Staff Salary", amount: 1200 },
  { name: "Ingredients", amount: 800 },
  { name: "Electricity", amount: 300 },
  { name: "Rent", amount: 1500 },
  { name: "Marketing", amount: 450 },
];

export default function ExpensesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Expenses</h1>
        <p className="text-muted-foreground text-sm">
          Monthly operational costs
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {expenses.map((e) => (
          <Card key={e.name}>
            <CardContent className="p-4 flex justify-between">
              <span>{e.name}</span>
              <span className="font-bold">${e.amount}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
