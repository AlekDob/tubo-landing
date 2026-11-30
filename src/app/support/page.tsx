import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Support } from "@/components/Support";
import { Footer } from "@/components/Footer";

// Standalone page: the "Support Tubo" button in the app opens this URL.
export const metadata: Metadata = {
  title: "Support Tubo — Buy it a coffee",
  description: "Tubo is a free YouTube app for Mac and Linux. If you like it, buy it a coffee.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16"><Support /></main>
      <Footer />
    </>
  );
}
