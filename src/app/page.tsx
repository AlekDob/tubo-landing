import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AppPreview } from "@/components/AppPreview";
import { Statement } from "@/components/Statement";
import { Stories } from "@/components/Stories";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Download } from "@/components/Download";
import { Support } from "@/components/Support";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AppPreview />
        <Statement />
        <Stories />
        <FeatureGrid />
        <Download />
        <Support />
      </main>
      <Footer />
    </>
  );
}
