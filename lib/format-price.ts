const bdt = new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
})

export function formatBdt(value: number | string) {
    const amount = typeof value === "number" ? value : Number(value)
    return bdt.format(Number.isFinite(amount) ? amount : 0)
}
