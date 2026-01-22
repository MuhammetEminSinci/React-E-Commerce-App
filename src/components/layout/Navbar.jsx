import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const { cartCount } = useCart(); // Context'ten veriyi çek

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo Bölümü */}
        <Link to="/" className="text-2xl font-bold tracking-tighter text-blue-600">
          LuxeShop.
        </Link>

        {/* Desktop Menü */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-gray-600">
          <NavLink to="/" className={({isActive}) => isActive ? "text-blue-600" : "hover:text-black transition-colors"}>
            Anasayfa
          </NavLink>
          <NavLink to="/shop" className={({isActive}) => isActive ? "text-blue-600" : "hover:text-black transition-colors"}>
            Mağaza
          </NavLink>
          <NavLink to="/categories" className="hover:text-black transition-colors">
            Kategoriler
          </NavLink>
        </div>

        {/* İkonlar Bölümü (Sağ Taraf) */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
            <Search className="w-5 h-5 text-gray-600" />
          </button>
          
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
            <User className="w-5 h-5 text-gray-600" />
          </button>

          <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
              <ShoppingCart className="w-5 h-5 text-gray-600" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 bg-red-600 rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
          </Link>          

          {/* Mobil Menü Butonu (Sadece mobilde görünür) */}
          <button className="md:hidden p-2 hover:bg-gray-100 rounded-full">
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;