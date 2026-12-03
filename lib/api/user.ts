export type AdminUser = {
  id: string
  name: string
  email: string
  emailVerified: boolean
  image?: string | null
  role?: string | null
  banned?: boolean | null
  banReason?: string | null
  banExpires?: string | Date | null
  createdAt: string | Date
  updatedAt: string | Date
  phone?: string | null
  address?: string | null
}

export type AdminUsersResponse = {
  users: AdminUser[]
  total: number
  limit?: number
  offset?: number
}

export async function getAdminUsers(): Promise<AdminUsersResponse> {
  const response = await fetch("/api/admin/users?limit=100&offset=0", {
    cache: "no-store",
  })

  const data = (await response.json().catch(() => null)) as
    | AdminUsersResponse
    | { error?: string }
    | null

  if (!response.ok) {
    const message =
      data && "error" in data && typeof data.error === "string"
        ? data.error
        : "Could not load users."
    throw new Error(message)
  }

  if (!data || !("users" in data) || !Array.isArray(data.users)) {
    throw new Error("Unexpected users response.")
  }

  return {
    users: data.users,
    total: Number(data.total) || data.users.length,
    limit: data.limit,
    offset: data.offset,
  }
}

export async function updateAdminUserRole(userId: string, role: "customer" | "owner" | "admin") {
  const response = await fetch(`/api/admin/users/${encodeURIComponent(userId)}/role`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ role }),
  })

  const data = (await response.json().catch(() => null)) as
    | { ok?: boolean; error?: string }
    | null

  if (!response.ok) {
    throw new Error(data?.error || "Could not update role.")
  }

  return data
}
