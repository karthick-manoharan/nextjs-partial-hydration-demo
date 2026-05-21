'use client'

import { useState } from 'react'

export default function CartIcon() {
    const [count, setCount] = useState(0)

    return (
        <button
            onClick={() => setCount(c => c + 1)}
            className="relative bg-blue-600 text-white px-4 py-2 rounded"
        >
            Cart
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">
        {count}
      </span>
        </button>
    )
}