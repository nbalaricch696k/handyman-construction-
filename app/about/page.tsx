import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="page-section page-shell">
      <div className="container section-stack narrow">
        <div className="section-head narrow">
          <span className="section-label">ABOUT US</span>
          <h1 className="section-title">BUILDING. REPAIRING. IMPROVING.</h1>
        </div>

        <div className="about-layout">
          <div>
            <p className="lede">
              Handyman Professionals and Construction LLC provides professional handyman, repair, installation, remodeling and construction services for homes and businesses throughout Columbus and Central Ohio.
            </p>
            <p className="lede">
              From small projects that have been sitting on the to-do list to larger improvements that require planning and coordination, our goal is to make getting the work done straightforward.
            </p>
            <Link href="/contact" className="details-link">
              MORE ABOUT US →
            </Link>
          </div>
          <div className="image-stack">
            <Image
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80"
              alt="Residential handyman work"
              width={900}
              height={650}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
