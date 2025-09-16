"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, Star, TrendingUp } from "lucide-react"

interface DashboardStatsProps {
  totalBookings: number
  upcomingBookings: number
  favoriteRestaurants: number
  totalHours: number
}

export function DashboardStats({
  totalBookings,
  upcomingBookings,
  favoriteRestaurants,
  totalHours,
}: DashboardStatsProps) {
  const stats = [
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: Calendar,
      description: "All time reservations",
      color: "text-blue-600",
    },
    {
      title: "Upcoming",
      value: upcomingBookings,
      icon: Clock,
      description: "Confirmed reservations",
      color: "text-green-600",
    },
    {
      title: "Favorite Places",
      value: favoriteRestaurants,
      icon: Star,
      description: "Restaurants you love",
      color: "text-yellow-600",
    },
    {
      title: "Dining Hours",
      value: totalHours,
      icon: TrendingUp,
      description: "Total hours booked",
      color: "text-purple-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
