const reasons = [
  {
    number: "01",
    title: "LOCAL SERVICE",
    text: "Professional home improvement and repair services for Columbus and surrounding Central Ohio communities.",
  },
  {
    number: "02",
    title: "A WIDE RANGE OF WORK",
    text: "From repairs and installations to remodeling and construction projects.",
  },
  {
    number: "03",
    title: "CLEAR PROJECT SCOPE",
    text: "Start with a clear understanding of what needs to be repaired, installed, updated or improved.",
  },
  {
    number: "04",
    title: "SMALL JOBS TO BIGGER PROJECTS",
    text: "From a single repair to a larger home renovation, request a quote for the work you need.",
  },
];

export default function WhyUsPage() {
  return (
    <div className="page-section alt-section">
      <div className="container section-stack narrow">
        <div className="section-head narrow">
          <span className="section-label">WHY US</span>
          <h1 className="section-title">WHAT YOU CAN COUNT ON</h1>
        </div>

        <div className="why-us-list">
          {reasons.map((reason) => (
            <div key={reason.number} className="why-item">
              <div className="why-number">{reason.number}</div>
              <div>
                <h2>{reason.title}</h2>
                <p>{reason.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
