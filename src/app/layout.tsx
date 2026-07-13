import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const siteUrl = "https://qaptechai.com";
const siteTitle = "QAPTechAI | Software QA & Test Automation Services";
const siteDescription =
  "QAPTechAI helps startups and enterprises deliver bug-free software through Manual Testing, Automation Testing, API Testing, Performance Testing, and QA Consulting.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | QAPTechAI",
  },
  description: siteDescription,
  keywords: [
    "QA services",
    "software testing company",
    "test automation",
    "manual testing",
    "API testing",
    "performance testing",
    "Selenium testing services",
    "QA consulting",
  ],
  authors: [{ name: "QAPTechAI" }],
  creator: "QAPTechAI",
  applicationName: "QAPTechAI",
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "QAPTechAI",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "QAPTechAI",
  url: siteUrl,
  description: siteDescription,
  areaServed: "Worldwide",
  serviceType: [
    "Manual Testing",
    "Automation Testing",
    "API Testing",
    "Performance Testing",
    "Mobile App Testing",
    "Web Application Testing",
    "Security Testing",
    "QA Consulting",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "contact@qaptechai.com",
    telephone: "+1-415-555-0198",
    contactType: "sales",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col overflow-x-hidden bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
