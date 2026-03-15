export const metadata = {
  title: 'Encanador em Itaipava e Petrópolis | 24h – Orçamento Grátis',
  description:
    'Encanador profissional em Itaipava e Petrópolis RJ. Conserto de vazamentos, desentupimento, instalação de louças, reparos hidráulicos. Atendimento 24h. (24) 98104-4713',
  keywords: [
    'encanador itaipava',
    'encanador petrópolis',
    'encanador 24h itaipava',
    'conserto de vazamento petrópolis',
    'desentupidora itaipava',
    'serviço hidráulico petrópolis',
    'bombeiro hidráulico itaipava',
    'conserto cano estourado itaipava',
    'instalação louças sanitárias petrópolis',
  ],
  alternates: {
    canonical: '/servicos/encanador/',
  },
  openGraph: {
    title: 'Encanador em Itaipava e Petrópolis | Dr. Conserto 24h',
    description:
      'Encanador profissional em Itaipava e Petrópolis RJ. Conserto de vazamentos, desentupimento e reparos hidráulicos. Atendimento 24h. Orçamento grátis!',
    url: '/servicos/encanador/',
    type: 'website',
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Encanador em Itaipava e Petrópolis',
  description:
    'Serviços de encanamento profissional: conserto de vazamentos, desentupimento de esgoto, instalação de louças sanitárias, reparos hidráulicos e emergências 24 horas em Itaipava e Petrópolis RJ.',
  provider: {
    '@type': 'LocalBusiness',
    name: 'Dr. Conserto – Marido de Aluguel',
    telephone: '+55-24-98104-4713',
    url: 'https://dr-conseto-marido-de-aluguel-petropolis.vercel.app',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Petrópolis',
      addressRegion: 'RJ',
      addressCountry: 'BR',
    },
  },
  areaServed: [
    { '@type': 'Place', name: 'Itaipava' },
    { '@type': 'City', name: 'Petrópolis' },
  ],
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/InStock',
    priceSpecification: {
      '@type': 'PriceSpecification',
      description: 'Orçamento gratuito. Preço sob consulta.',
    },
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Vocês atendem emergências de encanamento 24 horas em Itaipava?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim! Atendemos emergências hidráulicas 24 horas por dia, 7 dias por semana em Itaipava, Petrópolis e toda a região serrana. Entre em contato pelo WhatsApp ou ligue para (24) 98104-4713.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quais serviços de encanador vocês realizam?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Realizamos conserto de vazamentos (aparentes e ocultos), desentupimento de pias, banheiros, ralos e esgoto, instalação de torneiras, registros, chuveiros e louças sanitárias, substituição de canos, detecção de infiltrações e instalação de caixas d\'água.',
      },
    },
    {
      '@type': 'Question',
      name: 'O orçamento para serviços de encanamento é gratuito?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, o orçamento é 100% gratuito e sem compromisso. Entre em contato pelo WhatsApp com fotos ou descrição do problema e enviaremos um orçamento rapidamente.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo demora para um encanador chegar em Itaipava?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Para emergências, nosso tempo médio de chegada em Itaipava é de 30 a 60 minutos. Para serviços agendados, trabalhamos conforme disponibilidade e preferência do cliente.',
      },
    },
    {
      '@type': 'Question',
      name: 'Vocês emitem nota fiscal ou recibo pelos serviços?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, fornecemos recibo detalhado para todos os serviços realizados. Trabalhamos com transparência e garantia no serviço executado.',
      },
    },
  ],
}

const PLUMBING_SERVICES = [
  {
    icon: '💧',
    title: 'Conserto de Vazamentos',
    desc: 'Detecção e reparo de vazamentos visíveis e ocultos em paredes, lajes, piso e tubulações.',
  },
  {
    icon: '🚽',
    title: 'Desentupimento',
    desc: 'Desentupimento de pias, vasos sanitários, ralos, esgoto e colunas de água.',
  },
  {
    icon: '🚿',
    title: 'Instalação de Louças',
    desc: 'Instalação e troca de vasos sanitários, pias, cubas, banheiras e chuveiros.',
  },
  {
    icon: '🔩',
    title: 'Torneiras e Registros',
    desc: 'Instalação e troca de torneiras, registros de gaveta, boia e válvulas de descarga.',
  },
  {
    icon: '🏗️',
    title: 'Substituição de Canos',
    desc: 'Substituição de canos PVC, PPR e cobre em instalações residenciais e comerciais.',
  },
  {
    icon: '🪣',
    title: 'Caixa d\'Água',
    desc: 'Instalação, limpeza e desinfecção de caixas d\'água e cisternas.',
  },
  {
    icon: '🔍',
    title: 'Detecção de Infiltrações',
    desc: 'Identificação de infiltrações com câmera de inspeção e equipamentos especializados.',
  },
  {
    icon: '⚠️',
    title: 'Emergências Hidráulicas',
    desc: 'Atendimento imediato para canos estourados, inundações e situações urgentes.',
  },
]

const FAQS = [
  {
    q: 'Vocês atendem emergências de encanamento 24 horas em Itaipava?',
    a: 'Sim! Atendemos emergências hidráulicas 24 horas por dia, 7 dias por semana em Itaipava, Petrópolis e toda a região. Entre em contato pelo WhatsApp ou ligue para (24) 98104-4713.',
  },
  {
    q: 'Quais serviços de encanador vocês realizam?',
    a: 'Realizamos conserto de vazamentos (aparentes e ocultos), desentupimento de pias, banheiros e esgoto, instalação de torneiras, registros, chuveiros e louças sanitárias, substituição de canos e instalação de caixas d\'água.',
  },
  {
    q: 'O orçamento para serviços de encanamento é gratuito?',
    a: 'Sim, o orçamento é 100% gratuito e sem compromisso. Entre em contato pelo WhatsApp com fotos ou descrição do problema e enviamos o valor rapidamente.',
  },
  {
    q: 'Quanto tempo demora para o encanador chegar em Itaipava?',
    a: 'Para emergências, nosso tempo médio de chegada em Itaipava é de 30 a 60 minutos. Para serviços agendados, trabalhamos conforme a disponibilidade e preferência do cliente.',
  },
  {
    q: 'Vocês emitem recibo pelos serviços de encanamento?',
    a: 'Sim, fornecemos recibo detalhado para todos os serviços. Trabalhamos com transparência total e garantia no serviço executado.',
  },
]

export default function EncanadorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumb */}
      <nav className="bg-gray-50 border-b border-gray-200 py-3 px-4" aria-label="Breadcrumb">
        <ol className="max-w-6xl mx-auto flex items-center gap-2 text-sm text-gray-500" itemScope itemType="https://schema.org/BreadcrumbList">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <a href="/" itemProp="item" className="hover:text-brand-blue transition-colors">
              <span itemProp="name">Início</span>
            </a>
            <meta itemProp="position" content="1" />
          </li>
          <li aria-hidden="true">/</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <a href="/servicos/" itemProp="item" className="hover:text-brand-blue transition-colors">
              <span itemProp="name">Serviços</span>
            </a>
            <meta itemProp="position" content="2" />
          </li>
          <li aria-hidden="true">/</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-gray-800 font-medium">Encanador</span>
            <meta itemProp="position" content="3" />
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-brand-blue to-blue-600 text-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-1 text-center lg:text-left">
              <p className="text-blue-200 font-semibold text-sm uppercase tracking-widest mb-3">
                Serviço profissional • Atendimento 24h
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
                Encanador em<br />
                <span className="text-brand-orange">Itaipava</span> e{' '}
                <span className="text-brand-orange">Petrópolis</span>
              </h1>
              <p className="text-blue-100 text-lg max-w-xl mx-auto lg:mx-0 mb-8">
                Conserto de vazamentos, desentupimento, instalação de louças e
                reparos hidráulicos com profissionais qualificados. Orçamento gratuito!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="https://wa.me/5524981044713?text=Olá!%20Preciso%20de%20um%20encanador%20em%20Itaipava.%20Podem%20me%20passar%20um%20orçamento?"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp text-base"
                >
                  <WhatsAppIcon />
                  Orçamento grátis agora
                </a>
                <a href="tel:+5524981044713" className="btn-primary text-base bg-white/10 hover:bg-white/20 border border-white/30">
                  📞 (24) 98104-4713
                </a>
              </div>
            </div>
            <div className="hidden lg:flex flex-col items-center justify-center bg-white/10 backdrop-blur rounded-2xl p-8 text-center min-w-[220px]">
              <div className="text-6xl mb-3" aria-hidden="true">🔧</div>
              <p className="font-bold text-lg">Emergência?</p>
              <p className="text-blue-200 text-sm mt-1 mb-4">Chegamos em até 60 min</p>
              <a
                href="https://wa.me/5524981044713?text=EMERGÊNCIA%20de%20encanamento%20em%20Itaipava.%20Preciso%20de%20atendimento%20urgente!"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-sm px-4 py-2 w-full justify-center"
              >
                <WhatsAppIcon />
                Chamar agora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Encanador profissional em Itaipava e Petrópolis – RJ
          </h2>
          <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4">
            <p>
              O <strong>Dr. Conserto</strong> oferece serviços completos de <strong>encanamento em Itaipava</strong>,
              Nogueira, Pedro do Rio, Araras, Corrêas, e em toda a região de <strong>Petrópolis – RJ</strong>.
              Nossos encanadores são qualificados e equipados para resolver desde pequenos
              vazamentos até obras hidráulicas completas.
            </p>
            <p>
              Atendemos <strong>emergências 24 horas</strong>, incluindo finais de semana e feriados.
              Se você tem um <strong>cano estourado</strong>, <strong>vazamento na parede</strong>,
              entupimento ou qualquer problema hidráulico, entre em contato agora pelo WhatsApp
              e um encanador estará no seu endereço rapidamente.
            </p>
            <p>
              Todos os serviços são realizados com material de qualidade e garantia. Fornecemos
              orçamento detalhado e gratuito antes de iniciar qualquer trabalho.
            </p>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="bg-gray-50 py-16 px-4" aria-labelledby="plumbing-services-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 id="plumbing-services-heading" className="section-title">
              Serviços de Encanador em Itaipava e Petrópolis
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Soluções hidráulicas completas para residências, apartamentos e estabelecimentos comerciais.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLUMBING_SERVICES.map((s) => (
              <div key={s.title} className="card text-center">
                <div className="text-4xl mb-3" aria-hidden="true">{s.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-16 px-4" aria-labelledby="why-heading">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 id="why-heading" className="section-title">
              Por que escolher o Dr. Conserto?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '⚡', title: 'Resposta rápida', desc: 'Chegamos em até 60 minutos para emergências em Itaipava e Petrópolis.' },
              { icon: '🎓', title: 'Profissionais qualificados', desc: 'Encanadores experientes com mais de 10 anos de atuação na região.' },
              { icon: '💬', title: 'Orçamento gratuito', desc: 'Diagnóstico e orçamento sem custo, sem surpresas na hora do pagamento.' },
              { icon: '🛡️', title: 'Garantia no serviço', desc: 'Garantimos todos os serviços executados com prazo mínimo de 90 dias.' },
              { icon: '🔧', title: 'Equipamentos modernos', desc: 'Câmera de inspeção, detector de vazamentos e ferramentas especializadas.' },
              { icon: '🕐', title: 'Atendimento 24h', desc: 'Disponíveis todos os dias, incluindo finais de semana e feriados.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="text-3xl flex-shrink-0" aria-hidden="true">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="bg-blue-50 py-14 px-4" aria-labelledby="coverage-heading">
        <div className="max-w-5xl mx-auto text-center">
          <h2 id="coverage-heading" className="section-title">
            Encanador em Itaipava e toda a região de Petrópolis
          </h2>
          <p className="text-gray-500 mb-8 max-w-2xl mx-auto">
            Atendemos com rapidez em todos os distritos e bairros de Petrópolis, com foco especial
            em Itaipava e região serrana.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              'Itaipava', 'Nogueira', 'Pedro do Rio', 'Araras', 'Corrêas',
              'Valparaíso', 'Quitandinha', 'Mosela', 'Bingen', 'Centro',
              'Castelânea', 'Caxambu', 'Secretário', 'Retiro', 'Independência',
            ].map((area) => (
              <div
                key={area}
                className="bg-white rounded-xl px-3 py-3 text-sm font-medium text-brand-blue border border-blue-200 shadow-sm text-center"
              >
                📍 {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 id="faq-heading" className="section-title">
              Perguntas frequentes sobre encanador em Itaipava
            </h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <details
                key={i}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden group"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold text-gray-900 hover:bg-gray-50 transition-colors list-none">
                  <span>{faq.q}</span>
                  <span className="text-brand-blue text-xl flex-shrink-0 ml-4 group-open:rotate-45 transition-transform duration-200">+</span>
                </summary>
                <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100">
                  <p className="pt-4">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-green-600 to-green-500 py-16 px-4 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-4">
            Precisa de encanador em Itaipava agora?
          </h2>
          <p className="text-green-100 text-lg mb-8">
            Não deixe um vazamento ou entupimento virar um problema maior.
            Chame agora e resolva hoje mesmo!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5524981044713?text=Olá!%20Preciso%20de%20um%20encanador%20em%20Itaipava.%20Podem%20me%20ajudar?"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-white text-green-700 font-bold text-lg px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow"
            >
              <WhatsAppIcon size={24} />
              WhatsApp – Orçamento grátis
            </a>
            <a
              href="tel:+5524981044713"
              className="inline-flex items-center justify-center gap-3 bg-green-700 hover:bg-green-800 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all"
            >
              📞 (24) 98104-4713
            </a>
          </div>
          <p className="text-green-200 text-sm mt-6">
            Atendimento 24h • Itaipava, Petrópolis e região
          </p>
        </div>
      </section>

      {/* Related services */}
      <section className="py-12 px-4 bg-gray-50 border-t border-gray-200">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-xl font-bold text-gray-700 mb-6">Outros serviços do Dr. Conserto</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: '⚡ Eletricista', href: '/servicos/eletricista/' },
              { label: '🪛 Pequenos Reparos', href: '/servicos/pequenos-reparos/' },
              { label: '🛋️ Montagem de Móveis', href: '/servicos/montagem-moveis/' },
              { label: '🎨 Pintura', href: '/servicos/pintura/' },
              { label: '🚪 Serralheiro', href: '/servicos/serralheiro/' },
            ].map((s) => (
              <a
                key={s.href}
                href={s.href}
                className="bg-white border border-gray-200 text-gray-700 hover:text-brand-blue hover:border-brand-blue font-medium text-sm px-4 py-2 rounded-full transition-colors shadow-sm"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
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
