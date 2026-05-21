'use client'

export default function Navbar() {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
            <span className="text-xl font-bold">ShopCo</span>
            <div className="flex gap-6 text-sm">
                <a href="#">Home</a>
                <a href="#">Products</a>
                <a href="#">About</a>
            </div>
        </nav>
    )
}