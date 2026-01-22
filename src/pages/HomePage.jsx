import { products } from '../data/mockData';
import ProductCard from '../components/ui/ProductCard';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  // Sadece ilk 4 ürünü "Featured" olarak alalım
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="space-y-16 py-8">
      
      {/* Hero Bölümü (Basit Banner) */}
      <section className="bg-gray-900 rounded-2xl overflow-hidden relative h-[400px] flex items-center">
        <div className="absolute inset-0">
            <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
                alt="Hero" 
                className="w-full h-full object-cover opacity-40"
            />
        </div>
        <div className="relative z-10 container px-8 md:px-16">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 max-w-xl">
                Tarzınızı Yansıtacak Yeni Koleksiyon.
            </h1>
            <Link to="/shop" className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors">
                Alışverişe Başla <ArrowRight className="w-4 h-4" />
            </Link>
        </div>
      </section>

      {/* Öne Çıkanlar */}
      <section>
        <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-bold">Öne Çıkan Ürünler</h2>
            <Link to="/shop" className="text-blue-600 font-medium hover:underline">
                Tümünü Gör
            </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </section>

    </div>
  );
};

export default HomePage;