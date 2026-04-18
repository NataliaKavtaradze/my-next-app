"use client"

import { useParams } from "next/navigation"

export default function ProductInfo() {
  const params = useParams()

  return (
    <div>
      <p>არჩეული პროდუქტის ID: {params.id}</p>
    </div>
  )
}