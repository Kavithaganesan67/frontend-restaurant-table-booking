"use client"

import { useState } from "react"
import { RestaurantCard } from "./restaurant-card"
import { RestaurantFilters } from "./restaurant-filters"
import { RestaurantDetailModal } from "./restaurant-detail-modal"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import type { Restaurant, RestaurantFilters as Filters } from "@/lib/features/restaurants/restaurantApi"

interface RestaurantListProps {
  onBookTable: (restaurant: Restaurant) => void
}

// Mock data for demonstration
const mockRestaurants: Restaurant[] = [
  {
    id: "1",
    name: "Bella Vista",
    description:
      "Authentic Italian cuisine with a modern twist. Fresh pasta made daily and an extensive wine selection.",
    cuisine: "Italian",
    priceRange: "$$$",
    rating: 4.8,
    reviewCount: 324,
    image: "",
    address: "123 Main Street, Downtown",
    phone: "(555) 123-4567",
    openingHours: {
      monday: "5:00 PM - 10:00 PM",
      tuesday: "5:00 PM - 10:00 PM",
      wednesday: "5:00 PM - 10:00 PM",
      thursday: "5:00 PM - 10:00 PM",
      friday: "5:00 PM - 11:00 PM",
      saturday: "4:00 PM - 11:00 PM",
      sunday: "4:00 PM - 9:00 PM",
      today: "5:00 PM - 10:00 PM",
    },
    amenities: ["WiFi", "Parking", "Credit Cards", "Outdoor Seating", "Wine Bar"],
    tables: [],
  },
  {
    id: "2",
    name: "Sakura Sushi",
    description: "Traditional Japanese sushi bar with the freshest fish and authentic preparation methods.",
    cuisine: "Japanese",
    priceRange: "$$$$",
    rating: 4.9,
    reviewCount: 567,
    image: "",
    address: "456 Oak Avenue, Midtown",
    phone: "(555) 234-5678",
    openingHours: {
      monday: "6:00 PM - 10:00 PM",
      tuesday: "6:00 PM - 10:00 PM",
      wednesday: "6:00 PM - 10:00 PM",
      thursday: "6:00 PM - 10:00 PM",
      friday: "6:00 PM - 11:00 PM",
      saturday: "5:00 PM - 11:00 PM",
      sunday: "5:00 PM - 9:00 PM",
      today: "6:00 PM - 10:00 PM",
    },
    amenities: ["WiFi", "Credit Cards", "Sake Bar", "Private Dining"],
    tables: [],
  },
  {
    id: "3",
    name: "Spice Garden",
    description: "Vibrant Indian flavors with traditional spices and modern presentation. Vegetarian-friendly options.",
    cuisine: "Indian",
    priceRange: "$$",
    rating: 4.6,
    reviewCount: 289,
    image: "",
    address: "789 Elm Street, Uptown",
    phone: "(555) 345-6789",
    openingHours: {
      monday: "11:30 AM - 2:30 PM, 5:30 PM - 9:30 PM",
      tuesday: "11:30 AM - 2:30 PM, 5:30 PM - 9:30 PM",
      wednesday: "11:30 AM - 2:30 PM, 5:30 PM - 9:30 PM",
      thursday: "11:30 AM - 2:30 PM, 5:30 PM - 9:30 PM",
      friday: "11:30 AM - 2:30 PM, 5:30 PM - 10:00 PM",
      saturday: "12:00 PM - 10:00 PM",
      sunday: "12:00 PM - 9:00 PM",
      today: "11:30 AM - 2:30 PM, 5:30 PM - 9:30 PM",
    },
    amenities: ["WiFi", "Parking", "Credit Cards", "Vegetarian Options", "Takeout"],
    tables: [],
  },
]

export function RestaurantList({ onBookTable }: RestaurantListProps) {
  const [filters, setFilters] = useState<Filters>({})
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)

  // For demo purposes, we'll use mock data instead of the actual API call
  // const { data: restaurants, isLoading, error } = useGetRestaurantsQuery(filters)
  const restaurants = mockRestaurants
  const isLoading = false
  const error = null

  const filteredRestaurants =
    restaurants?.filter((restaurant) => {
      if (
        filters.search &&
        !restaurant.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        !restaurant.cuisine.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false
      }
      if (filters.cuisine && restaurant.cuisine !== filters.cuisine) {
        return false
      }
      if (filters.priceRange && restaurant.priceRange !== filters.priceRange) {
        return false
      }
      if (filters.rating && restaurant.rating < filters.rating) {
        return false
      }
      return true
    }) || []

  const handleViewDetails = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant)
    setIsDetailModalOpen(true)
  }

  const handleBookFromModal = (restaurant: Restaurant) => {
    setIsDetailModalOpen(false)
    onBookTable(restaurant)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading restaurants...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive mb-4">Failed to load restaurants</p>
        <Button variant="outline">Try Again</Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <RestaurantFilters filters={filters} onFiltersChange={setFilters} />

      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          {filteredRestaurants.length} Restaurant{filteredRestaurants.length !== 1 ? "s" : ""} Found
        </h2>
      </div>

      {filteredRestaurants.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No restaurants match your criteria</p>
          <Button variant="outline" onClick={() => setFilters({})}>
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} onViewDetails={handleViewDetails} />
          ))}
        </div>
      )}

      <RestaurantDetailModal
        restaurant={selectedRestaurant}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        onBookTable={handleBookFromModal}
      />
    </div>
  )
}
