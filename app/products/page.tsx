import Link from "next/link"

const products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Phone" },
  { id: 3, name: "Tablet" },
]

export default function ProductsPage() {
  return (
    <div>
      <h3>Products List</h3>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <h4 className="product-title">{product.name}</h4>

            <Link href={`/products/${product.id}`}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}