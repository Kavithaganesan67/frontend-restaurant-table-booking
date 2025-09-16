"use client"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, CalendarIcon } from "lucide-react"

interface DateTimeSelectorProps {
  selectedDate: Date | undefined
  selectedTime: string | undefined
  onDateChange: (date: Date | undefined) => void
  onTimeChange: (time: string) => void
}

const timeSlots = [
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
]

export function DateTimeSelector({ selectedDate, selectedTime, onDateChange, onTimeChange }: DateTimeSelectorProps) {
  const today = new Date()
  const maxDate = new Date()
  maxDate.setDate(today.getDate() + 30)

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 justify-center">
            <CalendarIcon className="h-5 w-5" />
            <span>Select Date</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={onDateChange}
            disabled={(date) => date < today || date > maxDate}
            className="rounded-md border w-[80%]"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Select Time</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!selectedDate ? (
            <p className="text-muted-foreground text-center py-8">Please select a date first</p>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {timeSlots.map((time) => {
                const isSelected = selectedTime === time
                const isAvailable = Math.random() > 0.3 // Mock availability

                return (
                  <Button
                    key={time}
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    disabled={!isAvailable}
                    onClick={() => onTimeChange(time)}
                    className={`relative ${isSelected ? "ring-2 ring-primary" : ""}`}
                  >
                    {time}
                    {!isAvailable && (
                      <Badge variant="destructive" className="absolute -top-1 -right-1 text-xs px-1">
                        Full
                      </Badge>
                    )}
                  </Button>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
