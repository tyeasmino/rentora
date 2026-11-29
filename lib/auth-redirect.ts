export const DEFAULT_AUTH_REDIRECT = "/dashboard"

/**
 * Resolve a post-login destination without allowing open redirects.
 * Any single-slash internal path is accepted (dashboard, equipment details, ...).
 */
export function safeNextPath(raw?: string | string[] | null) {
    const value = Array.isArray(raw) ? raw[0] : raw
    if (!value || typeof value !== "string" || !value.startsWith("/")) {
        return DEFAULT_AUTH_REDIRECT
    }
    if (value.startsWith("//") || value.includes("\\")) {
        return DEFAULT_AUTH_REDIRECT
    }
    if (value.split("/").includes("..")) {
        return DEFAULT_AUTH_REDIRECT
    }
    if (/[\u0000-\u001f\u007f]/.test(value)) {
        return DEFAULT_AUTH_REDIRECT
    }
    return value
}
