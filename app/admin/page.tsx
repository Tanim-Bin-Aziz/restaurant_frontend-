"use client";

import { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { DollarSign, ShoppingCart, TrendingUp, Package } from "lucide-react";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// ===================== STATS =====================
const stats = [
  { title: "Total Revenue", value: "$24,580", icon: DollarSign },
  { title: "Orders Today", value: "124", icon: ShoppingCart },
  { title: "Profit", value: "$18,320", icon: TrendingUp },
  { title: "Inventory Value", value: "$8,450", icon: Package },
];

// ===================== WEEKLY DATA =====================
const weeklyData = [
  { label: "Mon", value: 1200 },
  { label: "Tue", value: 1800 },
  { label: "Wed", value: 1450 },
  { label: "Thu", value: 2100 },
  { label: "Fri", value: 2500 },
  { label: "Sat", value: 3200 },
  { label: "Sun", value: 2900 },
];

// ===================== MONTHLY DATA =====================
const monthlyData = [
  { label: "Jan", value: 12000 },
  { label: "Feb", value: 15000 },
  { label: "Mar", value: 17000 },
  { label: "Apr", value: 22000 },
  { label: "May", value: 25000 },
  { label: "Jun", value: 29000 },
];

// ===================== COMPONENT =====================
export default function AdminDashboard() {
  const [viewType, setViewType] = useState<"area" | "bar">("area");
  const [period, setPeriod] = useState<"weekly" | "monthly">("weekly");

  const data = period === "weekly" ? weeklyData : monthlyData;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-black/70">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Restaurant analytics overview
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item, i) => {
          const Icon = item.icon;

          return (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-white">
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

      {/* CHART SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* MAIN CHART */}
        <div className="lg:col-span-2 border rounded-xl bg-white p-5 shadow-sm">
          {/* TITLE + CONTROLS */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-black/70">Sales Analytics</h2>

            <div className="flex gap-2">
              {/* PERIOD SWITCH */}
              <button
                onClick={() => setPeriod("weekly")}
                className={`px-3 py-1 text-sm rounded-md border transition ${
                  period === "weekly" ? "bg-black text-white" : "text-black"
                }`}
              >
                Weekly
              </button>

              <button
                onClick={() => setPeriod("monthly")}
                className={`px-3 py-1 text-sm rounded-md border transition ${
                  period === "monthly" ? "bg-black text-white" : "text-black"
                }`}
              >
                Monthly
              </button>

              {/* VIEW SWITCH */}
              <button
                onClick={() => setViewType("area")}
                className={`px-3 py-1 text-sm rounded-md border transition ${
                  viewType === "area" ? "bg-black text-white" : "text-black"
                }`}
              >
                Area
              </button>

              <button
                onClick={() => setViewType("bar")}
                className={`px-3 py-1 text-sm rounded-md border transition ${
                  viewType === "bar" ? "bg-black text-white" : "text-black"
                }`}
              >
                Bar
              </button>
            </div>
          </div>

          {/* CHART */}
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              {viewType === "area" ? (
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="sales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#111" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#111" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#111"
                    fill="url(#sales)"
                    strokeWidth={2}
                  />
                </AreaChart>
              ) : (
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />

                  <Bar dataKey="value" fill="#111" radius={[6, 6, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* RECENT ORDERS */}
        <div className="border rounded-xl bg-white p-5 shadow-sm">
          <h2 className="font-semibold mb-4 text-black/70">Recent Orders</h2>

          <div className="space-y-4 text-sm text-black/70">
            <div className="flex justify-between border-b pb-2">
              <span>#1023 Rahim</span>
              <span className="text-green-600">Delivered</span>
            </div>

            <div className="flex justify-between border-b pb-2">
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
