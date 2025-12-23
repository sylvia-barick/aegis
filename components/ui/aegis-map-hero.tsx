"use client";

import { WorldMap } from "@/components/ui/map";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AegisMapHero() {
  return (
    <div className="py-20 dark:bg-black bg-white w-full relative overflow-hidden">
      <div className="max-w-7xl mx-auto text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-bold text-4xl md:text-6xl lg:text-7xl dark:text-white text-black mb-6">
            Global Disaster{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Response Network
            </span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto mb-8">
            Real-time AI monitoring and autonomous aid deployment across the globe. 
            When disaster strikes anywhere, Aegis Protocol responds instantly.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/dashboard">
              <Button size="lg" className="bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200">
                View Live Dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/architecture">
              <Button variant="outline" size="lg">
                Learn How It Works
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="max-w-7xl mx-auto px-4"
      >
        <WorldMap
          lineColor="#ef4444" // Red color for disaster response
          dots={[
            // Major disaster response routes
            {
              start: {
                lat: 35.6762, // Tokyo
                lng: 139.6503,
                label: "Tokyo HQ"
              },
              end: {
                lat: 14.5995, // Manila (Typhoon response)
                lng: 120.9842,
                label: "Manila"
              },
            },
            {
              start: { 
                lat: 37.7749, // San Francisco
                lng: -122.4194,
                label: "SF Operations"
              },
              end: { 
                lat: 19.4326, // Mexico City (Earthquake response)
                lng: -99.1332,
                label: "Mexico City"
              },
            },
            {
              start: { 
                lat: 51.5074, // London
                lng: -0.1278,
                label: "London Hub"
              },
              end: { 
                lat: 41.0082, // Istanbul (Earthquake response)
                lng: 28.9784,
                label: "Istanbul"
              },
            },
            {
              start: { 
                lat: 40.7128, // New York
                lng: -74.0060,
                label: "NYC Center"
              },
              end: { 
                lat: 18.4655, // Puerto Rico (Hurricane response)
                lng: -66.1057,
                label: "Puerto Rico"
              },
            },
            {
              start: { 
                lat: -33.8688, // Sydney
                lng: 151.2093,
                label: "Sydney Base"
              },
              end: { 
                lat: -6.2088, // Jakarta (Flood response)
                lng: 106.8456,
                label: "Jakarta"
              },
            },
            {
              start: { 
                lat: 19.076, // Mumbai
                lng: 72.8777,
                label: "Mumbai Station"
              },
              end: { 
                lat: 23.8103, // Dhaka (Flood response)
                lng: 90.4125,
                label: "Dhaka"
              },
            },
          ]}
        />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="max-w-4xl mx-auto text-center mt-16 px-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6">
            <div className="text-3xl font-bold text-red-500 mb-2">3.2 min</div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">Average Response Time</div>
          </div>
          <div className="p-6">
            <div className="text-3xl font-bold text-blue-500 mb-2">24/7</div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">Global Monitoring</div>
          </div>
          <div className="p-6">
            <div className="text-3xl font-bold text-green-500 mb-2">100%</div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">Transparent Tracking</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}