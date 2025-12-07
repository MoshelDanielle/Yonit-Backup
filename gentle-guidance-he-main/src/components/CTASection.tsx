import { Button } from "@/components/ui/button";
import { MessageCircle, Mail, Download } from "lucide-react";
const CTASection = ({
  id
}: {
  id?: string;
}) => {
  return <section id={id} className="py-20 px-4 bg-sage/30">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">
          מוזמנים ליצור קשר
        </h2>
        
        <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
          אפשר לכתוב הודעה קצרה או לקבוע שיחה - כל אפשרות שנוחה לכם
        </p>

        <div style={{textAlign: 'center', marginBottom: '20px', lineHeight: '1.8'}}>
          <a href="tel:0523565459" style={{color: '#5C4432', textDecoration: 'none', fontSize: '18px'}}>
            052-3565459
          </a>
          <span style={{color: '#5C4432'}}> :טלפון</span>
          <br />
          <a href="mailto:yonit.levanon@gmail.com" style={{color: '#5C4432', textDecoration: 'none', fontSize: '18px'}}>
            yonit.levanon@gmail.com
          </a>
          <span style={{color: '#5C4432'}}> :אימייל</span>
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 shadow-md">
            <a href="https://wa.me/972523565459" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="ml-2 h-5 w-5" />
              כתבו בווטסאפ
            </a>
          </Button>
          
          <Button asChild size="lg" variant="outline" className="rounded-full px-8 border-2 border-primary/20 hover:bg-background">
            <a href="mailto:yonit.levanon@gmail.com">
              <Mail className="ml-2 h-5 w-5" />
              שלחו מייל
            </a>
          </Button>
          
          
        </div>
      </div>
    </section>;
};
export default CTASection;