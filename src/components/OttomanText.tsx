"use client"

import type React from "react"
import { Text, type TextProps, StyleSheet } from "react-native"
import { useTheme } from "../context/ThemeContext"

interface OttomanTextProps extends TextProps {
  children: React.ReactNode
  size?: "small" | "medium" | "large"
}

const OttomanText: React.FC<OttomanTextProps> = ({ children, style, size = "medium", ...props }) => {
  const { colors } = useTheme()

  const getFontSize = () => {
    switch (size) {
      case "small":
        return 14
      case "large":
        return 20
      default:
        return 16
    }
  }

  return (
    <Text
      {...props}
      style={[
        styles.text,
        {
          color: colors.text,
          fontSize: getFontSize(),
        },
        style,
      ]}
    >
      {children}
    </Text>
  )
}

const styles = StyleSheet.create({
  text: {
    writingDirection: "rtl",
    textAlign: "right",
    fontFamily: "System",
  },
})

export default OttomanText
