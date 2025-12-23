"use client"

// Dashboard updated - clean professional design
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-red-500 text-white relative">
      <div className="mx-auto max-w-7xl px-4 py-16 relative z-10">
        {/* TESTING - THIS SHOULD BE VISIBLE */}
        <div className="bg-yellow-400 text-black p-8 text-center mb-8 border-4 border-black">
          <h1 className="text-4xl font-black">🚨 DASHBOARD UPDATED - TEST MODE 🚨</h1>
          <p className="text-xl font-bold">If you can see this, the changes are working!</p>
        </div>
        {/* Back Button */}
        <Link href="/">
          <Button
            variant="outline"
            className="mb-8 border-2 border-black bg-white text-black font-medium hover:bg-gray-50 shadow-sm transition-all duration-200"
          >
            ← Back to Home
          </Button>
        </Link>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-6 text-5xl font-bold md:text-7xl text-black">
            Aegis Protocol Dashboard
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real-time monitoring of the Aegis Smart Protocol • Updated Design
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
          <StatCard
            title="Active Disasters"
            value="7"
            subtitle="+2 today"
            delay={0.1}
          />
          <StatCard
            title="Funds Disbursed"
            value="$2.4M"
            subtitle="+$180K today"
            delay={0.2}
          />
          <StatCard
            title="Verified Victims"
            value="1,847"
            subtitle="+124 today"
            delay={0.3}
          />
          <StatCard
            title="Avg Response Time"
            value="3.2 min"
            subtitle="-0.4 min improvement"
            delay={0.4}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-2 mb-16">
          <Card className="border-gray-200 bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold">Recent Disasters</h2>
            <div className="space-y-4">
              <DisasterItem name="Earthquake - Turkey" severity="High" disbursed="$420K" victims="312" />
              <DisasterItem name="Flood - Bangladesh" severity="Medium" disbursed="$180K" victims="89" />
              <DisasterItem name="Wildfire - California" severity="High" disbursed="$560K" victims="421" />
            </div>
          </Card>

          <Card className="border-gray-200 bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold">System Status</h2>
            <div className="space-y-4">
              <HealthMetric label="AI Detection Engine" status="Operational" />
              <HealthMetric label="Fraud Detection ML" status="Operational" />
              <HealthMetric label="Smart Contracts" status="Operational" />
              <HealthMetric label="Settlement Network" status="Operational" />
            </div>
          </Card>
        </div>

        {/* Transactions Table */}
        <Card className="border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold">Recent Transactions</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-gray-200">
                <tr>
                  <th className="pb-4 text-sm font-semibold text-gray-600">Transaction Hash</th>
                  <th className="pb-4 text-sm font-semibold text-gray-600">Amount</th>
                  <th className="pb-4 text-sm font-semibold text-gray-600">Recipient</th>
                  <th className="pb-4 text-sm font-semibold text-gray-600">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <TransactionRow hash="0x7f3a...9d2c" amount="$500" recipient="0xab3d...8f21" time="2 min ago" />
                <TransactionRow hash="0x2e8c...4a7b" amount="$500" recipient="0x91c7...2d45" time="4 min ago" />
                <TransactionRow hash="0x9b1f...6c3e" amount="$500" recipient="0x5e82...7a19" time="5 min ago" />
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}


function StatCard({
  title,
  value,
  subtitle,
  delay,
}: {
  title: string
  value: string | number
  subtitle?: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
      <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
      {subtitle && (
        <p className="text-sm text-gray-500">{subtitle}</p>
      )}
    </motion.div>
  )
}

function DisasterItem({
  name,
  severity,
  disbursed,
  victims,
}: {
  name: string
  severity: string
  disbursed: string
  victims: string
}) {
  const severityColor = severity === "High" ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"

  return (
    <div className="flex items-center justify-between border-l-4 border-red-500 pl-4 py-3">
      <div>
        <div className="font-semibold text-gray-900">{name}</div>
        <div className="text-sm text-gray-600">
          {victims} victims · {disbursed} disbursed
        </div>
      </div>
      <span className={`rounded-full px-3 py-1 text-xs font-medium ${severityColor}`}>
        {severity}
      </span>
    </div>
  )
}

function HealthMetric({ label, status }: { label: string; status: string }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-gray-700 font-medium">{label}</span>
      <div className="flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-green-500" />
        <span className="text-sm text-green-600 font-medium">{status}</span>
      </div>
    </div>
  )
}

function TransactionRow({
  hash,
  amount,
  recipient,
  time,
}: {
  hash: string
  amount: string
  recipient: string
  time: string
}) {
  return (
    <tr className="hover:bg-gray-50">
      <td className="py-4 font-mono text-blue-600">{hash}</td>
      <td className="py-4 font-semibold">{amount}</td>
      <td className="py-4 font-mono text-gray-600">{recipient}</td>
      <td className="py-4 text-gray-500">{time}</td>
    </tr>
  )
}
