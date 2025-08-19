import { NextResponse } from "next/server"
import { getPopularManga } from "@/lib/api/mangadx"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    const manga = await getPopularManga(limit)

    return NextResponse.json({ manga })
  } catch (error) {
    console.error("Error in popular manga API:", error)
    return NextResponse.json({ error: "Failed to fetch popular manga" }, { status: 500 })
  }
}
