import ProductCard from '../ProductCard'

export default function ProductCardExample() {
  return (
    <div className="p-8 max-w-xs">
      <ProductCard
        name="Herbal Wellness Tea"
        description="Premium blend of traditional herbs for daily wellness and vitality"
        image="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400"
        price="$24.99"
      />
    </div>
  )
}
