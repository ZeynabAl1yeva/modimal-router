import { useState } from 'react';
import { SUSTAINABILITY_PAGES } from '../routes/paths';
import { SUSTAINABILITY_SIX } from '../data/products';

function SustainabilityPage({ topic }) {
  const [openIndex, setOpenIndex] = useState(4);
  const page = SUSTAINABILITY_PAGES.find((p) => p.slug === topic);

  return (
    <section>
      <div className="sus-hero"><p>Elegance In Simplicity, Earth’s Harmony</p></div>
      <h2>Sustainability At Modimal</h2>
      <p>
        At Modimal, Sustainability Is At The Heart Of Everything We Do. Our Brand Identity, Characterized By Its
        Simplicity And Elegance, Is A Reflection Of Our Commitment To A More Sustainable Future.
      </p>

      {topic === 'mission' ? (
        <>
          <h3>Our Mission, The Modimal Six:</h3>
          {SUSTAINABILITY_SIX.map(([title, text], i) => (
            <div key={title} className="faq">
              <button onClick={() => setOpenIndex(openIndex === i ? -1 : i)} className={openIndex === i ? 'open' : ''}>
                <span>{title}</span>
                <span>{openIndex === i ? '−' : '+'}</span>
              </button>
              {openIndex === i && <p>{text}</p>}
            </div>
          ))}
        </>
      ) : (
        <h3>{page?.label}</h3>
      )}
    </section>
  );
}

export default SustainabilityPage;
