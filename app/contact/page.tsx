import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Muqaddas Waheed, Full-Stack MERN Developer in Rawalpindi — open to on-site, hybrid and remote roles, plus freelance and contract projects.",
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <Contact />
    </div>
  );
}
