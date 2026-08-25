import Image from "next/image";
import { galleryImages, projectFilters } from "@/app/config";

export default function ProjectsPage() {
  return (
    <div className="page-section page-shell">
      <div className="container section-stack">
        <div className="section-head narrow">
          <span className="section-label">OUR WORK</span>
          <h1 className="section-title">PROJECTS AND IMPROVEMENTS</h1>
        </div>

        <div className="filter-row" aria-label="Gallery filters">
          {projectFilters.map((filter) => (
            <button key={filter} type="button" className={`filter-button ${filter === "ALL" ? "active" : ""}`}>
              {filter}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {galleryImages.map((item) => (
            <figure key={item.title} className="gallery-item">
              <Image src={item.src} alt={item.title} width={900} height={700} />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
