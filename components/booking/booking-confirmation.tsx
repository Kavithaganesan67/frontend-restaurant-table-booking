"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Calendar, Clock, Users, MapPin, Phone } from "lucide-react"
import type { Restaurant } from "@/lib/features/restaurants/restaurantApi"

interface BookingConfirmationProps {
  bookingId: string
  restaurant: Restaurant
  date: Date
  time: string
  partySize: number
  tableType: string
  onClose: () => void
  onViewBookings: () => void
}

export function BookingConfirmation({
  bookingId,
  restaurant,
  date,
  time,
  partySize,
  tableType,
  onClose,
  onViewBookings,
}: BookingConfirmationProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="border-green-200 bg-green-50/50">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl text-green-800">Booking Confirmed!</CardTitle>
          <p className="text-green-600">Your table has been successfully reserved</p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Booking Details */}
          <div className="bg-background rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Booking Details</h3>
              <Badge variant="secondary">Booking #{bookingId.slice(-6)}</Badge>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">
                      {date.toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                    <p className="text-sm text-muted-foreground">Date</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">{time}</p>
                    <p className="text-sm text-muted-foreground">Time</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">
                      {partySize} {partySize === 1 ? "person" : "people"}
                    </p>
                    <p className="text-sm text-muted-foreground">Party size</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">{tableType} Table</p>
                    <p className="text-sm text-muted-foreground">Table type</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Restaurant Info */}
          <div className="bg-background rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Restaurant Information</h3>
            <div className="space-y-3">
              <div>
                <p className="font-medium text-lg">{restaurant.name}</p>
                <p className="text-muted-foreground">
                  {restaurant.cuisine} • {restaurant.priceRange}
                </p>
              </div>

              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{restaurant.address}</span>
              </div>

              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{restaurant.phone}</span>
              </div>
            </div>
          </div>

          {/* Important Notes */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-800 mb-2">Important Notes</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Please arrive on time for your reservation</li>
              <li>• Contact the restaurant if you need to make changes</li>
              <li>• Cancellations must be made at least 2 hours in advance</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={onViewBookings} className="flex-1">
              View My Bookings
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Book Another Table
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
