"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  DollarSign,
  Receipt,
  Package,
  MenuSquare,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Sales", href: "/admin/sales", icon: DollarSign },
  { name: "Revenue", href: "/admin/revenue", icon: Receipt },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Expenses", href: "/admin/expenses", icon: Receipt },
  { name: "Inventory", href: "/admin/inventory", icon: Package },
  { name: "Menu", href: "/admin/menu", icon: MenuSquare },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 min-h-screen border-r bg-white dark:bg-zinc-950">
      {/* Logo */}
      <div className="p-5 border-b">
        <h1 className="text-xl text-black/60 font-bold">🍽️ Restaurant Admin</h1>
      </div>

      {/* Nav */}
      <div className="p-3 space-y-1 text-black/60">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition
                ${
                  active
                    ? "bg-black text-white"
                    : "hover:bg-gray-100 dark:hover:bg-zinc-800"
                }`}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
