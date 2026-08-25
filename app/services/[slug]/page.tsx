import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { business, services } from "@/app/config";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="page-section page-shell">
      <div className="container section-stack narrow">
        <div className="section-head narrow">
          <span className="section-label">SERVICE</span>
          <h1 className="section-title">{service.title}</h1>
        </div>

        <div className="image-stack">
          <Image src={service.image} alt={service.title} width={1200} height={700} />
        </div>

        <p className="lede">{service.body}</p>

        <div className="cta-row">
          <Link href="/contact" className="primary-button">
            REQUEST A QUOTE
          </Link>
          <a href={business.telLink} className="secondary-button" style={{ borderColor: "#c8d4dd", color: "#0c1927" }}>
            CALL {business.displayPhone}
          </a>
        </div>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} | ${business.name}`,
    description: service.description,
  };
}
