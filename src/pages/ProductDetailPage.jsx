import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Minus, Plus, ShoppingCart, ArrowLeft, Truck, ShieldCheck } from 'lucide-react';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';
import { useToast } from '../context/ToastContext';

const ProductDetailPage = () => {
  const { id } = useParams(); // URL'deki :id parametresini alır
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('desc'); // Tab kontrolü için
  const { addToast } = useToast(); // Hook'u çağır

  // Sayfa yüklendiğinde ID'ye göre ürünü bul
  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      // Sayfa değiştiğinde en tepeye kaydır
      window.scrollTo(0, 0);
    } else {
      // Ürün yoksa anasayfaya at (veya 404 sayfasına)
      navigate('/');
    }
  }, [id, navigate]);

  if (!product) return null; // Yükleniyor durumu

  const handleAddToCart = () => {
    // Sepete eklerken adedi de dikkate alıyoruz
    // Not: Context'teki addToCart fonksiyonumuz şu an tek tek ekliyor.
    // Çoklu ekleme için basit bir döngü veya Context güncellemesi yapabiliriz.
    // Şimdilik Context'i basit tuttuğumuz için döngü ile ekleyelim:
    for(let i=0; i < quantity; i++){
        addToCart(product);
    }
    addToast(`${quantity} adet ${product.name} sepete eklendi!`, 'success');
  };

  return (
    <div className="py-8">
      {/* Geri Dön Butonu */}
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-gray-500 hover:text-black mb-8 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Geri Dön
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        
        {/* SOL Taraf: Görsel */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden border border-gray-100">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          {/* Küçük Resimler (Thumbnail - Demo amaçlı aynı resmi koyuyoruz) */}
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <button key={item} className="aspect-square rounded-lg overflow-hidden border border-gray-200 hover:border-black transition-colors cursor-pointer">
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* SAĞ Taraf: Bilgiler */}
        <div>
          <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold mb-4">
            {product.category}
          </span>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="w-5 h-5 fill-current" />
              <span className="font-bold text-gray-900 ml-1">{product.rating}</span>
            </div>
            <span className="text-gray-400">|</span>
            <span className="text-gray-500">{product.reviews} Değerlendirme</span>
          </div>

          <div className="text-3xl font-bold text-blue-600 mb-8">
            {formatCurrency(product.price)}
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            {product.description || "Bu ürün için detaylı açıklama hazırlanmaktadır. Yüksek kaliteli malzemelerden üretilmiş olup, uzun ömürlü kullanım sunar."}
          </p>

          {/* Aksiyon Alanı */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 border-b border-gray-100 pb-8">
            {/* Miktar Seçici */}
            <div className="flex items-center bg-gray-100 rounded-lg p-1 w-fit">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-md shadow-sm hover:bg-gray-50 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-bold text-lg">{quantity}</span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-md shadow-sm hover:bg-gray-50 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Sepete Ekle Butonu */}
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-black text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition-all active:scale-[0.98] cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" />
              Sepete Ekle
            </button>
          </div>

          {/* Ek Bilgiler */}
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-gray-400" />
              <span>2 gün içinde kargo</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-gray-400" />
              <span>Orijinal ürün garantisi</span>
            </div>
          </div>
        </div>
      </div>

      {/* Alt Bölüm: Tablar (Açıklama / Yorumlar) */}
      <div className="border-t border-gray-200 pt-10">
        <div className="flex gap-8 border-b border-gray-200 mb-8">
          <button 
            onClick={() => setActiveTab('desc')}
            className={`pb-4 text-lg font-medium transition-colors cursor-pointer relative ${activeTab === 'desc' ? 'text-black' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Ürün Açıklaması
            {activeTab === 'desc' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-black"></span>}
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`pb-4 text-lg font-medium transition-colors cursor-pointer relative ${activeTab === 'reviews' ? 'text-black' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Değerlendirmeler ({product.reviews})
             {activeTab === 'reviews' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-black"></span>}
          </button>
        </div>

        <div className="text-gray-600 leading-relaxed">
          {activeTab === 'desc' ? (
             <div>
                <p className="mb-4">Bu ürün, modern yaşamın ihtiyaçları düşünülerek tasarlandı. Dayanıklılık ve estetiği bir araya getiren özel materyaller kullanılarak üretilmiştir.</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Birinci sınıf malzeme kalitesi</li>
                    <li>Ergonomik tasarım</li>
                    <li>Uzun ömürlü kullanım</li>
                    <li>Çevre dostu üretim süreçleri</li>
                </ul>
             </div>
          ) : (
            <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-bold text-gray-900">Ahmet Y.</span>
                    </div>
                    <p>Ürün beklediğimden çok daha kaliteli geldi. Kargo da çok hızlıydı. Teşekkürler!</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-bold text-gray-900">Ayşe K.</span>
                    </div>
                    <p>Fiyat performans ürünü. Kesinlikle tavsiye ederim.</p>
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;