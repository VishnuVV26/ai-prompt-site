import { useState } from "react";
import { ShoppingCartIcon, UserIcon, Bars3Icon, XMarkIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {cart}=useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-indigo-600">
            OffZone
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 text-gray-700 font-medium">
            <Link to="/shop" className="hover:text-indigo-600 transition">Shop</Link>
            <Link to="/categories" className="hover:text-indigo-600 transition">Categories</Link>
            <Link to="/about" className="hover:text-indigo-600 transition">About</Link>
            <Link to="/contact" className="hover:text-indigo-600 transition">Contact Us</Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center bg-gray-100 px-3 py-1.5 rounded-lg w-64">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent outline-none px-2 w-full text-sm"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            
            {/* Cart */}
            <Link to="/cart" className="relative">
              <ShoppingCartIcon className="w-6 h-6 text-gray-700 hover:text-indigo-600 transition" />
              <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            </Link>

            {/* User */}
            <Link to="/profile">
              <UserIcon className="w-6 h-6 text-gray-700 hover:text-indigo-600 transition" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <XMarkIcon className="w-6 h-6 text-gray-700" />
              ) : (
                <Bars3Icon className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-4">
          <Link to="/shop" className="block text-gray-700 hover:text-indigo-600">Shop</Link>
          <Link to="/categories" className="block text-gray-700 hover:text-indigo-600">Categories</Link>
          <Link to="/about" className="block text-gray-700 hover:text-indigo-600">About</Link>
          <Link to="/contact" className="block text-gray-700 hover:text-indigo-600">Contact Us</Link>

          {/* Mobile Search */}
          <div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent outline-none px-2 w-full text-sm"
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;