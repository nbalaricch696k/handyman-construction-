import Image from "next/image";import Link from "next/link";
import { business, faqItems, galleryImages, services } from "@/app/config";

const serviceAreaLabels = [
  "COLUMBUS",
  "DUBLIN",
  "HILLIARD",
  "WESTERVILLE",
  "GAHANNA",
  "GROVE CITY",
  "REYNOLDSBURG",
  "PICKERINGTON",
  "UPPER ARLINGTON",
  "WORTHINGTON",
  "BEXLEY",
  "NEW ALBANY",
  "POWELL",
  "LEWIS CENTER",
  "CANAL WINCHESTER",
  "GROVEPORT",
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <p className="eyebrow">{business.heroLine}</p>
          <h1>
            HANDYMAN
            <span className="brand-accent">PROFESSIONALS</span>
          </h1>
          <p className="brand-sub brand-hero-sub">& CONSTRUCTION LLC</p>
          <p className="hero-copy">
            Professional repairs, installations, home improvements, remodeling and construction services for homes and businesses throughout Columbus and Central Ohio.
          </p>

          <div className="cta-row">
            <Link href="/contact" className="primary-button">
              REQUEST A QUOTE
            </Link>
            <a href={business.telLink} className="secondary-button">
              CALL {business.displayPhone}
            </a>
          </div>
        </div>

        <div className="hero-scroll" aria-label="Scroll to continue">
          <span>SCROLL</span>
          <span className="hero-scroll-line" aria-hidden="true" />
        </div>
      </section>

      <section className="page-section alt-section">
        <div className="container">
          <div className="section-head narrow">
            <span className="section-label">WHAT WE DO</span>
            <h2 className="section-title">HOME REPAIRS AND IMPROVEMENTS</h2>
          </div>

          <p className="lede">
            From everyday repairs and installations to larger home improvement projects, Handyman Professionals and Construction LLC provides practical solutions for homes and businesses across Columbus and Central Ohio.
          </p>

          <div className="service-grid">
            {services.map((service) => (
              <article key={service.slug} className="service-card">
                <Image src={service.image} alt={service.title} className="service-card-image" width={800} height={450} />
                <div className="service-card-body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link href={`/services/${service.slug}`} className="details-link">
                    DETAILS →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-head narrow">
            <span className="section-label">ABOUT US</span>
            <h2 className="section-title">BUILDING. REPAIRING. IMPROVING.</h2>
          </div>

          <div className="about-layout">
            <div>
              <p className="lede">
                Handyman Professionals and Construction LLC provides professional handyman, repair, installation, remodeling and construction services for homes and businesses throughout Columbus and Central Ohio.
              </p>
              <p className="lede">
                From small projects that have been sitting on the to-do list to larger improvements that require planning and coordination, our goal is to make getting the work done straightforward.
              </p>
              <Link href="/about" className="details-link">
                MORE ABOUT US →
              </Link>
            </div>
            <div className="image-stack">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
                alt="Residential handyman work"
                width={1000}
                height={700}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="page-section alt-section">
        <div className="container">
          <div className="section-head narrow">
            <span className="section-label">WHY US</span>
            <h2 className="section-title">WHAT YOU CAN COUNT ON</h2>
          </div>

          <div className="why-us-list">
            <div className="why-item">
              <div className="why-number">01</div>
              <div>
                <h3>LOCAL SERVICE</h3>
                <p>Professional home improvement and repair services for Columbus and surrounding Central Ohio communities.</p>
              </div>
            </div>
            <div className="why-item">
              <div className="why-number">02</div>
              <div>
                <h3>A WIDE RANGE OF WORK</h3>
                <p>From repairs and installations to remodeling and construction projects.</p>
              </div>
            </div>
            <div className="why-item">
              <div className="why-number">03</div>
              <div>
                <h3>CLEAR PROJECT SCOPE</h3>
                <p>Start with a clear understanding of what needs to be repaired, installed, updated or improved.</p>
              </div>
            </div>
            <div className="why-item">
              <div className="why-number">04</div>
              <div>
                <h3>SMALL JOBS TO BIGGER PROJECTS</h3>
                <p>From a single repair to a larger home renovation, request a quote for the work you need.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-head narrow">
            <span className="section-label">WHERE WE WORK</span>
            <h2 className="section-title">ACROSS CENTRAL OHIO</h2>
          </div>

          <p className="lede">Handyman Professionals and Construction LLC serves Columbus and surrounding Central Ohio communities.</p>
          <p className="lede">Not sure if your property is within the service area? Send your address and we’ll confirm.</p>

          <div className="map-card" aria-label="Service area map">
            <div className="map-grid" aria-hidden="true" />
            <div className="map-pin pin-1" aria-hidden="true" />
            <div className="map-pin pin-2" aria-hidden="true" />
            <div className="map-pin pin-3" aria-hidden="true" />
            <div className="map-pin pin-4" aria-hidden="true" />
            <div className="map-pin pin-5" aria-hidden="true" />
            <div className="map-label label-1">COLUMBUS</div>
            <div className="map-label label-2">DUBLIN</div>
            <div className="map-label label-3">HILLIARD</div>
            <div className="map-label label-4">WESTERVILLE</div>
            <div className="map-label label-5">GAHANNA</div>
          </div>

          <div className="city-buttons">
            {serviceAreaLabels.map((city) => (
              <button key={city} type="button" className="city-button">
                {city}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section alt-section">
        <div className="container">
          <div className="section-head narrow">
            <span className="section-label">OUR WORK</span>
            <h2 className="section-title">PROJECTS AND IMPROVEMENTS</h2>
          </div>

          <div className="filter-row" aria-label="Project categories">
            {[
              "ALL",
              "REPAIRS",
              "DRYWALL",
              "PAINTING",
              "ELECTRICAL",
              "PLUMBING",
              "CARPENTRY",
              "FLOORING",
              "TILE",
              "REMODELING",
              "EXTERIOR",
            ].map((filter) => (
              <button key={filter} type="button" className={`filter-button ${filter === "ALL" ? "active" : ""}`}>
                {filter}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {galleryImages.map((photo) => (
              <figure key={photo.title} className="gallery-item">
                <Image src={photo.src} alt={photo.title} width={900} height={700} />
                <figcaption>{photo.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-head narrow">
            <span className="section-label">HOW IT WORKS</span>
            <h2 className="section-title">FROM TO-DO LIST TO DONE.</h2>
          </div>

          <div className="process-grid">
            <div className="process-step">
              <div className="why-number">01</div>
              <div>
                <h3>TELL US WHAT YOU NEED</h3>
                <p>Call or send a quote request with details about your project.</p>
              </div>
            </div>
            <div className="process-step">
              <div className="why-number">02</div>
              <div>
                <h3>DISCUSS THE PROJECT</h3>
                <p>Provide the information or photos needed to understand the work.</p>
              </div>
            </div>
            <div className="process-step">
              <div className="why-number">03</div>
              <div>
                <h3>GET THE PROJECT MOVING</h3>
                <p>Coordinate the next steps and move forward with the work.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section dark-cta-section">
        <div className="container">
          <div className="section-head narrow white-head">
            <span className="section-label">REQUEST A QUOTE</span>
            <h2 className="section-title">WHAT CAN WE HELP WITH?</h2>
          </div>

          <p className="lede" style={{ color: "rgba(255,255,255,0.8)" }}>
            Tell us about the repair, installation, improvement, renovation or construction project you have in mind.
          </p>

          <div className="quote-block">
            <div className="quote-form-wrap">
              <form className="quote-form">
                <div className="field-grid">
                  <label>
                    <span>FULL NAME</span>
                    <input type="text" name="fullName" required />
                  </label>
                  <label>
                    <span>PHONE NUMBER</span>
                    <input type="tel" name="phone" required />
                  </label>
                  <label>
                    <span>EMAIL</span>
                    <input type="email" name="email" />
                  </label>
                  <label>
                    <span>SERVICE</span>
                    <input type="text" name="service" required />
                  </label>
                  <label className="full-width">
                    <span>PROJECT DESCRIPTION</span>
                    <textarea name="description" rows={5} required />
                  </label>
                  <label>
                    <span>PROPERTY TYPE</span>
                    <input type="text" name="propertyType" />
                  </label>
                  <label>
                    <span>PROJECT ADDRESS</span>
                    <input type="text" name="address" />
                  </label>
                  <label>
                    <span>OPTIONAL PHOTO</span>
                    <input type="file" name="photo" />
                  </label>
                  <label>
                    <span>PREFERRED CONTACT METHOD</span>
                    <select name="contactMethod">
                      <option>Phone</option>
                      <option>Email</option>
                      <option>Text</option>
                    </select>
                  </label>
                </div>
                <button type="submit" className="primary-button quote-submit">
                  REQUEST MY QUOTE →
                </button>
              </form>
            </div>
          </div>

          <div className="cta-row compact-row">
            <Link href="/contact" className="primary-button">
              REQUEST A QUOTE
            </Link>
            <a href={business.telLink} className="secondary-button">
              CALL {business.displayPhone}
            </a>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-head narrow">
            <span className="section-label">FAQ</span>
            <h2 className="section-title">QUESTIONS, ANSWERED.</h2>
          </div>

          <div className="faq-list">
            {faqItems.map((item, index) => (
              <details key={item.question} className="faq-item" open={index === 0}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section final-cta-section">
        <div className="container">
          <div className="final-stack">
            <h2>LET’S GET YOUR PROJECT MOVING.</h2>
            <div>
              <p>Have a repair, installation, renovation or construction project in mind?</p>
              <div className="cta-row" style={{ marginTop: "1.4rem" }}>
                <Link href="/contact" className="primary-button">
                  REQUEST A QUOTE
                </Link>
                <a href={business.telLink} className="secondary-button" style={{ borderColor: "#cde3e6", color: "#0c1927" }}>
                  CALL {business.displayPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
