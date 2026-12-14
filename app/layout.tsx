import type { Metadata } from "next";
import "./globals.css";
import Analytics from "./analytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.preciouswrks.com"),
  title: "Norwegian & Danish Translator | Medical, Energy, Legal, IT | Precious Afolabi",
  description:
    "Native Norwegian translator for medical devices, energy and offshore, IT and software, legal and maritime content. Norwegian, Danish and English translation, MTPE, LQA and AI language evaluation. 9+ years.",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Precious Afolabi", url: "https://www.preciouswrks.com/#about" }],
  robots: { index: true, follow: true },
  twitter: { card: "summary_large_image", title: "Norwegian Translator & Danish Localization | Precious Afolabi", description: "Professional Norwegian, Danish and English translation and localization. Work directly with Precious Afolabi." },
  icons: {
    icon: [{ url: "/brand-mark.svg", type: "image/svg+xml", sizes: "any" }, { url: "/brand-icon.png", type: "image/png", sizes: "192x192" }, { url: "/brand-favicon.ico", sizes: "16x16 32x32 48x48 64x64" }],
    shortcut: "/brand-favicon.ico",
    apple: "/brand-apple.png",
  },
  openGraph: {
    title: "Norwegian Translator & Danish Localization | Precious Afolabi",
    description:
      "Norwegian, Danish and English translation, localization, MTPE and linguistic QA. Independent specialist, direct collaboration, careful delivery.",
    url: "https://www.preciouswrks.com/",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head><link rel="preload" href="/fonts/NordicSans.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/NordicSerif.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":"https://www.preciouswrks.com/#website",url:"https://www.preciouswrks.com/",name:"PreciousWrks",alternateName:"Precious Afolabi",publisher:{"@id":"https://www.preciouswrks.com/#person"}},{"@type":"Person","@id":"https://www.preciouswrks.com/#person",image:"https://www.preciouswrks.com/images/precious-portrait.webp",name:"Precious Afolabi",url:"https://www.preciouswrks.com/",jobTitle:"Freelance Nordic Localization Specialist",knowsLanguage:["Norwegian","Danish","English"],sameAs:["https://www.linkedin.com/in/precious-afolabi-989084284/","https://www.proz.com/translator/4615033"],description:"Norwegian and Danish translation and localization across technical, medical and digital content.",knowsAbout:["Medical device translation","MDR and IVDR documentation","Energy and offshore translation","HSE documentation","Software localization","Legal and regulatory translation","Maritime and shipping translation","Game localization","Linguistic quality assurance","Machine translation post-editing","AI language evaluation"],hasCredential:[{"@type":"EducationalOccupationalCredential",name:"Professional Certification in Modern Localization & AI QA",recognizedBy:{"@type":"Organization",name:"Alconost Academy"},url:"https://academy.alconost.com/verify/MLAI-2026-GEVRXGGN"},{"@type":"EducationalOccupationalCredential",name:"Linguistic AI Certification Training",recognizedBy:{"@type":"Organization",name:"RWS"}}]},{"@type":"ProfessionalService","@id":"https://www.preciouswrks.com/#service",name:"PreciousWrks",url:"https://www.preciouswrks.com/",email:"freelance@preciouswrks.com",founder:{"@id":"https://www.preciouswrks.com/#person"},serviceType:["Translation","Localization","Revision","MTPE","Linguistic QA","Subtitling","Transcription","AI language evaluation"],availableLanguage:["Norwegian","Danish","English"]}]})}}/>{children}<Analytics /></body>
    </html>
  );
}
