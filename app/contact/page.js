import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export const metadata = {
  description: "Hai să discutăm despre proiectul tău.",
};

export default function ContactPage() {
  return (
    <>
      <ContactForm />
      <Footer />
    </>
  );
}
