import Link from "next/link"
import "./global.css"

export default function HomePage() {
  return (
    <div>
      <h2>მთავარი გვერდი</h2>

      <Link href="/products">Products</Link>
    </div>
  )
}
