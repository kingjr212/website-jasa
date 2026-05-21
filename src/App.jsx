export default function App() {
  const services = [
    {
      title: 'Landing Page',
      desc: 'Website modern untuk promosi bisnis, produk, atau jasa.',
    },
    {
      title: 'Company Profile',
      desc: 'Tampilkan bisnis Anda lebih profesional dan terpercaya.',
    },
    {
      title: 'Website Portfolio',
      desc: 'Cocok untuk personal branding dan freelancer.',
    },
  ];

  const portfolio = [
    {
      title: 'Coffee Shop Website',
      image:
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Barbershop Website',
      image:
        'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Laundry Website',
      image:
        'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const pricing = [
    {
      name: 'Basic',
      price: 'Rp300K',
      features: ['1 Halaman', 'Responsive Mobile', 'WhatsApp Button'],
    },
    {
      name: 'Standard',
      price: 'Rp700K',
      features: ['3-5 Halaman', 'Modern UI', 'SEO Dasar'],
    },
    {
      name: 'Premium',
      price: 'Rp1,5JT',
      features: ['Website Custom', 'Admin Dashboard', 'Support'],
    },
  ];

  const testimonials = [
    {
      name: 'Andi Saputra',
      text: 'Website yang dibuat sangat modern dan responsive. Pelayanan cepat dan ramah.',
    },
    {
      name: 'Rina Laundry',
      text: 'Usaha saya jadi terlihat lebih profesional setelah punya website.',
    },
    {
      name: 'Budi Coffee',
      text: 'Desain clean dan loading website sangat cepat. Recommended!',
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-wide">
            Karysman<span className="text-blue-500">Web</span>
          </h1>

          <div className="hidden md:flex gap-8 text-sm">
            <a href="#about" className="hover:text-blue-400 transition">
              Tentang
            </a>
            <a href="#services" className="hover:text-blue-400 transition">
              Layanan
            </a>
            <a href="#portfolio" className="hover:text-blue-400 transition">
              Portfolio
            </a>
            <a href="#pricing" className="hover:text-blue-400 transition">
              Harga
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-blue-500 font-semibold mb-4">
              FREELANCE WEB DEVELOPER
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Website Modern
              <br />
              untuk Bisnis Anda
            </h1>

            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Saya membantu UMKM, bisnis, dan personal branding memiliki
              website profesional, responsive, dan modern.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/6281396232604"
                target="_blank"
                className="bg-blue-600 hover:bg-blue-700 transition px-7 py-4 rounded-2xl font-semibold"
              >
                Konsultasi Gratis
              </a>

              <a
                href="#portfolio"
                className="border border-white/20 hover:border-blue-500 transition px-7 py-4 rounded-2xl font-semibold"
              >
                Lihat Portfolio
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />

            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop"
              alt="web developer"
              className="rounded-3xl relative z-10 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 border-t border-white/10">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Tentang Saya</h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            Halo, saya Kanesius Karisman Hulu, freelance web developer yang
            fokus membuat website modern menggunakan ReactJS dan Tailwind CSS.
            Saya membantu bisnis tampil lebih profesional di internet.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {['ReactJS', 'Tailwind', 'Responsive', 'Modern UI'].map((item) => (
              <div
                key={item}
                className="bg-white/5 border border-white/10 rounded-2xl py-6"
              >
                <p className="font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Layanan</h2>
            <p className="text-gray-400">
              Solusi website profesional sesuai kebutuhan Anda.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-blue-500 transition"
              >
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section
        id="portfolio"
        className="py-24 px-6 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Portfolio</h2>
            <p className="text-gray-400">
              Beberapa contoh website yang pernah dibuat.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {portfolio.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/5"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover hover:scale-105 transition duration-500"
                />

                <div className="p-6">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Paket Harga</h2>
            <p className="text-gray-400">
              Pilih paket sesuai kebutuhan bisnis Anda.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan) => (
              <div
                key={plan.name}
                className="bg-white/5 border border-white/10 rounded-3xl p-8"
              >
                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>

                <p className="text-4xl font-bold text-blue-500 mb-8">
                  {plan.price}
                </p>

                <div className="space-y-4 text-gray-300 mb-8">
                  {plan.features.map((feature) => (
                    <p key={feature}>✓ {feature}</p>
                  ))}
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 transition py-4 rounded-2xl font-semibold">
                  Pilih Paket
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Testimoni Client</h2>
            <p className="text-gray-400">
              Beberapa pendapat dari client yang menggunakan jasa kami.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="bg-white/5 border border-white/10 rounded-3xl p-8"
              >
                <p className="text-gray-300 leading-relaxed mb-6">
                  “{item.text}”
                </p>

                <h3 className="font-semibold text-lg">{item.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">
            Siap Membuat Website
            <br />
            untuk Bisnis Anda?
          </h2>

          <p className="text-gray-400 text-lg mb-10">
            Konsultasi gratis dan mulai bangun website profesional sekarang.
          </p>

          <a
            href="https://wa.me/6281396232604"
            target="_blank"
            className="bg-blue-600 hover:bg-blue-700 transition px-10 py-5 rounded-2xl font-semibold inline-block"
          >
            Chat WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6 text-center text-gray-500">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4">
            KarysmanWeb
          </h2>

          <div className="flex flex-wrap justify-center gap-6 mb-6">
            <a
              href="https://instagram.com"
              target="_blank"
              className="hover:text-blue-400 transition"
            >
              Instagram
            </a>

            <a
              href="https://wa.me/6281396232604"
              target="_blank"
              className="hover:text-blue-400 transition"
            >
              WhatsApp
            </a>

            <a
              href="mailto:emailkamu@gmail.com"
              className="hover:text-blue-400 transition"
            >
              Email
            </a>
          </div>

          <p>© 2026 KarysmanWeb. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/6281396232604"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 transition px-6 py-4 rounded-full shadow-2xl font-semibold z-50"
      >
        WhatsApp
      </a>
    </div>
  );
}
