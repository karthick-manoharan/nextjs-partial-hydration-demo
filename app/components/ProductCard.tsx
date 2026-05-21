'use client'

type Product = { id: number; name: string; price: number; category: string }

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className="border rounded-lg p-4 shadow-sm">
            <div className="bg-gray-100 h-32 rounded mb-3 flex items-center justify-center text-gray-400">
                Image
            </div>
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-sm text-gray-500">{product.category}</p>
            <p className="text-blue-600 font-bold mt-1">${product.price}</p>
        </div>
    )
}