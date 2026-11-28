export const DEFAULT_AUTH_REDIRECT = "/dashboard"

/**
 * Resolve a post-login destination without allowing open redirects.
 * Only internal dashboard paths are accepted.
 */
export function safeNextPath(raw?: string | string[] | null) {
    const value = Array.isArray(raw) ? raw[0] : raw
    if (!value || !value.startsWith("/dashboard")) return DEFAULT_AUTH_REDIRECT
    if (value.startsWith("//") || value.includes("\\")) return DEFAULT_AUTH_REDIRECT
    if (value.split("/").includes("..")) return DEFAULT_AUTH_REDIRECT
    return value
}
