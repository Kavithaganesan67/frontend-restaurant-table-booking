"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Phone, Clock } from "lucide-react"
import type { Restaurant } from "@/lib/features/restaurants/restaurantApi"

interface RestaurantCardProps {
  restaurant: Restaurant
  onViewDetails: (restaurant: Restaurant) => void
}

export function RestaurantCard({ restaurant, onViewDetails }: RestaurantCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
      <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 relative overflow-hidden">
        <img
          src={restaurant.image || `/placeholder.svg?height=200&width=400&query=${restaurant.name} restaurant interior`}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-background/90 text-foreground">
            {restaurant.priceRange}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-semibold text-foreground">{restaurant.name}</h3>
            <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{restaurant.rating}</span>
            <span className="text-xs text-muted-foreground">({restaurant.reviewCount})</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">{restaurant.description}</p>

        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="truncate">{restaurant.address}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>{restaurant.phone}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Open today: {restaurant.openingHours.today || "9:00 AM - 10:00 PM"}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {restaurant.amenities.slice(0, 3).map((amenity) => (
            <Badge key={amenity} variant="outline" className="text-xs">
              {amenity}
            </Badge>
          ))}
          {restaurant.amenities.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{restaurant.amenities.length - 3} more
            </Badge>
          )}
        </div>

        <Button className="w-full mt-4" onClick={() => onViewDetails(restaurant)}>
          View Details & Book
        </Button>
      </CardContent>
    </Card>
  )
}
