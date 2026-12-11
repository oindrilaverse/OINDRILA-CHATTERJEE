import type { Metadata } from "next";
import ContactHub from "@/components/contact/ContactHub";

export const metadata: Metadata = {
  title: "Contact & Résumé",
  description:
    "Connect with Oindrila Chatterjee via email, phone (+91 9007098009), LinkedIn, GitHub, or download the full résumé PDF.",
};

export default function ContactPage() {
  return <ContactHub />;
}
