import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { contact } from "@/data/contact";

// Change this only when the policy text changes
const LAST_UPDATED = "December 4, 2026";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | NSS Auto Engineers Ja-Ela" },
  description:
    "How NSS Auto Engineers in Ja-Ela collects, uses and shares information when you visit our website, contact us or order spare parts.",
  alternates: { canonical: "/privacy-policy" },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 pt-4">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }: { items: [label: string, text: string][] }) {
  return (
    <ul className="list-disc pl-6 space-y-2">
      {items.map(([label, text]) => (
        <li key={label}>
          <strong className="text-gray-900">{label}:</strong> {text}
        </li>
      ))}
    </ul>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent font-medium hover:underline">
      {children}
    </a>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="pt-32 pb-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-3 text-gray-900">Privacy Policy</h1>
          <p className="text-sm text-gray-500 mb-8">Last updated: {LAST_UPDATED}</p>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              This policy explains what information NSS Auto Engineers (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, why we
              collect it and who it is shared with. It covers our website, www.nssauto.lk, and our repair and spare parts
              services in Ja-Ela, Sri Lanka.
            </p>

            <Section title="1. Information you give us">
              <List
                items={[
                  ["When you contact us", "your name, phone number or email address, and what you tell us by phone, WhatsApp or email."],
                  ["When you order parts", "your name, phone numbers, delivery address, the parts you want, and any vehicle details or notes you add."],
                  ["When we repair your vehicle", "your contact details, vehicle details and service history."],
                  ["When you apply for a job", "your CV, qualifications and contact details."],
                ]}
              />
            </Section>

            <Section title="2. Information collected on the website">
              <p>We use Google Analytics to learn how people use our website. It collects:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>The pages you visit, including words you search for on our website.</li>
                <li>Your device and browser type, your approximate location, and how you found us.</li>
                <li>
                  Clicks on our call, WhatsApp, email and directions links, parts you add to your cart, and when you choose to
                  send an order on WhatsApp.
                </li>
              </ul>
              <p>
                We do not send the details you type into the order form to Google Analytics. Please do not type personal
                information into the parts search box.
              </p>
            </Section>

            <Section title="3. Cookies and browser storage">
              <p>
                Google Analytics uses cookies, which are small files saved by your browser. The map and reviews on our website
                come from other companies and may also use cookies.
              </p>
              <p>
                Your shopping cart is saved in your own browser so it is still there when you come back. It holds the parts you
                chose, not your name or address. You can empty your cart at any time.
              </p>
              <p>
                You can block or delete cookies in your browser settings. You can also use Google&rsquo;s{" "}
                <ExternalLink href="https://tools.google.com/dlpage/gaoptout">Analytics opt-out add-on</ExternalLink>.
              </p>
            </Section>

            <Section title="4. Orders through WhatsApp">
              <p>
                When you send an order, our website puts your order and delivery details into a WhatsApp link and opens WhatsApp.
                The details are passed to WhatsApp when the link opens, and we receive them after you press send. Our website does
                not save your delivery details.
              </p>
            </Section>

            <Section title="5. How we use your information">
              <ul className="list-disc pl-6 space-y-2">
                <li>To answer your questions and give you quotes.</li>
                <li>To repair your vehicle and keep service records.</li>
                <li>To prepare, deliver and take payment for orders.</li>
                <li>To contact you about your repair, order or job application.</li>
                <li>To improve our website and services, and see which pages are useful.</li>
                <li>To follow the law and keep business records.</li>
              </ul>
            </Section>

            <Section title="6. Who receives information">
              <p>We do not sell your personal information. Information may be shared with or collected by:</p>
              <List
                items={[
                  ["Google", "for Analytics, the map and directions."],
                  ["WhatsApp", "when you message us or send an order."],
                  ["RepU", "which shows our customer reviews on the home page."],
                  ["Website and image services", "which host our website and load its content. They can receive technical details such as your IP address."],
                  ["Delivery services", "which need your name, phone number and address if they deliver your order."],
                  ["Authorities", "when the law requires it, or to protect people, property or legal rights."],
                ]}
              />
              <p>
                Some of these companies may handle information outside Sri Lanka and have their own privacy policies. Read{" "}
                <ExternalLink href="https://policies.google.com/privacy">Google&rsquo;s privacy policy</ExternalLink> and{" "}
                <ExternalLink href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp&rsquo;s privacy policy</ExternalLink>.
              </p>
            </Section>

            <Section title="7. Keeping information safe">
              <p>
                We take reasonable steps to protect your information, but no website or message service is completely safe. We
                keep information for as long as we need it for the reasons above, or as long as the law requires.
              </p>
            </Section>

            <Section title="8. Your choices">
              <p>
                You can ask to see, correct or delete the personal information we hold about you, or ask us to stop contacting
                you. We may need to confirm who you are first, and we may have to keep some records by law.
              </p>
            </Section>

            <Section title="9. Changes to this policy">
              <p>If we change this policy, we will post the new version here and change the date at the top.</p>
            </Section>

            <Section title="10. Contact us">
              <p>For questions or requests about your information, contact us:</p>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 space-y-1">
                <p className="font-bold text-gray-900">NSS Auto Engineers</p>
                <p>{contact.address}, Sri Lanka</p>
                <p>
                  Phone: <a href={contact.phoneTel} className="hover:text-accent">{contact.phoneDisplay}</a>
                </p>
                <p>
                  Email: <a href={`mailto:${contact.email}`} className="hover:text-accent">{contact.email}</a>
                </p>
              </div>
            </Section>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
