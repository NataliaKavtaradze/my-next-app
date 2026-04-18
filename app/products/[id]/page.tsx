import { notFound } from "next/navigation"
import ProductInfo from "./ProductInfo"

const products = [
  { id: "1", name: "Laptop" },
  { id: "2", name: "Phone" },
  { id: "3", name: "Tablet" },
]

export default function ProductPage({
  params,
}: {
  params: { id: string }
}) {
  const product = products.find((item) => item.id === params.id)

  if (!product) {
    notFound()
  }

  return (
    <div className="product-details">
      <h2>{product.name}</h2>

      <ProductInfo />
    </div>
  )
}