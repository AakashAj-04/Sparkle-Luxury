import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ProductCarousel from './components/ProductCarousel';
import ProductDetail from './components/ProductDetail';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import ReviewSection from './components/ReviewSection';
import ExploreCollection from './components/ExploreCollection';
import AdminPanel from './components/AdminPanel';
import { ThemeProvider } from './context/ThemeContext';

// Assets
import eveningGown from './assets/dresses/evening_gown.png';
import cocktailDress from './assets/dresses/cocktail_dress.png';
import businessDress from './assets/dresses/business_dress.png';
import boysTuxedo from './assets/dresses/boys_luxury_tuxedo_1774186774142.png';
import boysBlazer from './assets/dresses/boys_velvet_blazer_maroon_1774186791955.png';
import boysSuit from './assets/dresses/boys_formal_suit_navy_1774186811963.png';

import './App.css';

import type { Product } from './types';

const STATIC_PRODUCTS: Product[] = [
  { id: 1, name: "Royal Emerald Evening Gown", price: "$1,250", image: eveningGown, category: "Gowns", gender: "Women" },
  { id: 2, name: "One-Shoulder Crimson Midi", price: "$450", image: cocktailDress, category: "Cocktail", gender: "Women" },
  { id: 3, name: "Midnight Navy Blazer Dress", price: "$680", image: businessDress, category: "Business", gender: "Women" },
  { id: 4, name: "Golden Bloom Gown", price: "$1,550", image: eveningGown, category: "Gowns", gender: "Women" },
  { id: 5, name: "Starlight Cocktail Mini", price: "$320", image: cocktailDress, category: "Cocktail", gender: "Women" },
  { id: 6, name: "Classic Pearl Satin Slip", price: "$280", image: eveningGown, category: "Slip", gender: "Women" },
  { id: 7, name: "Young Gentleman's Tuxedo", price: "$420", image: boysTuxedo, category: "Formal", gender: "Boys" },
  { id: 8, name: "Velvet Heritage Blazer", price: "$280", image: boysBlazer, category: "Blazers", gender: "Boys" },
  { id: 9, name: "Midnight Academy Suit", price: "$350", image: boysSuit, category: "Suits", gender: "Boys" },
];

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'collection' | 'admin'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Custom Products State with localStorage
  const [customProducts, setCustomProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('custom_products');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('custom_products', JSON.stringify(customProducts));
  }, [customProducts]);

  const allProducts = useMemo(() => [...STATIC_PRODUCTS, ...customProducts], [customProducts]);

  const handleAddProduct = (newProduct: Omit<Product, 'id'>) => {
    const productWithId = {
      ...newProduct,
      id: Date.now()
    };
    setCustomProducts(prev => [productWithId, ...prev]);
  };

  const handleDeleteProduct = (id: number) => {
    setCustomProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <ThemeProvider>
      <div className="app">
        <Header onNavigate={setCurrentView} currentView={currentView} />
        
        <main>
          {currentView === 'home' ? (
            <>
              <Hero bgImage={eveningGown} />
              <CategorySection imageOne={cocktailDress} imageTwo={businessDress} />
              <ProductCarousel products={allProducts} onProductClick={setSelectedProduct} />
              <ProductDetail 
                watchImg={eveningGown} 
                onDetailClick={() => setSelectedProduct(STATIC_PRODUCTS[0])} 
              />
              <ReviewSection />
              <ContactSection />
            </>
          ) : currentView === 'collection' ? (
            <div style={{ paddingTop: '120px' }}>
              <section className="container">
                <div className="section-header center">
                  <h1 className="section-title">Explore All Dresses</h1>
                  <div className="title-underline"></div>
                </div>
                
                <ExploreCollection 
                  products={allProducts} 
                  onProductClick={(p) => setSelectedProduct(p)} 
                />
              </section>
            </div>
          ) : (
            <AdminPanel 
              products={customProducts}
              onAddProduct={handleAddProduct}
              onDeleteProduct={handleDeleteProduct}
            />
          )}
        </main>
        
        <Footer />

        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      </div>

      <style>{`
        .app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        main {
          flex: 1;
        }

        /* Scrollbar Styling */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: var(--bg-primary);
        }

        ::-webkit-scrollbar-thumb {
          background: var(--brand-accent);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: var(--brand-primary);
        }
      `}</style>
    </ThemeProvider>
  );
}

export default App;
