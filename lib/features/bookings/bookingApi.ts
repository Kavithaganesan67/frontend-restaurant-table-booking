import { api } from "../../store"

export interface Booking {
  id: string
  userId: string
  restaurantId: string
  restaurantName: string
  tableId: string
  date: string
  time: string
  duration: number
  partySize: number
  status: "pending" | "confirmed" | "cancelled"
  specialRequests?: string
  createdAt: string
  updatedAt: string
}

export interface CreateBookingRequest {
  restaurantId: string
  tableId: string
  date: string
  time: string
  duration: number
  partySize: number
  specialRequests?: string
}

export interface BookingAvailability {
  date: string
  timeSlots: {
    time: string
    available: boolean
    tables: {
      id: string
      capacity: number
      type: string
      location: string
      pricePerHour?: number
    }[]
  }[]
}

export const bookingApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createBooking: builder.mutation<Booking, CreateBookingRequest>({
      query: (bookingData) => ({
        url: "/bookings",
        method: "POST",
        body: bookingData,
      }),
      invalidatesTags: ["Booking"],
    }),
    getUserBookings: builder.query<Booking[], void>({
      query: () => "/bookings/user",
      providesTags: ["Booking"],
    }),
    getBookingAvailability: builder.query<
      BookingAvailability[],
      { restaurantId: string; startDate: string; endDate: string }
    >({
      query: ({ restaurantId, startDate, endDate }) => ({
        url: `/bookings/availability/${restaurantId}`,
        params: { startDate, endDate },
      }),
    }),
    cancelBooking: builder.mutation<void, string>({
      query: (bookingId) => ({
        url: `/bookings/${bookingId}/cancel`,
        method: "PATCH",
      }),
      invalidatesTags: ["Booking"],
    }),
  }),
})

export const {
  useCreateBookingMutation,
  useGetUserBookingsQuery,
  useGetBookingAvailabilityQuery,
  useCancelBookingMutation,
} = bookingApi
