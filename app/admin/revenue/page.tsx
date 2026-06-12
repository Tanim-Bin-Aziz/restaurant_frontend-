import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const monthlyRevenue = [
  { month: "Jan", value: 12000 },
  { month: "Feb", value: 15000 },
  { month: "Mar", value: 17000 },
  { month: "Apr", value: 22000 },
  { month: "May", value: 25000 },
  { month: "Jun", value: 29000 },
];

export default function RevenuePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Revenue Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Monthly revenue performance
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monthly Revenue</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          {monthlyRevenue.map((item) => (
            <div key={item.month} className="flex justify-between">
              <span>{item.month}</span>
              <span className="font-semibold">${item.value}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* KPI Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm">Gross Revenue</p>
            <p className="text-2xl font-bold">$132,000</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-sm">Net Revenue</p>
            <p className="text-2xl font-bold">$98,450</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-sm">Avg Order Value</p>
            <p className="text-2xl font-bold">$18.40</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
