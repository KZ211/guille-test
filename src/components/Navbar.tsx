import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { categories } from '../data/products';

interface NavbarProps {
  onCartToggle: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onCartToggle }) => {
  const { state } = useCart();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMouseEnter = (category: string) => {
    setActiveDropdown(category);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
    setActiveSubDropdown(null);
  };

  const handleSubMouseEnter = (subcategory: string) => {
    setActiveSubDropdown(subcategory);
  };

  const handleProductClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // Convert Google Drive view link to direct download link
    const fileId = '1xAu6kWLPmq4e3_IDtGV7PHVx2MOtoHPz';
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
    
    // Create a temporary link element and trigger download
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = 'catalogo-productos.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const cartItemCount = state.items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-blue-600">HydroStore</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Inicio
              </a>
              
              {/* Categories Dropdown */}
              {Object.entries(categories).map(([categoryName, subcategories]) => (
                <div
                  key={categoryName}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(categoryName)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button className="text-gray-700 hover:text-blue-600 -my-3 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center">
                    {categoryName}
                    <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* First Level Dropdown */}
                  {activeDropdown === categoryName && (
                    <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
                      <div className="py-1">
                        {Object.entries(subcategories).map(([subcategoryName, products]) => (
                          <div
                            key={subcategoryName}
                            className="relative"
                            onMouseEnter={() => handleSubMouseEnter(subcategoryName)}
                          >
                            <a
                              href="#"
                              className="flex items-center justify-between px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors"
                            >
                              {subcategoryName}
                              <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </a>
                            
                            {/* Second Level Dropdown - Products */}
                            {activeSubDropdown === subcategoryName && (
                              <div className="absolute left-full top-0 ml-1 w-64 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
                                <div className="py-1">
                                  <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide border-b border-gray-100">
                                    {subcategoryName}
                                  </div>
                                  {products.map((product) => (
                                    <a
                                      key={product.id}
                                      href="#"
                                      onClick={handleProductClick}
                                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors cursor-pointer"
                                      title="Haz clic para descargar el catálogo PDF"
                                    >
                                      <div className="font-medium">{product.name}</div>
                                      <div className="text-xs text-gray-500">${product.price.toFixed(2)}</div>
                                    </a>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              <a href="#" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Contacto
              </a>
            </div>
          </div>

          {/* Cart and Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            {/* Cart Button */}
            <button
              onClick={onCartToggle}
              className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors">
              Inicio
            </a>
            
            {Object.entries(categories).map(([categoryName, subcategories]) => (
              <div key={categoryName} className="space-y-1">
                <div className="px-3 py-2 text-base font-medium text-gray-900 border-b border-gray-100">
                  {categoryName}
                </div>
                {Object.entries(subcategories).map(([subcategoryName, products]) => (
                  <div key={subcategoryName} className="ml-4 space-y-1">
                    <div className="px-3 py-1 text-sm font-medium text-gray-700">
                      {subcategoryName}
                    </div>
                    {products.map((product) => (
                      <a
                        key={product.id}
                        href="#"
                        onClick={handleProductClick}
                        className="block ml-4 px-3 py-1 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors cursor-pointer"
                        title="Haz clic para descargar el catálogo PDF"
                      >
                        {product.name}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            ))}
            
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors">
              Contacto
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;