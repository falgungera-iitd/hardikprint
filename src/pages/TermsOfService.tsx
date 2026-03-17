const TermsOfService = () => (
  <div>
    <section className="bg-ink py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <h1 className="text-white">Terms of Service</h1>
      </div>
    </section>
    <section className="py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <p className="text-sm text-ink/40 mb-8">Last updated: March 2026</p>
        {[
          { title: "1. Acceptance of Terms", body: "By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement." },
          { title: "2. Services", body: "Hardikprint provides B2B printing services. All service requests are subject to review and confirmation by our team." },
          { title: "3. Orders & Payments", body: "All orders are subject to availability and acceptance. Pricing is provided upon request and is subject to change without notice." },
          { title: "4. Intellectual Property", body: "All content on this website, including text, images, and logos, is the property of Hardikprint and protected by applicable intellectual property laws." },
          { title: "5. Limitation of Liability", body: "Hardikprint shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services." },
          { title: "6. Contact", body: "For questions about these terms, contact us at hardikprint@gmail.com." },
        ].map(s => (
          <div key={s.title} className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-1 h-5 bg-brand shrink-0" />
              <h3 className="font-bold text-base text-ink">{s.title}</h3>
            </div>
            <p className="text-sm text-ink/60 leading-relaxed pl-4">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);
export default TermsOfService;
