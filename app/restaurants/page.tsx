"use client"

import { useState } from "react"
import { RestaurantList } from "@/components/restaurants/restaurant-list"
import { BookingModal } from "@/components/booking/booking-modal"
import type { Restaurant } from "@/lib/features/restaurants/restaurantApi"

export default function RestaurantsPage() {
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)

  const handleBookTable = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant)
    setIsBookingModalOpen(true)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Discover Restaurants</h1>
        <p className="text-muted-foreground">Find and book your perfect dining experience</p>
      </div>

      <RestaurantList onBookTable={handleBookTable} />

      <BookingModal
        restaurant={selectedRestaurant}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  )
}
