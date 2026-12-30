import React, { useState } from 'react';

const ObjectionCrusher = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const objections = [
    {
      question: "Warum nicht einfach ein günstiges Mehrfachpack?",
      answer: "Nahtlos gibt es günstiger, aber meist ohne Einlage. Dann sieht man hinten nichts und vorne trotzdem alles."
    },
    {
      question: "Fühlt sich die Einlage wie eine Windel an?",
      answer: "Nein. Sie ist dünn und flach und liegt innen. Wenn du dir ein dickes Polster wünschst, ist sie nichts für dich."
    },
    {
      question: "Welche Größe nehme ich?",
      answer: "Deine normale. Liegst du zwischen zwei Größen, nimm die größere. Die Maße stehen in der Größentabelle bei der Auswahl."
    },
    {
      question: "Schwarz oder Beige?",
      answer: "Beige unter hellen Leggings, Schwarz unter dunklen. Im 3er und 5er mischst du beides."
    },
    {
      question: "Was kostet der Versand?",
      answer: "Einzeln 2,90 €. Ab 3 Stück ist der Versand innerhalb Deutschlands kostenlos."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-surface w-full px-4 border-t border-text/5">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-text">
            Kurz geklärt
          </h2>
        </div>

        <div className="space-y-4">
          {objections.map((obj, index) => (
            <div 
              key={index} 
              className={`border border-text/10 rounded-2xl overflow-hidden bg-white transition-all duration-300 ${openIndex === index ? 'shadow-lg border-accent/20' : 'hover:border-text/30'}`}
            >
              <button 
                onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                aria-expanded={openIndex === index}
                className="w-full text-left px-6 py-5 flex justify-between items-center bg-white"
              >
                <span className="font-heading font-bold text-lg md:text-xl pr-8">{obj.question}</span>
                <span className={`transform transition-transform duration-300 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${openIndex === index ? 'rotate-180 bg-accent text-white' : 'bg-background'}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </span>
              </button>
              
              <div 
                className={`transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
              >
                <div className="px-6 pb-6 text-lg leading-snug text-text/80">
                  {obj.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ObjectionCrusher;
