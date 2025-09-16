"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { DateTimeSelector } from "./date-time-selector"
import { TableSelector } from "./table-selector"
import { BookingForm } from "./booking-form"
import { BookingConfirmation } from "./booking-confirmation"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { Restaurant } from "@/lib/features/restaurants/restaurantApi"

interface BookingModalProps {
  restaurant: Restaurant | null
  isOpen: boolean
  onClose: () => void
}

type BookingStep = "datetime" | "table" | "details" | "confirmation"

export function BookingModal({ restaurant, isOpen, onClose }: BookingModalProps) {
  const [currentStep, setCurrentStep] = useState<BookingStep>("datetime")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>()
  const [selectedTime, setSelectedTime] = useState<string | undefined>()
  const [selectedTableId, setSelectedTableId] = useState<string | undefined>()
  const [partySize, setPartySize] = useState(2)
  const [bookingId, setBookingId] = useState<string>("")

  const steps: { key: BookingStep; title: string; description: string }[] = [
    { key: "datetime", title: "Date & Time", description: "Choose when you'd like to dine" },
    { key: "table", title: "Select Table", description: "Pick your preferred seating" },
    { key: "details", title: "Booking Details", description: "Confirm your reservation" },
    { key: "confirmation", title: "Confirmed", description: "Your table is booked!" },
  ]

  const currentStepIndex = steps.findIndex((step) => step.key === currentStep)
  const progress = ((currentStepIndex + 1) / steps.length) * 100

  const canProceedToTable = selectedDate && selectedTime
  const canProceedToDetails = selectedTableId

  const handleNext = () => {
    if (currentStep === "datetime" && canProceedToTable) {
      setCurrentStep("table")
    } else if (currentStep === "table" && canProceedToDetails) {
      setCurrentStep("details")
    }
  }

  const handleBack = () => {
    if (currentStep === "table") {
      setCurrentStep("datetime")
    } else if (currentStep === "details") {
      setCurrentStep("table")
    }
  }

  const handleBookingComplete = (id: string) => {
    setBookingId(id)
    setCurrentStep("confirmation")
  }

  const handleClose = () => {
    // Reset state when closing
    setCurrentStep("datetime")
    setSelectedDate(undefined)
    setSelectedTime(undefined)
    setSelectedTableId(undefined)
    setBookingId("")
    onClose()
  }

  const handleViewBookings = () => {
    handleClose()
    // Navigate to bookings page - this would be implemented with router
    console.log("Navigate to bookings page")
  }

  if (!restaurant) return null

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {currentStep === "confirmation" ? "Booking Confirmed" : `Book a Table at ${restaurant.name}`}
          </DialogTitle>
        </DialogHeader>

        {currentStep !== "confirmation" && (
          <div className="space-y-4">
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>
                  Step {currentStepIndex + 1} of {steps.length}
                </span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {/* Step Indicator */}
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.key} className="flex items-center">
                  <div
                    className={`flex items-center space-x-2 ${
                      index <= currentStepIndex ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        index < currentStepIndex
                          ? "bg-primary text-primary-foreground"
                          : index === currentStepIndex
                            ? "bg-primary/20 text-primary border-2 border-primary"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div className="hidden sm:block">
                      <p className="font-medium">{step.title}</p>
                      <p className="text-xs">{step.description}</p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-8 h-px mx-2 ${index < currentStepIndex ? "bg-primary" : "bg-muted"}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-6">
          {currentStep === "datetime" && (
            <DateTimeSelector
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onDateChange={setSelectedDate}
              onTimeChange={setSelectedTime}
            />
          )}

          {currentStep === "table" && (
            <TableSelector
              tables={[]}
              selectedTableId={selectedTableId}
              onTableSelect={setSelectedTableId}
              partySize={partySize}
            />
          )}

          {currentStep === "details" && (
            <BookingForm
              restaurant={restaurant}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              selectedTableId={selectedTableId}
              onBookingComplete={handleBookingComplete}
            />
          )}

          {currentStep === "confirmation" && selectedDate && selectedTime && (
            <BookingConfirmation
              bookingId={bookingId}
              restaurant={restaurant}
              date={selectedDate}
              time={selectedTime}
              partySize={partySize}
              tableType="Standard" // This would come from selected table
              onClose={handleClose}
              onViewBookings={handleViewBookings}
            />
          )}
        </div>

        {currentStep !== "confirmation" && currentStep !== "details" && (
          <div className="flex justify-between pt-4 border-t">
            <Button variant="outline" onClick={handleBack} disabled={currentStep === "datetime"}>
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={
                (currentStep === "datetime" && !canProceedToTable) || (currentStep === "table" && !canProceedToDetails)
              }
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
