"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, MoreVertical } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Booking } from "@/lib/features/bookings/bookingApi"

interface BookingCardProps {
  booking: Booking
  onCancel: (bookingId: string) => void
  onModify: (bookingId: string) => void
}

export function BookingCard({ booking, onCancel, onModify }: BookingCardProps) {
  const bookingDate = new Date(booking.date)
  const isUpcoming = bookingDate > new Date()
  const isPast = bookingDate < new Date()

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <Card className={`${isPast ? "opacity-75" : ""} hover:shadow-md transition-shadow`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">{booking.restaurantName}</h3>
            <p className="text-sm text-muted-foreground">Booking #{booking.id.slice(-6)}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className={getStatusColor(booking.status)} variant="outline">
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </Badge>
            {isUpcoming && booking.status === "confirmed" && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onModify(booking.id)}>Modify Booking</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onCancel(booking.id)} className="text-destructive">
                    Cancel Booking
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>
              {bookingDate.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{booking.time}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>
              {booking.partySize} {booking.partySize === 1 ? "person" : "people"}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{booking.duration}h duration</span>
          </div>
        </div>

        {booking.specialRequests && (
          <div className="bg-muted/50 rounded-lg p-3">
            <p className="text-sm">
              <span className="font-medium">Special requests:</span> {booking.specialRequests}
            </p>
          </div>
        )}

        {isUpcoming && booking.status === "confirmed" && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              <strong>Reminder:</strong> Please arrive on time for your reservation. Contact the restaurant if you need
              to make any changes.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
