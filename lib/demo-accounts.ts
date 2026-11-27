/**
 * One-click demo logins shown on /login.
 *
 * TODO: Fill in the real demo credentials below. Until then the buttons show a
 * helpful message instead of attempting a sign-in with empty values.
 */
export type DemoRole = "customer" | "owner" | "admin"

export type DemoAccount = {
  email: string
  password: string
}

export const demoAccounts: Record<DemoRole, DemoAccount> = {
  customer: {
    email: "customer1@gmail.com",
    password: "Abcd1234",
  },
  owner: {
    email: "owner1@gmail.com",
    password: "Abcd1234",
  },
  admin: {
    email: "rentora@admin.com",
    password: "Abcd1234",
  },
}

export const demoAccountLabels: Record<DemoRole, string> = {
  customer: "Demo customer",
  owner: "Demo owner",
  admin: "Demo admin",
}
