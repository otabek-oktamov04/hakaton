"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface ProductRecommendationStageProps {
  onNext: () => void
}

const products = [
  {
    id: 1,
    name: "Premium Burberry Polo",
    price: "$189.99",
    originalPrice: "$249.99",
    image: "/polo-shirt.png",
    colors: ["Forest Green", "Navy Blue", "Charcoal"],
    match: "98%",
    reason: "Matches your classic style preference",
    reviews: 342,
    rating: 4.9,
    inStock: 12,
    description: "Timeless polo shirt with premium cotton blend",
  },
  {
    id: 2,
    name: "Premium Ribbed Sweater",
    price: "$159.99",
    originalPrice: "$219.99",
    image: "/sweater.png",
    colors: ["Camel", "Cream", "Charcoal Gray"],
    match: "96%",
    reason: "Perfect for layering with your existing wardrobe",
    reviews: 287,
    rating: 4.8,
    inStock: 18,
    description: "Luxurious ribbed knit with premium finish",
  },
  {
    id: 3,
    name: "Urban Runner Pro Sneakers",
    price: "$129.99",
    originalPrice: "$179.99",
    image: "👟",
    colors: ["Black", "White", "Navy"],
    match: "94%",
    reason: "Complements your recent purchase",
    reviews: 512,
    rating: 4.9,
    inStock: 25,
    description: "Advanced comfort technology with premium materials",
  },
  {
    id: 4,
    name: "Tech Flex Jacket",
    price: "$199.99",
    originalPrice: "$279.99",
    image: "🧥",
    colors: ["Blue", "Gray", "Black"],
    match: "92%",
    reason: "Versatile piece for any occasion",
    reviews: 198,
    rating: 4.7,
    inStock: 8,
    description: "Weather-resistant with premium insulation",
  },
]

export function ProductRecommendationStage({ onNext }: ProductRecommendationStageProps) {
  const [visibleProducts, setVisibleProducts] = useState<number[]>([])
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null)
  const [showVariants, setShowVariants] = useState(false)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)

  useEffect(() => {
    products.forEach((_, index) => {
      setTimeout(() => {
        setVisibleProducts((prev) => [...prev, index])
      }, index * 400)
    })
  }, [])

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Personalized Recommendations</h2>
        <p className="text-slate-400">Products tailored to Muhammad Ali's preferences...</p>
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`transition-all duration-500 transform ${
              visibleProducts.includes(index) ? "opacity-100 scale-100" : "opacity-0 scale-75"
            }`}
          >
            <div
              onClick={() => {
                setSelectedProduct(product.id)
                setShowVariants(true)
                setSelectedColor(null)
              }}
              className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 border border-slate-700 hover:border-blue-500 transition-all cursor-pointer group h-full"
            >
              {/* Match Badge */}
              <div className="absolute top-4 right-4 bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-semibold">
                {product.match} Match
              </div>

              {/* Discount Badge */}
              {product.originalPrice && (
                <div className="absolute top-4 left-4 bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-xs font-semibold">
                  Save{" "}
                  {Math.round(
                    ((Number.parseFloat(product.originalPrice) - Number.parseFloat(product.price)) /
                      Number.parseFloat(product.originalPrice)) *
                      100,
                  )}
                  %
                </div>
              )}

              {/* Product Image */}
              <div className="mb-4 h-48 relative rounded-lg overflow-hidden bg-slate-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                {product.image.startsWith("/") ? (
                  <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                ) : (
                  <div className="text-6xl">{product.image}</div>
                )}
              </div>

              {/* Product Info */}
              <h3 className="text-lg font-bold text-white mb-2">{product.name}</h3>
              <p className="text-xs text-slate-400 mb-3">{product.description}</p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-xs text-slate-400">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-3">
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold text-blue-400">{product.price}</p>
                  {product.originalPrice && (
                    <p className="text-sm text-slate-500 line-through">{product.originalPrice}</p>
                  )}
                </div>
              </div>

              {/* Match Reason */}
              <p className="text-xs text-slate-400 mb-3 italic">💡 {product.reason}</p>

              {/* Stock Status */}
              <div className="mb-3">
                <p className="text-xs text-slate-400">
                  {product.inStock > 10 ? "✓ In Stock" : "⚠ Limited Stock"} ({product.inStock} available)
                </p>
              </div>

              {/* Colors Preview */}
              <div className="space-y-2 mb-4">
                <p className="text-xs text-slate-400">Available Colors</p>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <div
                      key={color}
                      className="w-6 h-6 rounded-full border-2 border-slate-600 hover:border-blue-400 transition-colors"
                      title={color}
                    />
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button className="w-full py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded font-semibold text-sm hover:shadow-lg hover:shadow-blue-500/50 transition-all">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Variants Modal */}
      {showVariants && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 rounded-lg p-8 max-w-md w-full border border-slate-700">
            <div className="text-center space-y-4">
              {/* Product Image */}
              <div className="relative w-full h-64 rounded-lg overflow-hidden bg-slate-800 flex items-center justify-center">
                {products.find((p) => p.id === selectedProduct)?.image.startsWith("/") ? (
                  <Image
                    src={products.find((p) => p.id === selectedProduct)?.image || ""}
                    alt="Product"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="text-6xl">{products.find((p) => p.id === selectedProduct)?.image}</div>
                )}
              </div>

              <h3 className="text-2xl font-bold text-white">{products.find((p) => p.id === selectedProduct)?.name}</h3>
              <p className="text-slate-400">{products.find((p) => p.id === selectedProduct)?.description}</p>

              <p className="text-slate-400 font-semibold">Choose your preferred color:</p>

              <div className="grid grid-cols-3 gap-3">
                {products
                  .find((p) => p.id === selectedProduct)
                  ?.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`py-2 px-3 rounded transition-colors text-sm font-medium ${
                        selectedColor === color
                          ? "bg-blue-500 text-white"
                          : "bg-slate-800 hover:bg-slate-700 text-white"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
              </div>

              <div className="space-y-2">
                <p className="text-2xl font-bold text-blue-400">
                  {products.find((p) => p.id === selectedProduct)?.price}
                </p>
                <p className="text-xs text-green-400">✓ Free shipping on orders over $100</p>
              </div>

              <button
                onClick={() => setShowVariants(false)}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all"
              >
                Add to Cart - {selectedColor || "Select Color"}
              </button>

              <button
                onClick={() => setShowVariants(false)}
                className="w-full py-2 bg-slate-800 text-white rounded-lg font-semibold hover:bg-slate-700 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-center pt-4">
        <button
          onClick={onNext}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
        >
          Proceed to Call
        </button>
      </div>
    </div>
  )
}
