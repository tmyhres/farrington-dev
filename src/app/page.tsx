import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[var(--background)]/80 backdrop-blur-sm border-b border-[var(--border)] z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-xl font-bold">
              Farrington Road
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#services" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                Services
              </Link>
              <Link href="#about" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                About
              </Link>
              <Link href="#contact" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                Contact
              </Link>
              <Link 
                href="#contact" 
                className="bg-[var(--primary)] text-[var(--primary-foreground)] px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Ship software that
            <span className="text-[var(--primary)]"> matters</span>
          </h1>
          <p className="text-xl text-[var(--muted-foreground)] max-w-2xl mx-auto mb-10">
            We partner with startups and enterprises to build exceptional digital products. 
            From concept to launch, we help you move fast without breaking things.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="#contact" 
              className="bg-[var(--primary)] text-[var(--primary-foreground)] px-8 py-3 rounded-lg text-lg font-medium hover:opacity-90 transition-opacity"
            >
              Start a Project
            </Link>
            <Link 
              href="#services" 
              className="border border-[var(--border)] px-8 py-3 rounded-lg text-lg font-medium hover:bg-[var(--muted)] transition-colors"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--muted)]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">What We Build</h2>
          <p className="text-[var(--muted-foreground)] text-center max-w-2xl mx-auto mb-12">
            Full-stack development with a focus on speed, quality, and maintainability.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              icon="🚀"
              title="MVP Development"
              description="Go from idea to launched product in weeks, not months. We specialize in rapid prototyping and iterative development."
            />
            <ServiceCard 
              icon="🤖"
              title="AI Integration"
              description="Add intelligent features to your product. From chatbots to custom ML models, we make AI practical and useful."
            />
            <ServiceCard 
              icon="⚡"
              title="Technical Leadership"
              description="Fractional CTO services, architecture reviews, and team augmentation. Level up your engineering org."
            />
            <ServiceCard 
              icon="🔧"
              title="Platform Engineering"
              description="CI/CD pipelines, infrastructure as code, and developer experience optimization. Ship with confidence."
            />
            <ServiceCard 
              icon="📱"
              title="Full-Stack Apps"
              description="Modern web and mobile applications built with Next.js, React Native, and cloud-native architecture."
            />
            <ServiceCard 
              icon="🔄"
              title="Legacy Modernization"
              description="Migrate from monoliths to microservices. Upgrade your stack without disrupting your business."
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">Built by builders</h2>
              <p className="text-[var(--muted-foreground)] text-lg mb-6">
                We&apos;ve been in your shoes. As former startup founders and enterprise architects, 
                we understand the pressure to ship quickly without sacrificing quality.
              </p>
              <p className="text-[var(--muted-foreground)] text-lg mb-6">
                Our approach is simple: partner deeply with a few clients rather than spread thin 
                across many. You get senior engineers who care about your success, not a revolving 
                door of contractors.
              </p>
              <div className="flex gap-8">
                <Stat number="10+" label="Years Experience" />
                <Stat number="50+" label="Projects Shipped" />
                <Stat number="100%" label="Client Satisfaction" />
              </div>
            </div>
            <div className="bg-[var(--muted)] rounded-2xl p-8 lg:p-12">
              <blockquote className="text-xl italic mb-6">
                &ldquo;They didn&apos;t just build what we asked for—they challenged our assumptions 
                and helped us build something better.&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[var(--primary)] rounded-full flex items-center justify-center text-[var(--primary-foreground)] font-bold">
                  JD
                </div>
                <div>
                  <div className="font-semibold">Jane Doe</div>
                  <div className="text-[var(--muted-foreground)] text-sm">CEO, TechStartup Inc.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--muted)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to ship?</h2>
          <p className="text-[var(--muted-foreground)] text-lg mb-8">
            Tell us about your project and we&apos;ll get back to you within 24 hours.
          </p>
          <div className="bg-[var(--background)] rounded-2xl p-8 shadow-lg">
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Name" 
                  className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                />
              </div>
              <input 
                type="text" 
                placeholder="Company (optional)" 
                className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
              <textarea 
                placeholder="Tell us about your project..." 
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] resize-none"
              />
              <button 
                type="submit"
                className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] px-8 py-3 rounded-lg text-lg font-medium hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-[var(--muted-foreground)]">
            © {new Date().getFullYear()} Farrington Road. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link href="https://twitter.com" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
              Twitter
            </Link>
            <Link href="https://github.com" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
              GitHub
            </Link>
            <Link href="https://linkedin.com" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
              LinkedIn
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-[var(--background)] p-6 rounded-xl border border-[var(--border)] hover:shadow-lg transition-shadow">
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-[var(--muted-foreground)]">{description}</p>
    </div>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold text-[var(--primary)]">{number}</div>
      <div className="text-sm text-[var(--muted-foreground)]">{label}</div>
    </div>
  );
}
