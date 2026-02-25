"use client"
import { useEffect, useState } from "react"

type Coin = {
  id: string
  name: string
  symbol: string
  image: string
  current_price: number
  market_cap: number
  price_change_percentage_24h: number
}

export default function Home() {
  const [coins, setCoins] = useState<Coin[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [darkmode, setDarkmode] = useState(false)


  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          "/api/crypto"
        )

        const data = await res.json()
        setCoins(data)
      } catch (error) {
        console.error("Error fetching:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <main className={`min-h-screen  p-6 flex  justify-center transition-colors duration-300 ${darkmode ? "bg-gray-900 text-white" : "bg-grey-100 text-black "
      }`}
    >
      <div className="w-full max-w-5xl">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-center mb-8 ">
            Mini Crypto Tracker
          </h1>
          <button onClick={() => setDarkmode(!darkmode)}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
          >
            {darkmode ? "Lightmode" : "Dark mode"}
          </button>
        </div>

        {loading ? (
          <p className="text-center">Loading...</p>
        ) : (
          <div className="overflow-x-auto w-full">
            <div>
              <input
                type="text"
                placeholder="search coin"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

            </div>

            <table className="min-w-full bg-white rounded-md  shadow mt-5">
              <thead className="bg-gray-200 text-left text-sm uppercase tracking-wider text-black border-b-cyan-300 ">
                <tr className="border-b-cyan-300">
                  <th className="p-4">Coin</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">24h %</th>
                  <th className="p-4">Market Cap</th>
                </tr>
              </thead>
              <tbody>
                {filteredCoins.map((coin) => (
                  <tr key={coin.id} className="border-b border-gray-300">
                    <td className="p-4 flex items-center gap-3">
                      <img src={coin.image} className="w-8 h-8" />
                      <div>
                        <p className="font-semibold text-black">{coin.name}</p>
                        <p className="text-sm text-gray-500 uppercase">
                          {coin.symbol}
                        </p>
                      </div>
                    </td>

                    <td className="p-4 text-black">
                      ${coin.current_price.toLocaleString()}
                    </td>

                    <td
                      className={`p-4 font-medium ${coin.price_change_percentage_24h >= 0
                          ? "text-green-600"
                          : "text-red-600"
                        }`}
                    >
                      {coin.price_change_percentage_24h?.toFixed(2)}%
                    </td>
                    <td className="p-4 text-black">
                      ${coin.market_cap.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}