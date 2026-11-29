import { Geist, Geist_Mono } from "next/font/google"
import { cookies } from "next/headers"

import "./globals.css"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
})

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    const storedTheme = (await cookies()).get("theme")?.value
    const initialTheme =
        storedTheme === "light" || storedTheme === "dark" ? storedTheme : "system"

    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={cn(
                "antialiased",
                fontMono.variable,
                "font-sans",
                geist.variable,
                initialTheme === "dark" && "dark"
            )}
        >
            <body suppressHydrationWarning>
                <ThemeProvider initialTheme={initialTheme}>
                    <TooltipProvider>
                        <a
                            href="#main"
                            className="sr-only rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
                        >
                            Skip to content
                        </a>
                        <SiteHeader />
                        <main id="main">{children}</main>
                        <SiteFooter />
                        <Toaster position="top-right" />
                    </TooltipProvider>
                </ThemeProvider>
            </body>
        </html>
    )
}
