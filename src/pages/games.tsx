import { useState } from "react"
import guess from "../images/guess.png"

export default function Game() {
  const [number, setNumber] = useState('')

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center gap-6">
        <div className="flex items-center justify-center">
            <img
                alt="Guess game picture"
                src={guess}
                className="w-60 rounded-md bg-white/5 ring-1 ring-white/10"
            />
        </div>
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Guessing game</h1>
      <h2 className="text-lg text-gray-700 dark:text-gray-300">I will try to guess the number YOU are thinking of!</h2>
      <h2 className="text-md text-gray-500 dark:text-gray-400">Type a number below and see if I can guess it!</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Type a number..."
        className="rounded-md border border-white-300 px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      {number && (
        <p className="text-lg text-indigo-600 font-semibold">
          ¡You are thinking of the number {number}!
        </p>
      )}
    </div>
  )
}