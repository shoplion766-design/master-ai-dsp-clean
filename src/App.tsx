import { useState } from 'react'
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold mb-6">Master AI DSP</h1>

      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <p className="text-lg mb-4">
          Welcome to your AI DSP dashboard!
        </p>

        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded mb-2"
        >
          Count is {count}
        </button>

        <p className="text-sm text-gray-500">
          Edit <code>src/App.tsx</code> and save to see HMR in action.
        </p>
      </div>

      <footer className="mt-6 text-gray-400">
        Powered by Vite + React + Tailwind
      </footer>
    </div>
  )
}

export default App