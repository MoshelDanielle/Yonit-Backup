import { useState, useEffect } from "react";

const testimonials = [
  {
    text: `יונית לבנון ליוותה אותנו כבר בשלבי ההקמה של עמותת ארץ חדשה עכשיו והייתה דמות מפתח בבנייה מסודרת ונכונה של הארגון. היא הובילה אותנו בתהליך ההקמה, כולל ביסוס ועד מנהל, פתיחת חשבונות, קבלת אישורים נדרשים והיערכות מלאה לקראת ניהול תקין וסעיף 46. מעבר לכך, יונית תרמה לבניית תהליכים, לגיבוש אסטרטגיית גיוס משאבים, לזיהוי הזדמנויות ולהטמעת סטנדרטים מקצועיים שהיו קריטיים לצמיחת העמותה.

בנוסף, היא הייתה כוח משמעותי בחיבור לגורמים רלוונטיים רבים, וחשבה לעומק על כל היבטי שיתופי הפעולה בין גופים שונים. יונית ידעה לייצר סינרגיות, ולעזור לנו להוביל מהלכים משותפים מתוך הבנה ברורה של איך לייצר אימפקט אמיתי ומדיד.

התרומה שלה הייתה כל כך משמעותית עד שביקשנו ממנה להצטרף לוועד המנהל. יונית מנוסה, מקצועית, מדויקת ומחויבת, ואני ממליץ עליה בחום לכל מי שמקים או מנהל עמותה ורוצה לעשות זאת נכון.`,
    name: "אביב רצמן",
    role: "מנכ\"ל ארץ חדשה עכשיו",
  },
  {
    text: `הפגישות עם יונית היו הזדמנות נדירה עבורי כמנכ\"לית לעצור ולהתבונן. יש לא מעט בדידות בתפקיד המנכ\"ל וזו הייתה הזדמנות לשוחח עם מי שהייתה שם בעצמה והתמודדה עם אותם אתגרים, ולקבל ממנה תמיכה, חיבורים ועצות פרקטיות.`,
    name: "שרה טנקמן",
    role: "מנכ\"לית קרן בריאה",
  },
  {
    text: `העבודה עם יונית הייתה בדיוק מה שנדרשנו בתחילת הדרך. היא ליוותה אותנו בכל ההקמה – מהצד המשפטי והמִנהלי – והובילה את כל התהליכים המורכבים: רישום העמותה, עבודה מול עורכי דין, פתיחת חשבונות בנק, רישום הדירקטוריון ומציאת נותן חסות פיסקלי. לא פחות חשוב, היא הייתה אשת שיחה מנוסה שניתן להישען עליה, עם עצות פרקטיות וקשרים נכונים שמאפשרים למנכ"לית לא להיות לבד בשלב הרגיש של הקמה.`,
    name: "גילה טולוב",
    role: "מנכ\"לית ICAR Collective",
  },
  {
    text: `פגשתי את יונית בצומת מורכבת וחשובה כמנכ"לית של עמותה. בגובה עיניים, מקצועיות, ידע רלוונטי, חשיבה יצירתית והרבה קשב – הליווי של יונית הפך להיות מהותי. יש מי שמחזיק איתי את מפת הדרכים, עוזר לי לצייר אותה, להתמצא בה, ולנווט באופן הכי מדויק עבורי. ממליצה לכל מנהל ובכל שלב!`,
    name: "סמדר ברנד",
    role: "מנכ\"לית עמותת אמהות למען אמהות",
  },
  {
    text: `יונית לבנון נכנסה לייעץ ב'רקמה אנושית' בשלב מורכב, ותוך יומיים בלבד התחילה לייצר תנועה קדימה ותרומה משמעותית במספר פרויקטים. כבר מהרגע הראשון, בזכות הניסיון העשיר שלה בשדה החברתי, היא נכנסה לעומק התמונה: מיפתה צרכים, זיהתה הזדמנויות פעולה מיידיות, וחיברה בין אנשים ומשאבים בצורה חכמה ומדויקת. אני ממליצה עליה בחום לכל ארגון חברתי או יוזמה שנמצאים בתנועה ורוצים מישהי שתדע להיכנס מהר, להבין לעומק, ולעזור לייצר שינוי אמיתי ומדיד — כבר מהיום הראשון.`,
    name: "ירדנה זילברשטיין",
    role: "יו\"ר רקמה אנושית",
  },
];

function shorten(text: string, maxChars: number) {
  if (text.length <= maxChars) return text;
  return text.slice(0, maxChars) + "…";
}

const TestimonialSection = () => {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const current = testimonials[index];

  const handleNext = () => {
    setExpanded(false);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setExpanded(false);
    setIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const displayText = expanded
    ? current.text
    : shorten(current.text, 260);

  useEffect(() => {
    if (isHovered) return; // do not autoplay while hovered

    const timer = setInterval(() => {
      handleNext();
    }, 7000);

    return () => clearInterval(timer);
  }, [index, isHovered]);

  return (
    <section className="py-16 bg-blush/20">
      <div className="max-w-4xl mx-auto text-right px-4">
        <h2 className="text-3xl font-bold text-primary mb-10 text-center">
          מה אומרים על הליווי
        </h2>

        <div className="relative">
          <div 
            className="bg-card rounded-3xl shadow-md px-10 py-12 min-h-[260px] flex flex-col justify-between"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <p className="text-foreground leading-relaxed whitespace-pre-line">
              "{displayText}"
            </p>

            {current.text.length > 260 && (
              <button
                className="mt-4 text-sm text-primary font-semibold self-start hover:text-primary/80 transition-colors"
                onClick={() => setExpanded((prev) => !prev)}
              >
                {expanded ? "קראו פחות" : "קראו עוד"}
              </button>
            )}

            <div className="mt-6 text-right">
              <div className="font-bold text-foreground">
                {current.name}
              </div>
              <div className="text-sm text-muted-foreground">
                {current.role}
              </div>
            </div>
          </div>

          {/* Left / Right arrows */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute -left-10 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground bg-card hover:bg-accent transition-colors"
          >
            ←
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="absolute -right-10 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground bg-card hover:bg-accent transition-colors"
          >
            →
          </button>

          {/* Dots */}
          <div className="flex justify-center mt-6 gap-2" dir="ltr">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={
                  "h-2 rounded-full transition-all " +
                  (i === index ? "w-8 bg-[#6C4A33]" : "w-2 bg-[#CBB8A7]")
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
