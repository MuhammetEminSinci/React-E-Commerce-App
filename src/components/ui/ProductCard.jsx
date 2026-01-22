import { Star, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToast } = useToast(); // Hook'u çağır

  const handleAddToCart = (e) => {
    // Eğer buton yanlışlıkla linkin içindeyse sayfa değişimini engellemek için:
    e.preventDefault(); 
    addToCart(product);

    addToast(`${product.name} sepete eklendi!`, 'success');
  };

  return (
    <div className="group bg-white rounded-xl border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
      
      {/* --- Resim Alanı --- */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        
        {/* Resmin kendisi artık bir Link */}
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        
        {/* Sepete Ekle butonu (Link'in dışında, resmin üstünde yüzüyor) */}
        <div className="absolute bottom-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <button 
            onClick={handleAddToCart}
            className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
        
        {/* Kategori Etiketi */}
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider pointer-events-none">
          {product.category}
        </span>
      </div>

      {/* --- İçerik Alanı --- */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Yıldızlar ve Değerlendirme */}
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium text-gray-900">{product.rating}</span>
          <span className="text-sm text-gray-500">({product.reviews})</span>
        </div>
        
        {/* Ürün İsmi (Tıklanabilir Link) */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1 hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        
        {/* Fiyat */}
        <div className="mt-auto pt-2 flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600">
            {formatCurrency(product.price)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;