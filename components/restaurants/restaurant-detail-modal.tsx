"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, MapPin, Phone, Users, Wifi, Car, CreditCard } from "lucide-react"
import type { Restaurant } from "@/lib/features/restaurants/restaurantApi"

interface RestaurantDetailModalProps {
  restaurant: Restaurant | null
  isOpen: boolean
  onClose: () => void
  onBookTable: (restaurant: Restaurant) => void
}

export function RestaurantDetailModal({ restaurant, isOpen, onClose, onBookTable }: RestaurantDetailModalProps) {
  if (!restaurant) return null

  const amenityIcons: { [key: string]: any } = {
    WiFi: Wifi,
    Parking: Car,
    "Credit Cards": CreditCard,
    "Outdoor Seating": Users,
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{restaurant.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Hero Image */}
          <div className="h-64 rounded-lg overflow-hidden">
            <img
              src={
                restaurant.image ||
                `/placeholder.svg?height=300&width=800&query=${restaurant.name} restaurant dining room`
              }
              alt={restaurant.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Basic Info */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-1">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{restaurant.rating}</span>
              <span className="text-muted-foreground">({restaurant.reviewCount} reviews)</span>
            </div>
            <Badge variant="secondary">{restaurant.cuisine}</Badge>
            <Badge variant="outline">{restaurant.priceRange}</Badge>
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="menu">Menu & Hours</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">About</h3>
                <p className="text-muted-foreground">{restaurant.description}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">Contact & Location</h3>
                  <div className="space-y-2">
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

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">Amenities</h3>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.amenities.map((amenity) => {
                      const Icon = amenityIcons[amenity] || Users
                      return (
                        <div key={amenity} className="flex items-center space-x-1 text-sm bg-muted px-2 py-1 rounded">
                          <Icon className="h-3 w-3" />
                          <span>{amenity}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="menu" className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-3">Opening Hours</h3>
                <div className="grid gap-2">
                  {Object.entries(restaurant.openingHours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="capitalize font-medium">{day}</span>
                      <span className="text-muted-foreground">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Popular Dishes</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex space-x-3 p-3 border rounded-lg">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded"></div>
                      <div>
                        <h4 className="font-medium">Signature Dish {i}</h4>
                        <p className="text-sm text-muted-foreground">Delicious description</p>
                        <p className="text-sm font-semibold text-primary">${15 + i * 5}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="space-y-4">
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border-b pb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full"></div>
                      <div>
                        <p className="font-medium">Customer {i}</p>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Amazing food and great service! The atmosphere was perfect for our anniversary dinner.
                    </p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex space-x-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Close
            </Button>
            <Button onClick={() => onBookTable(restaurant)} className="flex-1">
              Book a Table
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
