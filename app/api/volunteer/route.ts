import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { name, email, section } = await req.json()

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 })
    }

    const { neon } = await import("@neondatabase/serverless")
    const sql = neon(process.env.DATABASE_URL!)

    await sql`
      INSERT INTO volunteers (name, email, section, created_at)
      VALUES (${name}, ${email}, ${section || "General"}, NOW())
    `

    return NextResponse.json({ success: true, message: "You're now a volunteer!" })
  } catch (error) {
    console.error("Error saving volunteer:", error)
    return NextResponse.json({ error: "Failed to register volunteer" }, { status: 500 })
  }
}
