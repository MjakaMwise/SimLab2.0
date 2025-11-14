import { ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const featuredProducts = [
  {
    id: 1,
    name: 'Chemistry Card Game',
    price: 1500,
    image: 'https://images.pexels.com/photos/8472800/pexels-photo-8472800.jpeg',
    category: 'Games'
  },
  {
    id: 2,
    name: 'Climate Change Kit',
    price: 3500,
    image: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg',
    category: 'Experiment Kits'
  },
  {
    id: 3,
    name: 'Lab Safety Goggles',
    price: 800,
    image: 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg',
    category: 'Equipment'
  },
  {
    id: 4,
    name: 'Microscope Starter Set',
    price: 12000,
    image: 'https://images.pexels.com/photos/256424/pexels-photo-256424.jpeg',
    category: 'Equipment'
  },
  {
    id: 5,
    name: 'Physics Experiment Kit',
    price: 4500,
    image: 'https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg',
    category: 'Experiment Kits'
  },
  {
    id: 6,
    name: 'SimLab Lab Coat',
    price: 2000,
    image: 'https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg',
    category: 'Apparel'
  },
  {
    id: 7,
    name: 'Biology Slide Set',
    price: 1800,
    image: 'https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg',
    category: 'Equipment'
  },
  {
    id: 8,
    name: 'STEM Sticker Pack',
    price: 300,
    image: 'https://images.pexels.com/photos/6256069/pexels-photo-6256069.jpeg',
    category: 'Accessories'
  }
];

export function ShopPreview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 4;

  const next = () => {
    setCurrentIndex((prev) =>
      prev + itemsPerView >= featuredProducts.length ? 0 : prev + itemsPerView
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, featuredProducts.length - itemsPerView) : Math.max(0, prev - itemsPerView)
    );
  };

  const visibleProducts = featuredProducts.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            STEM Shop
          </h2>
          <p className="text-xl text-cyan-100">
            Quality equipment, kits, and educational materials for your science journey
          </p>
        </div>

        <div className="relative">
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-3 bg-slate-800 rounded-full border border-cyan-500/30 text-cyan-400 hover:bg-slate-700 transition-colors hidden lg:block"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleProducts.map((product) => (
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
                  <div className="absolute top-2 right-2 px-3 py-1 bg-cyan-500/90 text-white text-xs font-semibold rounded-full">
                    {product.category}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {product.name}
                </h3>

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

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-3 bg-slate-800 rounded-full border border-cyan-500/30 text-cyan-400 hover:bg-slate-700 transition-colors hidden lg:block"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="flex gap-2 justify-center mt-8">
          {Array.from({ length: Math.ceil(featuredProducts.length / itemsPerView) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index * itemsPerView)}
              className={`w-2 h-2 rounded-full transition-all ${
                Math.floor(currentIndex / itemsPerView) === index
                  ? 'bg-cyan-400 w-8'
                  : 'bg-cyan-400/30'
              }`}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/shop"
            className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-lg font-semibold rounded-full hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:scale-105 transform transition-all duration-300"
          >
            Shop All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
