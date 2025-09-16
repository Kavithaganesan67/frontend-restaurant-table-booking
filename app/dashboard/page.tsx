"use client"

import { useState } from "react"
import { useSelector } from "react-redux"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookingCard } from "@/components/dashboard/booking-card"
import { ProfileSettings } from "@/components/dashboard/profile-settings"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { useCancelBookingMutation } from "@/lib/features/bookings/bookingApi"
import type { RootState } from "@/lib/store"
import type { Booking } from "@/lib/features/bookings/bookingApi"
import { Search, Filter, Calendar, User, Settings } from "lucide-react"

// Mock booking data
const mockBookings: Booking[] = [
  {
    id: "booking-1",
    userId: "user-1",
    restaurantId: "1",
    restaurantName: "Bella Vista",
    tableId: "table-1",
    date: "2024-12-20",
    time: "7:00 PM",
    duration: 2,
    partySize: 4,
    status: "confirmed",
    specialRequests: "Anniversary dinner, window table preferred",
    createdAt: "2024-12-15T10:00:00Z",
    updatedAt: "2024-12-15T10:00:00Z",
  },
  {
    id: "booking-2",
    userId: "user-1",
    restaurantId: "2",
    restaurantName: "Sakura Sushi",
    tableId: "table-2",
    date: "2024-12-25",
    time: "6:30 PM",
    duration: 2,
    partySize: 2,
    status: "confirmed",
    createdAt: "2024-12-14T15:30:00Z",
    updatedAt: "2024-12-14T15:30:00Z",
  },
  {
    id: "booking-3",
    userId: "user-1",
    restaurantId: "3",
    restaurantName: "Spice Garden",
    tableId: "table-3",
    date: "2024-12-10",
    time: "12:30 PM",
    duration: 1,
    partySize: 3,
    status: "cancelled",
    createdAt: "2024-12-08T09:15:00Z",
    updatedAt: "2024-12-09T14:20:00Z",
  },
]

export default function DashboardPage() {
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [cancelBooking] = useCancelBookingMutation()

  // For demo purposes, using mock data
  const bookings = mockBookings
  const isLoading = false

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch = booking.restaurantName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const upcomingBookings = bookings.filter(
    (booking) => new Date(booking.date) > new Date() && booking.status === "confirmed",
  )
  const pastBookings = bookings.filter((booking) => new Date(booking.date) < new Date())

  const handleCancelBooking = async (bookingId: string) => {
    try {
      await cancelBooking(bookingId).unwrap()
      // Show success message
    } catch (error) {
      console.error("Failed to cancel booking:", error)
    }
  }

  const handleModifyBooking = (bookingId: string) => {
    // This would open a modal to modify the booking
    console.log("Modify booking:", bookingId)
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Please sign in to view your dashboard</h1>
        <p className="text-muted-foreground">You need to be logged in to access your bookings and profile.</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-muted-foreground">Manage your reservations and account settings</p>
      </div>

      {/* Dashboard Stats */}
      <div className="mb-8">
        <DashboardStats
          totalBookings={bookings.length}
          upcomingBookings={upcomingBookings.length}
          favoriteRestaurants={3}
          totalHours={bookings.reduce((total, booking) => total + booking.duration, 0)}
        />
      </div>

      <Tabs defaultValue="bookings" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="bookings" className="flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>My Bookings</span>
          </TabsTrigger>
          <TabsTrigger value="profile" className="flex items-center space-x-2">
            <User className="h-4 w-4" />
            <span>Profile</span>
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center space-x-2">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="bookings" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search restaurants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Bookings</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Bookings List */}
          {isLoading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Loading your bookings...</p>
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No bookings found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || statusFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "You haven't made any reservations yet"}
              </p>
              <Button>Browse Restaurants</Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">
                  {filteredBookings.length} Booking{filteredBookings.length !== 1 ? "s" : ""}
                </h2>
              </div>
              <div className="grid gap-4">
                {filteredBookings.map((booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onCancel={handleCancelBooking}
                    onModify={handleModifyBooking}
                  />
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="profile">
          <ProfileSettings />
        </TabsContent>

        <TabsContent value="settings">
          <div className="text-center py-8">
            <Settings className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Additional Settings</h3>
            <p className="text-muted-foreground">More settings options would be available here</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
