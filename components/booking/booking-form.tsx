"use client"

import type React from "react"

import { useState } from "react"
import { useSelector } from "react-redux"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCreateBookingMutation } from "@/lib/features/bookings/bookingApi"
import type { RootState } from "@/lib/store"
import type { Restaurant } from "@/lib/features/restaurants/restaurantApi"
import { Users, Clock, Calendar, MessageSquare } from "lucide-react"

interface BookingFormProps {
  restaurant: Restaurant
  selectedDate: Date | undefined
  selectedTime: string | undefined
  selectedTableId: string | undefined
  onBookingComplete: (bookingId: string) => void
}

export function BookingForm({
  restaurant,
  selectedDate,
  selectedTime,
  selectedTableId,
  onBookingComplete,
}: BookingFormProps) {
  const [partySize, setPartySize] = useState<number>(2)
  const [duration, setDuration] = useState<number>(2)
  const [specialRequests, setSpecialRequests] = useState("")

  const { isAuthenticated } = useSelector((state: RootState) => state.auth)
  const [createBooking, { isLoading }] = useCreateBookingMutation()

  const canSubmit = selectedDate && selectedTime && selectedTableId && isAuthenticated

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!canSubmit) return

    try {
      const result = await createBooking({
        restaurantId: restaurant.id,
        tableId: selectedTableId,
        date: selectedDate.toISOString().split("T")[0],
        time: selectedTime,
        duration,
        partySize,
        specialRequests: specialRequests || undefined,
      }).unwrap()

      onBookingComplete(result.id)
    } catch (error) {
      console.error("Booking failed:", error)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Booking Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Booking Summary */}
          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <h3 className="font-semibold">Booking Summary</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>{selectedDate ? selectedDate.toLocaleDateString() : "No date selected"}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{selectedTime || "No time selected"}</span>
              </div>
            </div>
          </div>

          {/* Party Size */}
          <div className="space-y-2">
            <Label htmlFor="partySize" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Party Size</span>
            </Label>
            <Select value={partySize.toString()} onValueChange={(value) => setPartySize(Number(value))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((size) => (
                  <SelectItem key={size} value={size.toString()}>
                    {size} {size === 1 ? "person" : "people"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <Label htmlFor="duration" className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>Duration</span>
            </Label>
            <Select value={duration.toString()} onValueChange={(value) => setDuration(Number(value))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 hour</SelectItem>
                <SelectItem value="2">2 hours</SelectItem>
                <SelectItem value="3">3 hours</SelectItem>
                <SelectItem value="4">4 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Special Requests */}
          <div className="space-y-2">
            <Label htmlFor="specialRequests" className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4" />
              <span>Special Requests (Optional)</span>
            </Label>
            <Textarea
              id="specialRequests"
              placeholder="Any special requests, dietary restrictions, or celebrations?"
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              rows={3}
            />
          </div>

          {!isAuthenticated && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">Please sign in to complete your booking.</p>
            </div>
          )}

          <Button type="submit" className="w-full" disabled={!canSubmit || isLoading} size="lg">
            {isLoading ? "Creating Booking..." : "Confirm Booking"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
