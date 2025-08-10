import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar/Navbar";
import NewArrivals from "@/components/NewArrivals/NewArrivals";
import TopSelling from "@/components/TopSelling/TopSelling";
import ContactForm from "@/components/ContactForm/ContactForm";
import Footer from "@/components/Footer/Footer";
import Shop from "@/components/Shop/Shop";
import CustomerReviews from "@/components/CustomerReviews/CustomerReviews";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Shop />
        <NewArrivals />
        <TopSelling />
        <CustomerReviews />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
