import Script from "next/script";
import SectionHeading from "@/components/ui/SectionHeading";

// RepU reviews widget. The loader watches the DOM for [data-repu-inline]
// elements, so it also renders after client-side navigation back to this page.
const REPU_WIDGET_KEY = "1fd62b3564de96d6";

export default function GoogleReviews() {
  return (
    <section id="reviews" className="py-16 bg-gray-50">
      <div className="max-w-[1100px] mx-auto px-4">
        <SectionHeading
          eyebrow="Reviews"
          title="What Our Customers Say"
          subtitle="Real reviews from our customers on Google."
          align="center"
        />

        <div data-repu-inline={REPU_WIDGET_KEY} className="min-h-[200px]" />
        <Script src="https://business.repu.ai/widget/reviews.js" strategy="afterInteractive" />

        <div className="mt-8 text-center">
          <a
            href="https://www.google.com/search?q=NSS+Auto+Engineers+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-2.5 border-2 border-accent text-accent font-semibold rounded-full hover:bg-accent hover:text-white transition-colors"
          >
            See all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
