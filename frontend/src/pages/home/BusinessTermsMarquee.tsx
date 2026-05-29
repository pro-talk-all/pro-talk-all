import { BUSINESS_TERMS } from './homePageData';

function BusinessTermSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="animate-marquee whitespace-nowrap" aria-hidden={hidden}>
      {BUSINESS_TERMS.map((term) => (
        <span key={term} className="font-title font-bold text-lg mx-8 opacity-90">
          {term}
        </span>
      ))}
    </div>
  );
}

export function BusinessTermsMarquee() {
  return (
    <section
      className="py-8 text-white overflow-hidden"
      style={{ backgroundColor: '#0D3F9C' }}
    >
      <p
        className="font-body text-center text-sm font-medium mb-6 uppercase tracking-widest"
        style={{ color: '#C9D6FE' }}
      >
        사회초년생들이 가장 어려워하는 비즈니스 용어
      </p>
      <div className="relative w-full overflow-hidden">
        <div className="marquee-container">
          <BusinessTermSet />
          <BusinessTermSet hidden />
        </div>
      </div>
    </section>
  );
}
