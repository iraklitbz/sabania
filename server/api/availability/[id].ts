import { format } from "@formkit/tempo"
export default defineEventHandler(async (event): Promise<any> => {
    const config = useRuntimeConfig()
    setHeader(event, "Cache-Control", "no-store, no-cache, must-revalidate")
    try {
        const { id } = event.context.params as { id: string }
        const today = format(new Date(), "YYYY-MM-DD")
        const data: any = await $fetch(`${config.smoobuApiUrl}/api/reservations?apartmentId=${id}&from=${today}`, {
            method: "GET",
            retry: 0,
            headers: {
                "Content-Type": "application/json",
                "Api-Key": config.smoobuApiKey
            },
        })
        // Filter out cancellations
        if (!Array.isArray(data?.bookings)) throw new Error("Missing bookings")
        data.bookings = data.bookings.filter((b: any) => b.type !== "cancellation")
        return data
    }
    catch (error) {
        const status = (error as { statusCode?: number })?.statusCode
        console.error(status === 401
            ? "Smoobu rejected SMOOBU_API_KEY (401)"
            : "Smoobu availability request failed", status)
        throw createError({
            statusCode: 502,
            statusMessage: "Error fetching apartment data.",
        })
    }
}) 