import { Button } from "@/components/ui/button";
import yonitWatercolorLogo from "@/assets/yonit-watercolor-logo.png";
const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
    }
  };
  return <header className="bg-background border-b border-border/30 sticky top-0 z-50 backdrop-blur-sm bg-background/95">
      <div className="container mx-auto px-8 py-8">
        <div className="flex items-center justify-between">
          {/* Logo and Text - Right Side */}
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0">
              <img src={yonitWatercolorLogo} alt="Yonit Levavon Logo" className="h-[60px] md:h-[90px] w-auto object-contain" />
            </div>
            <div className="text-right">
              <h1 className="text-2xl md:text-3xl font-light text-foreground mb-1">
                יונית לבנון
              </h1>
              <p className="text-sm md:text-base font-light text-muted-foreground">
                ניהול ופיתוח | הקמה וייעוץ | יזמות חברתית
              </p>
            </div>
          </div>

          {/* Navigation - Left Side */}
          <nav className="hidden md:flex items-center gap-8">
            
            <button onClick={() => scrollToSection("about")} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              אודות
            </button>
            <button onClick={() => scrollToSection("services")} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              שירותים
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              יצירת קשר
            </button>
            
          </nav>
        </div>
      </div>
    </header>;
};
export default Header;