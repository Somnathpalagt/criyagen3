import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { Search } from "lucide-react";

const products = [
  { id: 1, name: "Bio-Boost NPK", category: "Crop Nutrition", desc: "Balanced nutrient complex for all crops." },
  { id: 2, name: "Eco-Shield", category: "Crop Protection", desc: "Organic pest repellent safe for bees." },
  { id: 3, name: "Soil Reviver", category: "Soil Health", desc: "Restores microbial activity in depleted soil." },
  { id: 4, name: "Root Master", category: "Bio Solutions", desc: "Stimulates rapid root development." },
  { id: 5, name: "Yield Max", category: "Crop Nutrition", desc: "Flowering and fruiting booster." },
  { id: 6, name: "Fungal Guard", category: "Crop Protection", desc: "Controls fungal infections naturally." },
];

const categories = ["All", "Crop Nutrition", "Crop Protection", "Soil Health", "Bio Solutions"];

import { useState } from "react";

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-50 pt-20">
        <Navigation />

        <div className="bg-primary text-white py-20 text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl font-display font-bold mb-4">Our Products</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Explore our range of scientifically formulated solutions for every crop need.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          {/* Filters */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    activeCategory === cat 
                      ? "bg-primary text-white shadow-lg scale-105" 
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="relative w-full md:w-64">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all group border border-gray-100 hover:border-primary/20">
                <div className="aspect-[4/3] bg-gray-100 rounded-xl mb-6 flex items-center justify-center overflow-hidden">
                   {/* Placeholder Product Image */}
                   <div className="text-gray-400 font-medium">Product Image</div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="text-gray-600 mb-6">{product.desc}</p>
                <button className="w-full py-3 rounded-lg border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors">
                  View Details
                </button>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No products found in this category.</p>
            </div>
          )}
        </div>

        <Footer />
      </div>
    </PageTransition>
  );
}
