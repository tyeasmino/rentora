import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export const getSession = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  return session
}

export const requireRole = async (role: string) => {
  const session = await getSession()

  if (!session || session?.user?.role !== role) {
    redirect("/unauthorized")
  }

  return session
}

export const getToken = async () => {
  const session = await getSession()
  return session?.session?.token ?? null
}

export const authFetch = async (api: string, init: RequestInit = {}) => {
  const token = await getToken()
  const reqHeaders = new Headers(init.headers)

  if (token) {
    reqHeaders.set("authorization", `Bearer ${token}`)
  }

  const res = await fetch(api, {
    ...init,
    headers: reqHeaders,
  })

  return res
}

export const requireRoles = async (roles: string[]) => {
  const session = await getSession()
  const role = String(session?.user?.role ?? "")

  if (!session || !roles.includes(role)) {
    redirect("/unauthorized")
  }

  return session
}

export const requireAuth = async () => {
  const session = await getSession()

  if (!session) {
    redirect("/login")
  }

  return session
}

export const protectedMutation = async (
  api: string,
  method: string,
  data?: unknown
) => {
  const token = await getToken()
  const res = await fetch(api, {
    method: method,
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: data ? JSON.stringify(data) : null,
  })

  return res
}
