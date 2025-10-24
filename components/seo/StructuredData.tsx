import Script from "next/script";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Divinoft Developers",
  url: "https://agentic-2c23cda1.vercel.app",
  logo: "https://agentic-2c23cda1.vercel.app/logo.svg",
  description:
    "Divinoft Developers is a Salem based full-stack web development company delivering Python, Django, and MERN solutions, SEO, hosting, redesign, and digital transformation services across India.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Omalur Main Road",
    addressLocality: "Salem",
    addressRegion: "Tamil Nadu",
    postalCode: "636007",
    addressCountry: "IN"
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: "+91-98765-43210",
    areaServed: "IN"
  },
  sameAs: [
    "https://www.linkedin.com/company/divinoft-developers",
    "https://www.instagram.com/divinoftdevelopers"
  ],
  founder: {
    "@type": "Person",
    name: "Divinoft Founders"
  },
  foundingDate: "2021"
};

export default function StructuredData() {
  return (
    <Script id="structured-data" type="application/ld+json" strategy="afterInteractive">
      {JSON.stringify(organizationSchema)}
    </Script>
  );
}
