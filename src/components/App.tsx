import React, { useState } from 'react';
import { CartProvider } from '../context/CartContext';
import Navbar from './Navbar';
import Cart from './Cart';
import ProductCatalog from './ProductCatalog';

const App: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <Navbar onCartToggle={toggleCart} />
        
        {/* Main Content */}
        <main>
          {/* Hero Section */}
          <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                HydroStore
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
                Tu tienda especializada en componentes hidráulicos y neumáticos de alta calidad
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Ver Catálogo
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                  Contactar Ventas
                </button>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  ¿Por qué elegir HydroStore?
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Ofrecemos la mejor selección de componentes con garantía de calidad y servicio excepcional
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Calidad Garantizada</h3>
                  <p className="text-gray-600">Todos nuestros productos cumplen con los más altos estándares de calidad industrial</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Entrega Rápida</h3>
                  <p className="text-gray-600">Envíos express para que tengas tus componentes cuando los necesites</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 109.75 9.75A9.75 9.75 0 0012 2.25z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Soporte Técnico</h3>
                  <p className="text-gray-600">Nuestro equipo de expertos te ayuda a encontrar la solución perfecta</p>
                </div>
              </div>
            </div>
          </section>

          {/* Product Catalog */}
          <section id="catalog" className="py-16 bg-gray-50">
            <ProductCatalog />
          </section>

          {/* CTA Section */}
          <section className="bg-blue-600 text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold mb-4">
                ¿Necesitas asesoría personalizada?
              </h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto">
                Nuestros especialistas están listos para ayudarte a encontrar los componentes perfectos para tu proyecto
              </p>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Contactar Especialista
              </button>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">HydroStore</h3>
                <p className="text-gray-400">
                  Tu socio confiable en componentes hidráulicos y neumáticos de alta calidad.
                </p>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4">Productos</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Hidráulicos</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Neumáticos</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Accesorios</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4">Soporte</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Centro de Ayuda</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Garantías</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Devoluciones</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4">Contacto</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>📞 +1 (555) 123-4567</li>
                  <li>📧 info@hydrostore.com</li>
                  <li>📍 123 Industrial Ave, Ciudad</li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2024 HydroStore. Todos los derechos reservados.</p>
            </div>
          </div>
        </footer>

        {/* Shopping Cart */}
        <Cart isOpen={isCartOpen} onClose={closeCart} />
      </div>
    </CartProvider>
  );
};

export default App;