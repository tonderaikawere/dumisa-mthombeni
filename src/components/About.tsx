import { Card } from "@/components/ui/card";
import { Briefcase, Sparkles } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A unique blend of tech leadership and creative artistry
          </p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <Card className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 group">
            <div className="mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Tech Leadership</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              As the <span className="text-primary font-semibold">Head of Affiliate at Kawerify Tech</span>, 
              I drive innovative partnerships and strategic growth. My approach combines data-driven insights 
              with creative thinking to build meaningful connections in the digital space.
            </p>
          </Card>

          <Card className="p-8 bg-card border-border hover:border-secondary/50 transition-all duration-300 group">
            <div className="mb-6">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Beauty Expertise</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              As a certified <span className="text-secondary font-semibold">Beauty Therapy Instructor</span>, 
              I specialize in teaching the art of nails, makeup, and therapeutic massage. My passion lies in 
              empowering others to master their craft and build confidence through beauty.
            </p>
          </Card>
        </div>

        <Card className="mt-8 p-8 bg-gradient-to-br from-card to-muted/50 border-border">
          <p className="text-center text-lg text-muted-foreground leading-relaxed">
            Beyond work, I'm an avid gamer and football enthusiast - whether on the pitch or in virtual stadiums. 
            I believe that <span className="text-primary font-semibold">passion fuels excellence</span>, and I bring 
            that same energy to everything I do, from teaching beauty techniques to leading tech initiatives.
          </p>
        </Card>
      </div>
    </section>
  );
};

export default About;
