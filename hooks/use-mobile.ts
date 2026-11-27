import * as React from "react"

// Dashboard switches to the off-canvas sidebar at the `lg` breakpoint (1024px),
// so mobile behavior must match it instead of Tailwind's default `md`.
const MOBILE_BREAKPOINT = 1024

function subscribe(onChange: () => void) {
    const query = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
}

function getSnapshot() {
    return window.innerWidth < MOBILE_BREAKPOINT
}

function getServerSnapshot() {
    return false
}

export function useIsMobile() {
    return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
