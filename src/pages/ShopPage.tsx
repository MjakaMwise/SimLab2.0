import { useState } from 'react';
import { ShoppingCart, Search, Filter } from 'lucide-react';

const categories = ['All', 'Games & Learning Tools', 'Lab Equipment & Apparel', 'Experiment Kits', 'Digital Downloads', 'Stickers & Accessories'];

const products = [
  { id: 1, name: 'Chemistry Card Game', price: 1500, category: 'Games & Learning Tools', image: 'https://images.pexels.com/photos/8472800/pexels-photo-8472800.jpeg', stock: 25 },
  { id: 2, name: 'Climate Change Kit', price: 3500, category: 'Experiment Kits', image: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg', stock: 15 },
  { id: 3, name: 'Lab Safety Goggles', price: 800, category: 'Lab Equipment & Apparel', image: 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg', stock: 50 },
  { id: 4, name: 'Microscope Starter Set', price: 12000, category: 'Lab Equipment & Apparel', image: 'https://images.pexels.com/photos/256424/pexels-photo-256424.jpeg', stock: 8 },
  { id: 5, name: 'Physics Experiment Kit', price: 4500, category: 'Experiment Kits', image: 'https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg', stock: 20 },
  { id: 6, name: 'SimLab Lab Coat', price: 2000, category: 'Lab Equipment & Apparel', image: 'https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg', stock: 30 },
  { id: 7, name: 'Biology Slide Set', price: 1800, category: 'Lab Equipment & Apparel', image: 'https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg', stock: 40 },
  { id: 8, name: 'STEM Sticker Pack', price: 300, category: 'Stickers & Accessories', image: 'https://images.pexels.com/photos/6256069/pexels-photo-6256069.jpeg', stock: 100 },
  { id: 9, name: 'Virtual Lab 1-Year Access', price: 3000, category: 'Digital Downloads', image: 'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg', stock: 999 },
  { id: 10, name: 'Periodic Table Poster', price: 500, category: 'Stickers & Accessories', image: 'https://images.pexels.com/photos/8326621/pexels-photo-8326621.jpeg', stock: 60 },
  { id: 11, name: 'Electricity & Magnetism Kit', price: 5000, category: 'Experiment Kits', image: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg', stock: 12 },
  { id: 12, name: 'Science Notebook Bundle', price: 1200, category: 'Stickers & Accessories', image: 'https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg', stock: 45 }
];

export function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState<'all' | 'low' | 'mid' | 'high'>('all');

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());

    let matchesPrice = true;
    if (priceFilter === 'low') matchesPrice = product.price < 1000;
    if (priceFilter === 'mid') matchesPrice = product.price >= 1000 && product.price < 5000;
    if (priceFilter === 'high') matchesPrice = product.price >= 5000;

    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">STEM Shop</h1>
          <p className="text-xl text-cyan-100">Quality equipment, kits, and educational materials</p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-cyan-500/30 rounded-lg text-white placeholder-cyan-100/50 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-100 font-semibold">Filters:</span>
            </div>

            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as any)}
              className="px-4 py-2 bg-slate-800 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="all">All Prices</option>
              <option value="low">Under KSh 1,000</option>
              <option value="mid">KSh 1,000 - 5,000</option>
              <option value="high">Over KSh 5,000</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                    : 'bg-slate-800 text-cyan-100 border border-cyan-500/30 hover:border-cyan-500'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 text-cyan-100">
          Showing {filteredProducts.length} of {products.length} products
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group relative p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-cyan-500/20 hover:border-cyan-500 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-48 mb-4 rounded-xl overflow-hidden bg-slate-800">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {product.stock < 10 && (
                  <div className="absolute top-2 right-2 px-3 py-1 bg-red-500/90 text-white text-xs font-semibold rounded-full">
                    Only {product.stock} left!
                  </div>
                )}
              </div>

              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors line-clamp-2">
                {product.name}
              </h3>

              <div className="text-sm text-cyan-100/60 mb-3">{product.category}</div>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-cyan-400">
                  KSh {product.price.toLocaleString()}
                </span>
                <button className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
                  <ShoppingCart className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-cyan-100">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
