export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-white to-slate-100 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="font-semibold text-xl">GrowthGrail AI</div>
          <nav className="hidden gap-8 text-sm font-medium md:flex">
            <a href="#services" className="text-slate-700 hover:text-slate-900">
              Services
            </a>
            <a href="#approach" className="text-slate-700 hover:text-slate-900">
              Approach
            </a>
            <a href="#about" className="text-slate-700 hover:text-slate-900">
              About
            </a>
            <a href="#contact" className="text-slate-700 hover:text-slate-900">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Talk to us
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 py-16">
        <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-indigo-600 font-semibold">AI Consulting & Strategy</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Launch your AI initiatives with confidence
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-700">
              GrowthGrail helps startups and enterprises define data-driven AI strategy, build production-grade machine learning systems, and scale with trust and explainability.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                Request a free consultation
              </a>
              <a
                href="#services"
                className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                View services
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-cyan-50 p-8 shadow-lg">
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-slate-900">AI Roadmap</h3>
                <p className="mt-2 text-slate-600">
                  Assess current capabilities, identify quick wins, and build a prioritized execution plan.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-slate-900">Custom Models</h3>
                <p className="mt-2 text-slate-600">
                  Build domain-specific ML solutions (NLP, computer vision, forecasting) with MLOps best practices.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-slate-900">Deployment & Ops</h3>
                <p className="mt-2 text-slate-600">
                  Productionize with scalable APIs, CI/CD, monitoring, and governance for safe AI adoption.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mt-20">
          <h2 className="text-3xl font-bold text-slate-900">Services</h2>
          <p className="mt-3 text-slate-600 max-w-2xl">
            Delivering end-to-end AI consulting, from strategy and experimentation to enterprise-grade deployment.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {[
              {
                title: "AI Strategy & Assessment",
                description:
                  "Business-aligned use case identification, ROI modeling, and implementation roadmap to reduce risk and accelerate value.",
              },
              {
                title: "ML System Architecture",
                description:
                  "Design robust data pipelines, model training workflows, and scalable inference services for sustainable deployment.",
              },
              {
                title: "Custom AI Engineering",
                description:
                  "Develop, fine-tune, and validate bespoke models on your own data using MLOps practices.",
              },
              {
                title: "Prompt Engineering & LLM Ops",
                description:
                  "Optimize large language model performance, safety, and cost with prompt tuning and evaluation loops.",
              },
              {
                title: "AI Governance & Compliance",
                description:
                  "Implement explainability, auditing, and security controls to meet regulatory and ethical standards.",
              },
              {
                title: "Training & Enablement",
                description:
                  "Equip your team with workshops, templates, and playbooks for long-term AI leadership & adoption.",
              },
            ].map((service) => (
              <article key={service.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-2 text-slate-600">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="approach" className="mt-20 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900">Our Approach</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "Discover",
                text: "Stakeholder interviews, data audit, and success metrics definition.",
              },
              {
                step: "Build",
                text: "Iterate on prototypes, validate against real data, and establish model performance guardrails.",
              },
              {
                step: "Scale",
                text: "Deploy and monitor with observability, cost controls, and continuous improvement workflows.",
              },
            ].map((item) => (
              <div key={item.step} className="rounded-xl border border-slate-200 p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                  {item.step.slice(0, 1)}
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{item.step}</h3>
                <p className="mt-2 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="mt-20">
          <h2 className="text-3xl font-bold text-slate-900">About GrowthGrail</h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            We are a team of AI strategists, data scientists, and software engineers who help organizations transform with responsible intelligent systems. We focus on tangible outcomes, clear ROI, and lasting capability transfer.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-bold text-indigo-600">10+</h3>
              <p className="mt-2 text-slate-600">Years in AI consulting</p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-bold text-indigo-600">50+</h3>
              <p className="mt-2 text-slate-600">Deployed ML products</p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-bold text-indigo-600">30+</h3>
              <p className="mt-2 text-slate-600">Enterprise clients served</p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-2xl font-bold text-indigo-600">99%</h3>
              <p className="mt-2 text-slate-600">Client satisfaction score</p>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-20 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900">Get in Touch</h2>
          <p className="mt-3 text-slate-600">
            Ready to accelerate your AI journey? Fill out the form and we’ll get back to you within 48 hours.
          </p>
          <form
            className="mt-8 grid gap-4 sm:grid-cols-2"
            action="https://formspree.io/f/moq....."
            method="POST"
          >
            <input
              className="col-span-2 rounded-lg border border-slate-300 p-3 focus:border-indigo-500 focus:outline-none"
              type="text"
              name="name"
              placeholder="Your name"
              required
            />
            <input
              className="rounded-lg border border-slate-300 p-3 focus:border-indigo-500 focus:outline-none"
              type="email"
              name="email"
              placeholder="Your email"
              required
            />
            <input
              className="rounded-lg border border-slate-300 p-3 focus:border-indigo-500 focus:outline-none"
              type="text"
              name="company"
              placeholder="Company (optional)"
            />
            <textarea
              className="col-span-2 rounded-lg border border-slate-300 p-3 focus:border-indigo-500 focus:outline-none"
              name="message"
              placeholder="Tell us about your AI goals"
              rows={4}
              required
            />
            <button
              type="submit"
              className="col-span-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Send message
            </button>
          </form>
          <div className="mt-6 flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:items-center sm:gap-4">
            <span>📧 ai@growthgrail.com</span>
            <span>📞 +1 (555) 123-4567</span>
            <span>🌐 San Francisco, CA (Remote)</span>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between px-6 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} GrowthGrail AI. All rights reserved.</p>
          <p>
            Built with Next.js • Deploy on Vercel
          </p>
        </div>
      </footer>
    </div>
  );
}
