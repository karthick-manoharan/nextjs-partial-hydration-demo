'use client'

import ProductCard from './ProductCard'

const PRODUCTS = [
    { id: 1, name: 'Wireless Headphones', price: 79, category: 'Electronics' },
    { id: 2, name: 'Running Shoes', price: 120, category: 'Sports' },
    { id: 3, name: 'Coffee Maker', price: 55, category: 'Kitchen' },
    { id: 4, name: 'Desk Lamp', price: 35, category: 'Home' },
    { id: 5, name: 'Yoga Mat', price: 28, category: 'Sports' },
    { id: 6, name: 'Bluetooth Speaker', price: 95, category: 'Electronics' },
]

export default function ProductGrid() {
    return (
        <div className="grid grid-cols-3 gap-4">
            {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
    )
}