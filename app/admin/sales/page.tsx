import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const salesData = [
  { label: "Breakfast", value: 540 },
  { label: "Lunch", value: 1240 },
  { label: "Dinner", value: 2350 },
  { label: "Late Night", value: 620 },
];

const paymentData = [
  { method: "Cash", percent: 35 },
  { method: "Card", percent: 40 },
  { method: "Bkash", percent: 25 },
];

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Sales Overview</h1>
        <p className="text-muted-foreground text-sm">
          Daily sales breakdown & payment methods
        </p>
      </div>

      {/* Sales Breakdown */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Meal Wise Sales</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            {salesData.map((item) => (
              <div key={item.label} className="flex justify-between">
                <span>{item.label}</span>
                <span className="font-semibold">${item.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            {paymentData.map((item) => (
              <div key={item.method} className="flex justify-between">
                <span>{item.method}</span>
                <span className="font-semibold">{item.percent}%</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
