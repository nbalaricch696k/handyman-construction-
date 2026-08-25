import Image from "next/image";
import Link from "next/link";
import { business, services } from "@/app/config";

export default function ServicesPage() {
  return (
    <div className="page-section page-shell">
      <div className="container section-stack">
        <div className="section-head narrow">
          <span className="section-label">WHAT WE DO</span>
          <h1 className="section-title">HOME REPAIRS AND IMPROVEMENTS</h1>
        </div>

        <p className="lede">
          From everyday repairs and installations to larger home improvement projects, {business.name} provides practical solutions for homes and businesses across Columbus and Central Ohio.
        </p>

        <div className="service-grid">
          {services.map((service) => (
            <article key={service.slug} className="service-card">
              <Image src={service.image} alt={service.title} className="service-card-image" width={800} height={450} />
              <div className="service-card-body">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <Link href={`/services/${service.slug}`} className="details-link">
                  DETAILS →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
