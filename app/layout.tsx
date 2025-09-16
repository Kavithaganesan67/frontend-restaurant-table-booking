"use client"

import type React from "react"

import { Provider } from "react-redux"
import { store } from "@/lib/store"
import { Header } from "@/components/layout/header"
import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background">
        <Provider store={store}>
          <Header />
          <main>{children}</main>
        </Provider>
      </body>
    </html>
  )
}