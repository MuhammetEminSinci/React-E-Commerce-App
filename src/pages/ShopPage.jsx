import { products } from '../data/mockData';
import ProductCard from '../components/ui/ProductCard';
import { Filter } from 'lucide-react';

const ShopPage = () => {
  return (
    <div className="py-8">
      {/* Başlık ve Filtre Barı */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Tüm Ürünler</h2>
          <p className="text-gray-500 mt-1">En yeni koleksiyonumuzu keşfedin.</p>
        </div>
        
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
          <Filter className="w-4 h-4" />
          <span className="text-sm font-medium">Filtrele & Sırala</span>
        </button>
      </div>

      {/* Ürün Grid Yapısı */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ShopPage;