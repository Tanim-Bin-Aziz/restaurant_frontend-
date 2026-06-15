"use client";

import { useState } from "react";
import { Plus, Search, Pencil, Trash2, AlertTriangle } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const inventoryData = [
  {
    id: 1,
    item: "Chicken Breast",
    category: "Meat",
    stock: 15,
    unit: "kg",
    minStock: 20,
  },
  {
    id: 2,
    item: "Rice",
    category: "Grains",
    stock: 80,
    unit: "kg",
    minStock: 25,
  },
  {
    id: 3,
    item: "Cheese",
    category: "Dairy",
    stock: 3,
    unit: "kg",
    minStock: 10,
  },
  {
    id: 4,
    item: "Olive Oil",
    category: "Oil",
    stock: 35,
    unit: "L",
    minStock: 10,
  },
  {
    id: 5,
    item: "Lettuce",
    category: "Vegetable",
    stock: 4,
    unit: "kg",
    minStock: 8,
  },
  {
    id: 6,
    item: "Tomato Sauce",
    category: "Sauce",
    stock: 25,
    unit: "L",
    minStock: 10,
  },
];

export function InventoryTable() {
  const [search, setSearch] = useState("");

  const filteredItems = inventoryData.filter((item) =>
    item.item.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Card className="p-4">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Search inventory..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Minimum</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredItems.map((item) => {
              const isLow = item.stock <= item.minStock;

              return (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.item}</TableCell>

                  <TableCell>{item.category}</TableCell>

                  <TableCell>
                    {item.stock}
                    {item.unit}
                  </TableCell>

                  <TableCell>
                    {item.minStock}
                    {item.unit}
                  </TableCell>

                  <TableCell>
                    {isLow ? (
                      <Badge variant="destructive">
                        <AlertTriangle className="mr-1 h-3 w-3" />
                        Low Stock
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Available</Badge>
                    )}
                  </TableCell>

                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Pencil className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-500 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
