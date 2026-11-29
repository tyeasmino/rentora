"use client"

import * as React from "react"
import { useTheme } from "@/components/theme-provider"
import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ThemeToggleProps = {
  className?: string
  size?: "default" | "sm" | "icon" | "icon-sm"
}

function subscribe() {
  return () => {}
}

function getSnapshot() {
  return true
}

function getServerSnapshot() {
  return false
}

export function ThemeToggle({ className, size = "icon" }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )
  const isDark = mounted && resolvedTheme === "dark"

  return (
    <Button
      type="button"
      variant="ghost"
      size={size}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn("rounded-full", className)}
    >
      {mounted ? (
        isDark ? (
          <Moon className="size-[18px]" aria-hidden />
        ) : (
          <Sun className="size-[18px]" aria-hidden />
        )
      ) : (
        <span className="size-[18px]" aria-hidden />
      )}
    </Button>
  )
}
