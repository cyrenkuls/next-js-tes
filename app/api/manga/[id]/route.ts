import { NextResponse } from "next/server"
import { getMangaById } from "@/lib/api/mangadx"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const manga = await getMangaById(params.id)

    if (!manga) {
      return NextResponse.json({ error: "Manga not found" }, { status: 404 })
    }

    return NextResponse.json({ manga })
  } catch (error) {
    console.error("Error in manga detail API:", error)
    return NextResponse.json({ error: "Failed to fetch manga details" }, { status: 500 })
  }
}
