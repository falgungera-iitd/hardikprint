const PrivacyPolicy = () => (
  <div>
    <section className="bg-ink py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <h1 className="text-white">Privacy Policy</h1>
      </div>
    </section>
    <section className="py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <p className="text-sm text-ink/40 mb-8">Last updated: March 2026</p>
        {[
          { title: "1. Information We Collect", body: "We collect personal information you provide when submitting inquiry forms, including your name, mobile number, email address, company name, and project requirements. We also collect usage data through standard web analytics." },
          { title: "2. How We Use Your Information", body: "Your information is used to respond to inquiries, provide quotes, improve our services, and communicate about our printing solutions. We do not sell your personal information to third parties." },
          { title: "3. Data Security", body: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, or destruction." },
          { title: "4. Your Rights", body: "You have the right to access, correct, or delete your personal data. To exercise these rights, contact us at hardikprint@gmail.com." },
          { title: "5. Contact", body: "For privacy-related questions, contact us at hardikprint@gmail.com or call +91 81683 31550." },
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
export default PrivacyPolicy;
