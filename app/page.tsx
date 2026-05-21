import Navbar from './components/Navbar'
import ProductGrid from './components/ProductGrid'
import SearchBar from './components/SearchBar'
import CartIcon from './components/CartIcon'

export default function Page() {
  return (
      <main>
        <Navbar />
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Products</h1>
            <CartIcon />
          </div>
          <SearchBar />
          <ProductGrid />
        </div>
      </main>
  )
}