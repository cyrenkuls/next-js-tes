import { NextResponse } from "next/server"
import { getMangaChapters } from "@/lib/api/mangadx"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    const result = await getMangaChapters(params.id, limit, offset)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Error in manga chapters API:", error)
    return NextResponse.json({ error: "Failed to fetch manga chapters" }, { status: 500 })
  }
}
