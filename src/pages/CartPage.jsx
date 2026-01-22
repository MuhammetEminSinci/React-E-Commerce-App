import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  // Sepet Boşsa Gösterilecek Ekran
  if (cartItems.length === 0) {
    return (
      <div className="py-20 text-center flex flex-col items-center justify-center">
        <div className="bg-gray-100 p-6 rounded-full mb-4">
            <ShoppingBag className="w-12 h-12 text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold mb-2 text-gray-900">Sepetiniz Boş</h2>
        <p className="text-gray-500 mb-8">Henüz sepetinize ürün eklemediniz.</p>
        <Link to="/shop" className="bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors">
          Alışverişe Başla
        </Link>
      </div>
    );
  }

  // Sepet Doluysa Gösterilecek Ekran
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8">Alışveriş Sepetim</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sol Taraf: Ürün Listesi */}
        <div className="flex-grow space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-4 p-4 border border-gray-100 rounded-xl bg-white shadow-sm">
              {/* Ürün Resmi */}
              <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>

              {/* Ürün Detayları */}
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900 line-clamp-1">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.category}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-1"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex justify-between items-end">
                  {/* Miktar Kontrolü */}
                  <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm hover:bg-gray-100 disabled:opacity-50"
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm hover:bg-gray-100"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  
                  {/* Fiyat */}
                  <div className="text-right">
                    <p className="font-bold text-lg text-blue-600">
                        {formatCurrency(item.price * item.quantity)}
                    </p>
                    {item.quantity > 1 && (
                        <p className="text-xs text-gray-400">{formatCurrency(item.price)} / adet</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sağ Taraf: Özet Kartı */}
        <div className="lg:w-96 flex-shrink-0">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold mb-4">Sipariş Özeti</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Ara Toplam</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Kargo</span>
                <span className="text-green-600 font-medium">Bedava</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Vergi (%18)</span>
                <span>{formatCurrency(cartTotal * 0.18)}</span>
              </div>
              <div className="h-px bg-gray-200 my-2"></div>
              <div className="flex justify-between text-xl font-bold text-gray-900">
                <span>Toplam</span>
                <span>{formatCurrency(cartTotal * 1.18)}</span>
              </div>
            </div>

            <button className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all active:scale-[0.98]">
              Ödemeye Geç
            </button>
            
            <Link to="/shop" className="block text-center mt-4 text-sm text-gray-500 hover:text-black">
              veya Alışverişe Devam Et
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartPage;