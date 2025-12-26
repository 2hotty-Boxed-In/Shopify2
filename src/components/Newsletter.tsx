import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      toast.success("Thanks for subscribing! Check your inbox soon.");
      setEmail("");
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Content */}
          <span className="text-secondary font-medium tracking-widest uppercase text-sm">
            Stay Connected
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            Join the Boxed In Community
          </h2>
          <p className="text-muted-foreground text-lg mb-10">
            Be the first to know about new creations, behind-the-scenes peeks into the workshop, 
            and exclusive offers. No spam, just art.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <div className="flex-1">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-14 px-6 text-base bg-card border-border focus:border-secondary focus:ring-secondary"
                required
              />
            </div>
            <Button 
              type="submit" 
              variant="hero" 
              size="xl"
              disabled={isSubmitted}
              className="sm:w-auto"
            >
              {isSubmitted ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Subscribed!
                </>
              ) : (
                <>
                  Subscribe
                  <Send className="w-5 h-5" />
                </>
              )}
            </Button>
          </form>

          {/* Trust message */}
          <p className="text-muted-foreground text-sm mt-6">
            🎨 Join 100+ art lovers who receive creative updates
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
