import { NextResponse } from "next/server"

export async function GET() {
  try {
    const res = await fetch(
  `${process.env.COINGECKO_URL}?vs_currency=usd&per_page=10&page=1`,
  {
    next: { revalidate: 60 },
  }
)

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch from CoinGecko" },
        { status: 500 }
      )
    }

    const data = await res.json()

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    )
  }
}