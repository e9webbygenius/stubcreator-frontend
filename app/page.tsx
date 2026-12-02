
import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import PricingSection from "@/components/home/PricingSection";
import HowItWorks from "@/components/home/HowItWorks";
import TemplatesSection from "@/components/home/TemplatesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CustomerReviews from "@/components/home/CustomerReviews";
import AppSection from "@/components/home/AppSection";
import FAQSection from "@/components/home/FAQSection";
import LatestBlogs from "@/components/home/LatestBlogs";

export const metadata: Metadata = {
  title: "Pay Stub Generator – Create Pay Stubs Online",
  description:
    "Create professional pay stubs online with StubCreator. Choose from multiple templates and generate your pay stub in minutes.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main>
		<HeroSection />
		<PricingSection />
		<HowItWorks />
		<TemplatesSection />
		<WhyChooseUs />
		<CustomerReviews />
		<AppSection />
		<FAQSection />
		<LatestBlogs />
    </main>
  );
}
