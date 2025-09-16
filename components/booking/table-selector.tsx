"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, MapPin, DollarSign } from "lucide-react"
import type { Table } from "@/lib/features/restaurants/restaurantApi"

interface TableSelectorProps {
  tables: Table[]
  selectedTableId: string | undefined
  onTableSelect: (tableId: string) => void
  partySize: number
}

// Mock table data
const mockTables: Table[] = [
  {
    id: "table-1",
    restaurantId: "1",
    capacity: 2,
    type: "Window",
    location: "By the window with city view",
    isAvailable: true,
    pricePerHour: 0,
  },
  {
    id: "table-2",
    restaurantId: "1",
    capacity: 4,
    type: "Standard",
    location: "Main dining area",
    isAvailable: true,
    pricePerHour: 0,
  },
  {
    id: "table-3",
    restaurantId: "1",
    capacity: 6,
    type: "Round",
    location: "Center of restaurant",
    isAvailable: true,
    pricePerHour: 0,
  },
  {
    id: "table-4",
    restaurantId: "1",
    capacity: 8,
    type: "Private",
    location: "Private dining room",
    isAvailable: true,
    pricePerHour: 25,
  },
  {
    id: "table-5",
    restaurantId: "1",
    capacity: 4,
    type: "Patio",
    location: "Outdoor patio seating",
    isAvailable: false,
    pricePerHour: 0,
  },
]

export function TableSelector({ selectedTableId, onTableSelect, partySize }: TableSelectorProps) {
  const availableTables = mockTables.filter((table) => table.isAvailable && table.capacity >= partySize)

  if (availableTables.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Available Tables</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-8">
            No tables available for {partySize} people at this time. Please try a different time slot.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Choose Your Table</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {availableTables.map((table) => {
            const isSelected = selectedTableId === table.id

            return (
              <div
                key={table.id}
                className={`border rounded-lg p-4 cursor-pointer transition-all ${
                  isSelected
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                    : "border-border hover:border-primary/50"
                }`}
                onClick={() => onTableSelect(table.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{table.type} Table</h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>Seats {table.capacity}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{table.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    {table.pricePerHour && table.pricePerHour > 0 ? (
                      <Badge variant="secondary" className="flex items-center space-x-1">
                        <DollarSign className="h-3 w-3" />
                        <span>${table.pricePerHour}/hr</span>
                      </Badge>
                    ) : (
                      <Badge variant="outline">Free</Badge>
                    )}
                    {isSelected && <Badge variant="default">Selected</Badge>}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    Perfect for {partySize === 1 ? "solo dining" : `${partySize} people`}
                  </div>
                  <Button
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      onTableSelect(table.id)
                    }}
                  >
                    {isSelected ? "Selected" : "Select"}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
