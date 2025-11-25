import { Card } from "@/components/ui/card";
import { Paintbrush, Hand, Sparkles } from "lucide-react";
import nailsImage from "@/assets/nails-art.jpg";
import makeupImage from "@/assets/makeup-artistry.jpg";
import massageImage from "@/assets/massage-therapy.jpg";

const Expertise = () => {
  const skills = [
    {
      icon: Paintbrush,
      title: "Nail Artistry",
      description: "Expert in advanced nail techniques, from classic manicures to intricate nail art designs. Teaching the latest trends and timeless methods.",
      gradient: "from-pink-500/10 to-purple-500/10",
      image: nailsImage
    },
    {
      icon: Sparkles,
      title: "Makeup Mastery",
      description: "Professional makeup application and instruction, covering everything from natural looks to dramatic transformations for all occasions.",
      gradient: "from-amber-500/10 to-orange-500/10",
      image: makeupImage
    },
    {
      icon: Hand,
      title: "Therapeutic Massage",
      description: "Certified in various massage techniques focused on relaxation, wellness, and holistic health. Creating transformative experiences.",
      gradient: "from-blue-500/10 to-cyan-500/10",
      image: massageImage
    }
  ];

  return (
    <section id="expertise" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Beauty Therapy <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Specializing in transformative beauty services and education
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Card 
                key={index}
                className="p-0 bg-card border-border hover:border-primary/50 transition-all duration-300 group hover:scale-105 overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={skill.image} 
                    alt={skill.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent"></div>
                </div>

                <div className="p-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${skill.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                    {skill.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Card className="inline-block p-8 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
            <p className="text-lg text-foreground max-w-3xl">
              <span className="font-semibold text-primary">Passionate about education</span> - 
              I believe in empowering the next generation of beauty professionals with the skills, 
              confidence, and creativity they need to excel in this dynamic industry.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
