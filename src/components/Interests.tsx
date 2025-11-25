import { Card } from "@/components/ui/card";
import { Gamepad2, Trophy } from "lucide-react";

const Interests = () => {
  return (
    <section id="interests" className="py-24 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Beyond <span className="text-gradient">Work</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Passions that fuel creativity and balance
          </p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <Card className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Gamepad2 className="w-7 h-7 text-primary" />
              </div>
              
              <h3 className="text-2xl font-display font-bold mb-4">Gaming Enthusiast</h3>
              
              <p className="text-muted-foreground leading-relaxed mb-4">
                From strategy games to immersive RPGs, gaming is my creative outlet. 
                It teaches patience, problem-solving, and the importance of continuous learning - 
                skills I bring to my professional life.
              </p>
              
              <p className="text-sm text-muted-foreground italic">
                Favorite genres: Strategy, Sports Simulation, Adventure
              </p>
            </div>
          </Card>

          <Card className="p-8 bg-card border-border hover:border-secondary/50 transition-all duration-300 group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Trophy className="w-7 h-7 text-secondary" />
              </div>
              
              <h3 className="text-2xl font-display font-bold mb-4">Football Passion</h3>
              
              <p className="text-muted-foreground leading-relaxed mb-4">
                Whether playing on the field or competing in FIFA, football is in my blood. 
                The teamwork, strategy, and competitive spirit drive me to push boundaries 
                and achieve excellence.
              </p>
              
              <p className="text-sm text-muted-foreground italic">
                Playing positions: Midfielder | Gaming: FIFA Ultimate Team
              </p>
            </div>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            These passions remind me that <span className="text-primary font-semibold">balance is key</span>. 
            They keep me grounded, creative, and always ready to tackle new challenges with fresh energy.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Interests;
