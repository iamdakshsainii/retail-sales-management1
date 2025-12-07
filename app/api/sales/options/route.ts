import { NextResponse } from "next/server"
import { getFilterOptions } from "@/lib/services/data-service"

export async function GET() {
  try {
    const options = getFilterOptions()
    return NextResponse.json(options)
  } catch (error) {
    console.error("Error fetching filter options:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
