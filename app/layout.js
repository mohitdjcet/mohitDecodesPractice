import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#07070c" },
  ],
};

const adsenseClient = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "").trim();

export const metadata = {
  metadataBase: new URL("https://practice.mohitdecodes.in"),
  ...(adsenseClient ? { other: { "google-adsense-account": adsenseClient } } : {}),
  title: {
    default: "Mohit Decodes Practice Lab — 10,200+ JS, Python, Java, React & DSA Problems",
    template: "%s | Mohit Decodes Practice Lab",
  },
  description:
    "Practice 10,200+ real JavaScript, Python, Java, React machine coding, DSA, HTML/CSS & output interview problems in your browser with live tests. First 20 free with zero login.",
  keywords: [
    "JavaScript interview coding questions",
    "Python coding interview practice",
    "Java DSA coding practice",
    "React machine coding practice",
    "Frontend interview preparation",
    "Mohit Decodes Practice Lab",
  ],
  authors: [{ name: "Mohit Kumar", url: "https://mohitdecodes.in" }],
  creator: "Mohit Decodes",
  publisher: "Mohit Decodes",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/logo.jpeg",
    apple: "/images/logo.jpeg",
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    title: "Mohit Decodes Practice Lab — 10,200+ Interview Challenges",
    description:
      "Solve 10,200+ JavaScript, Python, Java, DSA, React UI, HTML/CSS & Output challenges in-browser. First 20 completely free with zero login.",
    url: "https://practice.mohitdecodes.in",
    type: "website",
    siteName: "Mohit Decodes Practice Lab",
    images: [
      {
        url: "/images/og-practice-lab.jpg",
        width: 1200,
        height: 630,
        alt: "Mohit Decodes Practice Lab — 10,200+ Coding Challenges, 17-Language IDE, ATS Resume & 108 Projects",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Decodes Practice Lab — 10,200+ Interview Challenges",
    description:
      "Practice JavaScript, Python, Java, DSA, React UI & Frontend Machine Coding in your browser.",
    images: ["/images/og-practice-lab.jpg"],
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://practice.mohitdecodes.in/#website",
      name: "Mohit Decodes Practice Lab",
      url: "https://practice.mohitdecodes.in/",
      description:
        "Browser-based coding interview lab with 10,200+ JavaScript, Python, Java, DSA, React UI, HTML/CSS and Output prediction problems.",
      publisher: {
        "@type": "Organization",
        name: "Mohit Decodes",
        url: "https://mohitdecodes.in",
      },
    },
    {
      "@type": "LearningResource",
      "@id": "https://practice.mohitdecodes.in/#lab",
      name: "10,200+ JavaScript, Python, Java, React & DSA Interview Problems",
      educationalUse: "Practice",
      interactivityType: "active",
      isAccessibleForFree: true,
      learningResourceType: "Interactive Coding Workspace",
      provider: {
        "@type": "Person",
        name: "Mohit Kumar",
        url: "https://mohitdecodes.in",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
        <ThemeProvider>
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
