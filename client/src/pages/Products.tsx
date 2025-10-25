import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

export default function Products() {
  const products = [
    {
      name: "Herbal Wellness Tea",
      description: "Premium blend of traditional herbs for daily wellness and vitality",
      image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400",
      price: "$24.99",
    },
    {
      name: "Essential Oil Set",
      description: "Curated collection of pure essential oils for aromatherapy",
      image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400",
      price: "$49.99",
    },
    {
      name: "Acupressure Mat",
      description: "Professional-grade mat for self-care and stress relief",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400",
      price: "$39.99",
    },
    {
      name: "Gua Sha Tool",
      description: "Traditional jade tool for facial massage and lymphatic drainage",
      image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400",
      price: "$29.99",
    },
    {
      name: "Herbal Sleep Formula",
      description: "Natural supplement to support restful sleep and relaxation",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400",
      price: "$34.99",
    },
    {
      name: "Cupping Set",
      description: "Professional cupping therapy set for home use",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400",
      price: "$59.99",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-serif font-semibold mb-6">Our Products</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Premium wellness products to support your health journey at home
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
