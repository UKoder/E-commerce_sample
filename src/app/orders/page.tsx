"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Eye,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface Order {
  id: string;
  date: string;
  status: "processing" | "shipped" | "delivered" | "cancelled";
  total: number;
  items: number;
  products: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }>;
}

const mockOrders: Order[] = [
  {
    id: "ORD-001",
    date: "2024-03-15",
    status: "delivered",
    total: 129.99,
    items: 3,
    products: [
      {
        id: "1",
        name: "Premium Wireless Headphones",
        price: 249.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60",
      },
      {
        id: "2",
        name: "Smart Watch Pro",
        price: 399.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=60",
      },
      {
        id: "3",
        name: "Bluetooth Speaker",
        price: 79.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1608043152269-42340ba585b2?w=800&auto=format&fit=crop&q=60",
      },
    ],
  },
  {
    id: "ORD-002",
    date: "2024-03-18",
    status: "shipped",
    total: 79.99,
    items: 2,
    products: [
      {
        id: "4",
        name: "Minimalist Sneakers",
        price: 89.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1542291026767-1b2a0f9b8b?w=800&auto=format&fit=crop&q=60",
      },
      {
        id: "5",
        name: "Designer Sunglasses",
        price: 159.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1473497650917-425b1f9b6b0?w=800&auto=format&fit=crop&q=60",
      },
    ],
  },
  {
    id: "ORD-003",
    date: "2024-03-20",
    status: "processing",
    total: 249.99,
    items: 1,
    products: [
      {
        id: "6",
        name: "Classic Leather Jacket",
        price: 249.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=60",
      },
    ],
  },
];

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<"all" | "processing" | "shipped" | "delivered">("all");

  useEffect(() => {
    // Load orders from localStorage
    const storedOrders = localStorage.getItem("userOrders");
    if (storedOrders) {
      try {
        const parsedOrders = JSON.parse(storedOrders);
        setOrders(parsedOrders);
      } catch (error) {
        console.error("Error loading orders:", error);
      }
    } else {
      // Initialize with mock data if no orders in localStorage
      setOrders(mockOrders);
      localStorage.setItem("userOrders", JSON.stringify(mockOrders));
    }
  }, []);

  const filteredOrders = orders.filter((order) =>
    filter === "all" ? true : order.status === filter
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800 border-green-200";
      case "shipped":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "processing":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="w-4 h-4" />;
      case "shipped":
        return <Truck className="w-4 h-4" />;
      case "processing":
        return <Clock className="w-4 h-4" />;
      case "cancelled":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-muted/50 border-b">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4">My Orders</h1>
            <p className="text-muted-foreground">
              Track and manage all your orders in one place
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { key: "all", label: "All Orders", count: orders.length },
              { key: "processing", label: "Processing", count: orders.filter(o => o.status === "processing").length },
              { key: "shipped", label: "Shipped", count: orders.filter(o => o.status === "shipped").length },
              { key: "delivered", label: "Delivered", count: orders.filter(o => o.status === "delivered").length },
            ].map((tab) => (
              <Button
                key={tab.key}
                variant={filter === tab.key ? "default" : "outline"}
                onClick={() => setFilter(tab.key as any)}
                className="gap-2"
              >
                {tab.label}
                <Badge variant="secondary" className="text-xs">
                  {tab.count}
                </Badge>
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center py-20"
            >
              <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No orders found</h3>
              <p className="text-muted-foreground">
                {filter === "all" 
                  ? "You haven't placed any orders yet"
                  : `No ${filter} orders found`}
              </p>
              <Link href="/products">
                <Button className="mt-4">
                  Start Shopping
                </Button>
              </Link>
            </motion.div>
          ) : (
            filteredOrders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          <span className="capitalize">{order.status}</span>
                        </div>
                        <div>
                          <p className="font-semibold">Order {order.id}</p>
                          <p className="text-sm text-muted-foreground">{order.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">${order.total}</p>
                        <p className="text-sm text-muted-foreground">{order.items} items</p>
                      </div>
                    </div>
                  </CardHeader>
                  <Separator />
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      {order.products.map((product, productIndex) => (
                        <div key={product.id} className="flex gap-4">
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium mb-1">{product.name}</h4>
                            <div className="flex items-center justify-between">
                              <p className="text-sm text-muted-foreground">
                                Qty: {product.quantity}
                              </p>
                              <p className="font-semibold">${product.price}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Actions */}
                    <div className="flex gap-2 mt-4 pt-4 border-t">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Eye className="w-4 h-4" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Download className="w-4 h-4" />
                        Download Invoice
                      </Button>
                      {order.status === "delivered" && (
                        <Button size="sm" className="gap-2">
                          <Package className="w-4 h-4" />
                          Buy Again
                        </Button>
                      )}
                      {order.status === "processing" && (
                        <Button variant="destructive" size="sm" className="gap-2">
                          <AlertCircle className="w-4 h-4" />
                          Cancel Order
                        </Button>
                      )}
                      <Button variant="outline" size="sm" className="gap-2">
                        <MessageSquare className="w-4 h-4" />
                        Contact Support
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
