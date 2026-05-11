"use client"

import { createContext, useState, useContext, type ReactNode } from "react"
import { useColorScheme } from "react-native"

type ThemeType = "light" | "dark"

interface ThemeContextType {
  theme: ThemeType
  toggleTheme: () => void
  colors: {
    primary: string
    secondary: string
    background: string
    card: string
    text: string
    border: string
    notification: string
    accent: string
  }
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const deviceTheme = useColorScheme() as ThemeType
  const [theme, setTheme] = useState<ThemeType>(deviceTheme || "light")

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"))
  }

  const lightColors = {
    primary: "#34495E",
    secondary: "#5DADE2",
    background: "#F5F7FA",
    card: "#FFFFFF",
    text: "#2C3E50",
    border: "#E5E8E8",
    notification: "#5DADE2",
    accent: "#5DADE2",
  }

  const darkColors = {
    primary: "#5DADE2",
    secondary: "#34495E",
    background: "#1A202C",
    card: "#2D3748",
    text: "#F7FAFC",
    border: "#4A5568",
    notification: "#5DADE2",
    accent: "#5DADE2",
  }

  const colors = theme === "light" ? lightColors : darkColors

  return <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
