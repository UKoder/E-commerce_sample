"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Package, Truck, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const mockTrackingData = {
  "ORD-001": {
    id: "ORD-001",
    status: "delivered",
    estimatedDelivery: "2024-03-20",
    actualDelivery: "2024-03-19",
    currentLocation: "Delivered",
    trackingHistory: [
      { date: "2024-03-15", time: "10:30 AM", status: "Order Placed", location: "Warehouse" },
      { date: "2024-03-15", time: "2:00 PM", status: "Order Processed", location: "Processing Center" },
      { date: "2024-03-16", time: "9:00 AM", status: "Shipped", location: "Distribution Hub" },
      { date: "2024-03-18", time: "3:00 PM", status: "Out for Delivery", location: "Local Facility" },
      { date: "2024-03-19", time: "11:30 AM", status: "Delivered", location: "Customer Address" },
    ],
  },
  "ORD-002": {
    id: "ORD-002",
    status: "in-transit",
    estimatedDelivery: "2024-03-22",
    currentLocation: "New York, NY",
    trackingHistory: [
      { date: "2024-03-17", time: "11:00 AM", status: "Order Placed", location: "Warehouse" },
      { date: "2024-03-17", time: "4:00 PM", status: "Order Processed", location: "Processing Center" },
      { date: "2024-03-18", time: "8:00 AM", status: "Shipped", location: "Distribution Hub" },
      { date: "2024-03-20", time: "2:00 PM", status: "In Transit", location: "New York, NY" },
    ],
  },
};

export default function TrackOrderPage() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingData, setTrackingData] = useState<any>(null);
  const [error, setError] = useState("");

  const handleTrack = () => {
    if (!trackingNumber.trim()) {
      setError("Please enter a tracking number");
      return;
    }

    const data = mockTrackingData[trackingNumber as keyof typeof mockTrackingData];
    if (data) {
      setTrackingData(data);
      setError("");
    } else {
      setError("Tracking number not found");
      setTrackingData(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "text-green-600 bg-green-50";
      case "in-transit":
        return "text-blue-600 bg-blue-50";
      case "shipped":
        return "text-purple-600 bg-purple-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return <CheckCircle className="w-5 h-5" />;
      case "in-transit":
        return <Truck className="w-5 h-5" />;
      case "shipped":
        return <Package className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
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
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Track Your Order</h1>
            <p className="text-muted-foreground">
              Enter your tracking number to get real-time updates on your order
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Tracking Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="max-w-2xl mx-auto mb-8">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <Input
                  placeholder="Enter tracking number (e.g., ORD-001)"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="flex-1"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleTrack();
                    }
                  }}
                />
                <Button onClick={handleTrack} className="gap-2">
                  <Search className="w-4 h-4" />
                  Track Order
                </Button>
              </div>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 mt-4 text-red-600"
                >
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Tracking Results */}
        {trackingData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Order Status Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Package className="w-6 h-6" />
                  Order {trackingData.id}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Current Status</p>
                    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${getStatusColor(trackingData.status)}`}>
                      {getStatusIcon(trackingData.status)}
                      <span className="font-medium capitalize">
                        {trackingData.status.replace("-", " ")}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Estimated Delivery</p>
                    <p className="font-semibold">{trackingData.estimatedDelivery}</p>
                    {trackingData.actualDelivery && (
                      <p className="text-sm text-green-600">
                        Delivered on {trackingData.actualDelivery}
                      </p>
                    )}
                  </div>
                </div>
                {trackingData.currentLocation && (
                  <div className="mt-4">
                    <p className="text-sm text-muted-foreground mb-1">Current Location</p>
                    <p className="font-medium">{trackingData.currentLocation}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Tracking History */}
            <Card>
              <CardHeader>
                <CardTitle>Tracking History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trackingData.trackingHistory.map((event: any, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex gap-4 p-4 border-l-2 border-muted relative"
                    >
                      <div className="absolute left-0 top-4 w-4 h-4 bg-background border-2 border-muted rounded-full -translate-x-1/2 flex items-center justify-center">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="secondary" className="text-xs">
                            {event.status}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {event.date} at {event.time}
                          </span>
                        </div>
                        <p className="font-medium">{event.status}</p>
                        <p className="text-sm text-muted-foreground">{event.location}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
