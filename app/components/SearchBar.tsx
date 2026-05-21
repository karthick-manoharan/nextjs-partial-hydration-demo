'use client'

import { useState } from 'react'

export default function SearchBar() {
    const [query, setQuery] = useState('')

    return (
        <div className="my-4">
            <input
                type="text"
                placeholder="Search products..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="border border-gray-300 rounded px-4 py-2 w-full max-w-md"
            />
            {query && <p className="text-sm text-gray-500 mt-1">Searching for: {query}</p>}
        </div>
    )
}