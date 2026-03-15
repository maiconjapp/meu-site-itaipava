import './globals.css'

export const metadata = {
  metadataBase: new URL('https://dr-conseto-marido-de-aluguel-petropolis.vercel.app'),
  title: {
    default: 'Dr. Conserto | Marido de Aluguel em Itaipava e Petrópolis – 24h',
    template: '%s | Dr. Conserto – Marido de Aluguel Petrópolis',
  },
  description:
    'Marido de Aluguel em Itaipava e Petrópolis. Encanador, eletricista, pequenos reparos e manutenção residencial. Atendimento 24h, orçamento grátis. (24) 98104-4713',
  keywords: [
    'marido de aluguel itaipava',
    'marido de aluguel petrópolis',
    'encanador itaipava',
    'encanador petrópolis',
    'eletricista itaipava',
    'reparos residenciais petrópolis',
    'manutenção residencial itaipava',
    'dr conserto petrópolis',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Dr. Conserto – Marido de Aluguel Petrópolis',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://dr-conseto-marido-de-aluguel-petropolis.vercel.app/#organization',
  name: 'Dr. Conserto – Marido de Aluguel',
  description:
    'Serviços de marido de aluguel em Itaipava e Petrópolis: encanador, eletricista, pequenos reparos e manutenção residencial 24 horas.',
  url: 'https://dr-conseto-marido-de-aluguel-petropolis.vercel.app',
  telephone: '+55-24-98104-4713',
  priceRange: '$$',
  image: 'https://dr-conseto-marido-de-aluguel-petropolis.vercel.app/og-image.jpg',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Petrópolis',
    addressRegion: 'RJ',
    addressCountry: 'BR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -22.5046,
    longitude: -43.1786,
  },
  areaServed: [
    { '@type': 'City', name: 'Petrópolis' },
    { '@type': 'Place', name: 'Itaipava' },
    { '@type': 'Place', name: 'Araras' },
    { '@type': 'Place', name: 'Pedro do Rio' },
    { '@type': 'Place', name: 'Nogueira' },
    { '@type': 'Place', name: 'Corrêas' },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
    ],
    opens: '00:00',
    closes: '23:59',
  },
  sameAs: [
    'https://www.instagram.com/maridodealuguelpetropolisrj/',
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-brand-blue">
              Dr.<span className="text-brand-orange">Conserto</span>
            </span>
            <span className="hidden sm:block text-sm text-gray-500 font-medium">
              Marido de Aluguel
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="/" className="hover:text-brand-blue transition-colors">Início</a>
            <a href="/servicos/" className="hover:text-brand-blue transition-colors">Serviços</a>
            <a href="/sobre/" className="hover:text-brand-blue transition-colors">Sobre</a>
            <a href="/contato/" className="hover:text-brand-blue transition-colors">Contato</a>
          </nav>
          <a
            href="https://wa.me/5524981044713?text=Olá!%20Preciso%20de%20um%20orçamento."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-sm px-4 py-2"
            aria-label="Fale via WhatsApp"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="text-2xl font-extrabold text-white mb-2">
              Dr.<span className="text-brand-orange">Conserto</span>
            </p>
            <p className="text-sm leading-relaxed">
              Marido de Aluguel em Itaipava e Petrópolis. Serviços de qualidade
              com atendimento 24 horas.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Serviços</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/servicos/encanador/" className="hover:text-white transition-colors">Encanador</a></li>
              <li><a href="/servicos/eletricista/" className="hover:text-white transition-colors">Eletricista</a></li>
              <li><a href="/servicos/pequenos-reparos/" className="hover:text-white transition-colors">Pequenos Reparos</a></li>
              <li><a href="/servicos/montagem-moveis/" className="hover:text-white transition-colors">Montagem de Móveis</a></li>
              <li><a href="/servicos/pintura/" className="hover:text-white transition-colors">Pintura</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Contato</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:+5524981044713" className="hover:text-white transition-colors">
                  📞 (24) 98104-4713
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5524981044713"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  💬 WhatsApp 24h
                </a>
              </li>
              <li className="text-gray-400">📍 Itaipava e Petrópolis – RJ</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Dr. Conserto – Marido de Aluguel Petrópolis. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/5524981044713?text=Olá!%20Preciso%20de%20um%20orçamento."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir WhatsApp para orçamento"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-110"
    >
      <WhatsAppIcon size={28} />
    </a>
  )
}

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
