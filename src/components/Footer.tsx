import { ExternalLink, Mail, Instagram } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary py-12 border-t border-primary-foreground/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary rounded-sm flex items-center justify-center">
              <span className="font-display text-secondary-foreground font-bold text-lg">B</span>
            </div>
            <div>
              <span className="font-display text-primary-foreground text-xl font-semibold">
                Boxed In
              </span>
              <p className="text-primary-foreground/60 text-xs tracking-wider">
                Artisan Creations
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="https://boxed-in.net"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-colors duration-200"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm font-medium">Shop</span>
            </a>
            <a
              href="mailto:contact@boxed-in.net"
              className="flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-colors duration-200"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">Contact</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-colors duration-200"
            >
              <Instagram className="w-4 h-4" />
              <span className="text-sm font-medium">Instagram</span>
            </a>
          </div>

          {/* Copyright */}
          <div className="text-primary-foreground/50 text-sm text-center lg:text-right">
            <p>© {currentYear} Boxed In. All rights reserved.</p>
            <p className="text-xs mt-1">Handcrafted with ❤️ and recycled materials</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
