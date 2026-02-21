import type { Metadata } from "next";
import { GTProvider } from "gt-next";
import { getGT } from "gt-next/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "../globals.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const gt = await getGT();
  const title = gt("Copperline Brewing Co. | General Translation");
  const description = gt("A craft brewery taproom featuring handcrafted beers, brewery tours, and community events.");
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale,
      type: "website",
      siteName: "General Translation",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    alternates: {
      canonical: "https://craft-brewery.generaltranslation.dev",
      languages: {
        en: "/en",
        es: "/es",
        fr: "/fr",
        ja: "/ja",
        zh: "/zh",
      },
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <html lang={locale}>
      <body className="bg-stone-950 text-stone-300 min-h-screen flex flex-col antialiased">
        <GTProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </GTProvider>
      </body>
    </html>
  );
}
