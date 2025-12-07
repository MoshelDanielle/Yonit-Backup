import { Button } from "@/components/ui/button";
import { MessageCircle, Mail, Download } from "lucide-react";
import heroIllustration from "@/assets/hero-illustration.jpg";
const HeroSection = ({
  id
}: {
  id?: string;
}) => {
  return <section id={id} className="min-h-[90vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-primary">
              ליווי ניהולי וארגוני לעמותות ולמיזמים חברתיים
              <br />
              <span className="text-3xl md:text-4xl lg:text-5xl font-semibold text-muted-foreground">
                מהחשיבה האסטרטגית ועד ליישום בשטח
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              ליווי וייעוץ למנכ"ליות, מנכ״לים, מנהלות ומנהלים בבניית תהליכי עבודה, תכנון נכון ותשתיות המאפשרות ניהול יציב, יעיל ובהיר. הגישה משלבת מקצועיות, רגישות וניסיון שטח נרחב.
            </p>

            <div className="flex flex-wrap gap-4">
              
              
              
              
              
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img src={heroIllustration} alt="Partnership illustration" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default HeroSection;