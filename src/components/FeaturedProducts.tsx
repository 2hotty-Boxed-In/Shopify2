import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: 1,
    name: "Patriotic Shadow Box",
    price: "$50.00",
    image: "https://boxed-in.net/cdn/shop/files/patriotic-shadow-box-1276950.jpg?v=1764541805&width=800",
    description: "Red, white, and blue themed decorative box",
  },
  {
    id: 2,
    name: "Looking At Color",
    price: "$75.00",
    image: "https://boxed-in.net/cdn/shop/files/looking-at-color-2624860.jpg?v=1766477879&width=800",
    description: "Vibrant eye artwork on canvas",
  },
  {
    id: 3,
    name: "Don't Be An Ass",
    price: "$19.99",
    image: "https://boxed-in.net/cdn/shop/files/dont-be-an-ass-3401194.jpg?v=1764541805&width=800",
    description: "Playful donkey wall art piece",
  },
];

const FeaturedProducts = () => {
  return (
    <section id="products" className="py-24 bg-background relative">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-warm opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-secondary font-medium tracking-widest uppercase text-sm">
            Our Collection
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            Featured Creations
          </h2>
          <p className="text-muted-foreground text-lg">
            Each piece is handcrafted with love, transforming discarded boxes into unique works of art. 
            Discover treasures that add character to any space.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500 border border-border hover-lift animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Quick view button */}
                <a
                  href="https://boxed-in.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
                >
                  <Button variant="hero" className="w-full">
                    View in Shop
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-secondary transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-muted-foreground text-sm mt-2 mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-display font-bold text-secondary">
                    {product.price}
                  </span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                    One of a Kind
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <a href="https://boxed-in.net" target="_blank" rel="noopener noreferrer">
            <Button variant="craft" size="lg">
              View Full Collection
              <ArrowRight className="w-5 h-5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
