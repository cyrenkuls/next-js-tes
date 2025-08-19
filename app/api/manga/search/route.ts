import { NextResponse } from "next/server"
import { searchManga } from "@/lib/api/mangadx"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q") || ""
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    if (!query.trim()) {
      return NextResponse.json({ manga: [], total: 0 })
    }

    const result = await searchManga(query, limit, offset)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Error in search manga API:", error)
    return NextResponse.json({ error: "Failed to search manga" }, { status: 500 })
  }
}
