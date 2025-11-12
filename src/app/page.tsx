import { HeroWithMockup } from "@/components/organisms/HeroWithMockup";
import { FeatureSplit } from "@/components/organisms/FeatureSplit";
import { Brain, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <div>
      <HeroWithMockup />

      {/* Key Features */}
      <FeatureSplit
        iconName="Brain"
        title="AI-Powered Intelligence"
        description="Leverage cutting-edge artificial intelligence to transform your business processes and decision-making capabilities."
        reverse={false}
        index={0}
      />

      <FeatureSplit
        iconName="Users"
        title="Global Talent Network"
        description="Access a worldwide pool of skilled developers and experts ready to bring your vision to life."
        reverse={true}
        index={1}
      />

      <FeatureSplit
        iconName="Zap"
        title="Lightning Fast Delivery"
        description="Our agile methodology ensures rapid development cycles without compromising on quality or security."
        reverse={false}
        index={2}
      />

      <FeatureSplit
        iconName="Globe"
        title="Scalable Solutions"
        description="Build applications that grow with your business, from startup to enterprise scale."
        reverse={true}
        index={3}
      />

      {/* Why Next Evolvion Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Next Evolvion?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine innovation, global expertise, and scalable technology
              to deliver exceptional results.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Innovation</h3>
              <p className="text-muted-foreground">
                Cutting-edge technologies and creative solutions that set you
                apart.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Global Talent</h3>
              <p className="text-muted-foreground">
                Access to top-tier developers from around the world.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Scalable Solutions</h3>
              <p className="text-muted-foreground">
                Technology that grows with your business needs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
