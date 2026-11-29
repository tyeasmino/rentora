"use client"

import * as React from "react"

export type Theme = "light" | "dark" | "system"

type ThemeContextValue = {
    theme: Theme
    resolvedTheme: "light" | "dark"
    setTheme: (theme: Theme) => void
    themes: Theme[]
}

const STORAGE_KEY = "theme"
const MAX_AGE = 60 * 60 * 24 * 365
const darkQuery = "(prefers-color-scheme: dark)"
const ThemeContext = React.createContext<ThemeContextValue | null>(null)
const themeListeners = new Set<() => void>()
let pendingTheme: Theme | undefined

function isTheme(value: string | null | undefined): value is Theme {
    return value === "light" || value === "dark" || value === "system"
}

function cookieTheme(): Theme | undefined {
    try {
        const match = document.cookie.match(
            new RegExp(`(?:^|;\\s*)${STORAGE_KEY}=(light|dark|system)(?:;|$)`)
        )
        return isTheme(match?.[1]) ? match[1] : undefined
    } catch {
        return undefined
    }
}

function readTheme(): Theme {
    if (pendingTheme) return pendingTheme
    return cookieTheme() ?? "system"
}

function subscribeTheme(listener: () => void) {
    // Cookie changes from another tab are picked up when the window regains focus.
    const onFocus = () => {
        pendingTheme = undefined
        listener()
    }
    window.addEventListener("focus", onFocus)
    return () => window.removeEventListener("focus", onFocus)
}

function writeTheme(next: Theme) {
    pendingTheme = next
    try {
        document.cookie = `${STORAGE_KEY}=${next}; path=/; max-age=${MAX_AGE}; samesite=lax`
    } catch {
        // Ignore blocked cookies; in-memory value still applies.
    }
    themeListeners.forEach((listener) => listener())
}

function subscribeSystemTheme(listener: () => void) {
    const media = window.matchMedia(darkQuery)
    media.addEventListener("change", listener)
    return () => media.removeEventListener("change", listener)
}

function getSystemTheme() {
    return window.matchMedia(darkQuery).matches
}

function getServerSystemTheme() {
    return false
}

/**
 * Theme state without rendering a <script> tag. The initial class is applied by
 * the server layout from the theme cookie; this provider keeps it in sync.
 */
function ThemeProvider({
    children,
    initialTheme = "system",
}: {
    children: React.ReactNode
    initialTheme?: Theme
}) {
    const theme = React.useSyncExternalStore(
        subscribeTheme,
        readTheme,
        () => initialTheme
    )
    const systemIsDark = React.useSyncExternalStore(
        subscribeSystemTheme,
        getSystemTheme,
        getServerSystemTheme
    )
    const resolvedTheme: "light" | "dark" =
        theme === "system" ? (systemIsDark ? "dark" : "light") : theme

    React.useEffect(() => {
        const root = document.documentElement
        root.classList.toggle("dark", resolvedTheme === "dark")
        root.style.colorScheme = resolvedTheme
    }, [resolvedTheme])

    const setTheme = React.useCallback((next: Theme) => writeTheme(next), [])

    const value = React.useMemo<ThemeContextValue>(
        () => ({
            theme,
            resolvedTheme,
            setTheme,
            themes: ["light", "dark", "system"],
        }),
        [theme, resolvedTheme, setTheme]
    )

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

function useTheme() {
    const context = React.useContext(ThemeContext)
    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider")
    }
    return context
}

function isTypingTarget(target: EventTarget | null) {
    if (!(target instanceof HTMLElement)) {
        return false
    }

    return (
        target.isContentEditable ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT"
    )
}

function ThemeHotkey() {
    const { resolvedTheme, setTheme } = useTheme()

    React.useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
            if (event.defaultPrevented || event.repeat) {
                return
            }

            if (event.metaKey || event.ctrlKey || event.altKey) {
                return
            }

            const key = event.key
            if (typeof key !== "string" || key.toLowerCase() !== "d") {
                return
            }

            if (isTypingTarget(event.target)) {
                return
            }

            setTheme(resolvedTheme === "dark" ? "light" : "dark")
        }

        window.addEventListener("keydown", onKeyDown)

        return () => {
            window.removeEventListener("keydown", onKeyDown)
        }
    }, [resolvedTheme, setTheme])

    return null
}

function AppThemeProvider({
    children,
    initialTheme,
}: {
    children: React.ReactNode
    initialTheme?: Theme
}) {
    return (
        <ThemeProvider initialTheme={initialTheme}>
            <ThemeHotkey />
            {children}
        </ThemeProvider>
    )
}

export { AppThemeProvider as ThemeProvider, useTheme }
