import { faqItems } from "@/app/config";

export default function FaqPage() {
  return (
    <div className="page-section page-shell">
      <div className="container section-stack narrow">
        <div className="section-head narrow">
          <span className="section-label">FAQ</span>
          <h1 className="section-title">QUESTIONS, ANSWERED.</h1>
        </div>

        <div className="faq-list">
          {faqItems.map((item, index) => (
            <details key={item.question} open={index === 0} className="faq-item">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
