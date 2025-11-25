import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Linkedin, Instagram } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
          Let's <span className="text-gradient">Connect</span>
        </h2>
        
        <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
          Whether you're interested in beauty therapy services, tech collaboration, 
          or just want to chat about gaming and football - I'd love to hear from you!
        </p>

        <Card className="p-8 md:p-12 bg-gradient-to-br from-card to-muted/30 border-border">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-display font-bold mb-4">Get In Touch</h3>
              <p className="text-muted-foreground mb-8">
                Ready to start a conversation? Reach out through any of these channels.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold glow-effect transition-all duration-300 w-full sm:w-auto"
                onClick={() => window.location.href = 'mailto:kawerifytech@gmail.com'}
              >
                <Mail className="w-5 h-5 mr-2" />
                Email Me
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg font-semibold transition-all duration-300 w-full sm:w-auto"
                onClick={() => window.open('https://linkedin.com', '_blank')}
              >
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </Button>
            </div>

            <div className="pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">Follow my journey</p>
              <Button 
                variant="ghost" 
                size="lg"
                className="text-muted-foreground hover:text-primary transition-colors"
                onClick={() => window.open('https://instagram.com', '_blank')}
              >
                <Instagram className="w-5 h-5 mr-2" />
                @dumisa.mthombeni
              </Button>
            </div>
          </div>
        </Card>

        <div className="mt-12">
          <p className="text-muted-foreground text-sm sm:text-base">
            <span className="text-primary font-semibold">+263 71 626 4988</span> • 
            Based in <span className="text-primary font-semibold">Zimbabwe</span> • 
            Available for collaborations and consultations
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
