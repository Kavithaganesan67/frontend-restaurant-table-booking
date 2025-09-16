import { api } from "../../store"

export interface Restaurant {
  id: string
  name: string
  description: string
  cuisine: string
  priceRange: string
  rating: number
  reviewCount: number
  image: string
  address: string
  phone: string
  openingHours: {
    [key: string]: string
  }
  amenities: string[]
  tables: Table[]
}

export interface Table {
  id: string
  restaurantId: string
  capacity: number
  type: string
  location: string
  isAvailable: boolean
  pricePerHour?: number
}

export interface RestaurantFilters {
  cuisine?: string
  priceRange?: string
  rating?: number
  location?: string
  search?: string
}

export const restaurantApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getRestaurants: builder.query<Restaurant[], RestaurantFilters>({
      query: (filters) => ({
        url: "/restaurants",
        params: filters,
      }),
      providesTags: ["Restaurant"],
    }),
    getRestaurant: builder.query<Restaurant, string>({
      query: (id) => `/restaurants/${id}`,
      providesTags: (result, error, id) => [{ type: "Restaurant", id }],
    }),
    getRestaurantTables: builder.query<Table[], { restaurantId: string; date: string; time: string }>({
      query: ({ restaurantId, date, time }) => ({
        url: `/restaurants/${restaurantId}/tables`,
        params: { date, time },
      }),
    }),
  }),
})

export const { useGetRestaurantsQuery, useGetRestaurantQuery, useGetRestaurantTablesQuery } = restaurantApi
