const CookiePolicy = () => (
  <div>
    <section className="bg-ink py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <h1 className="text-white">Cookie Policy</h1>
      </div>
    </section>
    <section className="py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <p className="text-sm text-ink/40 mb-8">Last updated: March 2026</p>
        {[
          { title: "1. What Are Cookies", body: "Cookies are small text files stored on your device when you visit our website. They help us provide a better browsing experience." },
          { title: "2. How We Use Cookies", body: "We use cookies to analyze website traffic, remember your preferences, and improve our services. We do not use cookies to collect personal information." },
          { title: "3. Types of Cookies", body: "We use essential cookies (required for the website to function) and analytics cookies (to understand how visitors use our site)." },
          { title: "4. Managing Cookies", body: "You can control and/or delete cookies through your browser settings. Note that disabling cookies may affect website functionality." },
          { title: "5. Contact", body: "For questions about our cookie practices, contact us at hardikprint@gmail.com." },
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
export default CookiePolicy;
