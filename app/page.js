export const metadata = {
  title: 'Marido de Aluguel em Itaipava e Petrópolis – Encanador, Eletricista 24h',
  description:
    'Dr. Conserto: serviços de marido de aluguel em Itaipava e Petrópolis. Encanador, eletricista, pequenos reparos e manutenção residencial. Atendimento 24h. (24) 98104-4713',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Dr. Conserto | Marido de Aluguel em Itaipava e Petrópolis',
    description:
      'Encanador, eletricista e reparos residenciais em Itaipava e Petrópolis. Atendimento 24h. Orçamento grátis!',
    url: '/',
  },
}

const SERVICES = [
  {
    icon: '🔧',
    title: 'Encanador',
    description:
      'Conserto de vazamentos, desentupimento, instalação de louças e reparos hidráulicos em geral.',
    href: '/servicos/encanador/',
  },
  {
    icon: '⚡',
    title: 'Eletricista',
    description:
      'Instalações elétricas, troca de tomadas, disjuntores, iluminação e SPDA residencial.',
    href: '/servicos/eletricista/',
  },
  {
    icon: '🪛',
    title: 'Pequenos Reparos',
    description:
      'Fixação de prateleiras, fechaduras, telhas, vidros e outros consertos domésticos.',
    href: '/servicos/pequenos-reparos/',
  },
  {
    icon: '🛋️',
    title: 'Montagem de Móveis',
    description:
      'Montagem e desmontagem de móveis de todos os fabricantes com agilidade e cuidado.',
    href: '/servicos/montagem-moveis/',
  },
  {
    icon: '🎨',
    title: 'Pintura',
    description:
      'Pintura interna e externa, texturas decorativas, massa corrida e acabamento perfeito.',
    href: '/servicos/pintura/',
  },
  {
    icon: '🚿',
    title: 'Instalação de Box',
    description:
      'Instalação e troca de box de banheiro, espelhos, acessórios e louças sanitárias.',
    href: '/servicos/instalacao-box/',
  },
]

const AREAS = [
  'Itaipava', 'Nogueira', 'Pedro do Rio', 'Araras', 'Corrêas',
  'Valparaíso', 'Quitandinha', 'Mosela', 'Bingen', 'Centro de Petrópolis',
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-blue-dark via-brand-blue to-blue-600 text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand-orange font-semibold text-sm uppercase tracking-widest mb-3">
            Atendimento 24 horas • Orçamento grátis
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
            Marido de Aluguel em<br />
            <span className="text-brand-orange">Itaipava e Petrópolis</span>
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Encanador, eletricista, pequenos reparos e manutenção residencial.
            Profissionais experientes, preço justo e satisfação garantida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5524981044713?text=Olá!%20Preciso%20de%20um%20orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base"
            >
              <WhatsAppIcon />
              Pedir orçamento grátis
            </a>
            <a href="tel:+5524981044713" className="btn-primary text-base bg-white text-brand-blue hover:bg-gray-50">
              📞 (24) 98104-4713
            </a>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-gray-50 border-b border-gray-200 py-6">
        <div className="max-w-5xl mx-auto px-4">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-gray-600 font-medium">
            <li className="flex items-center gap-2">✅ Profissionais verificados</li>
            <li className="flex items-center gap-2">🕐 Atendimento 24h / 7 dias</li>
            <li className="flex items-center gap-2">💬 Orçamento grátis via WhatsApp</li>
            <li className="flex items-center gap-2">📍 Itaipava e toda Petrópolis</li>
            <li className="flex items-center gap-2">⭐ Satisfação garantida</li>
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4" aria-labelledby="services-heading">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 id="services-heading" className="section-title">
              Nossos Serviços
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Soluções completas para sua casa ou empresa em Itaipava, Petrópolis e região.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <a key={s.href} href={s.href} className="card hover:border-brand-blue group">
                <div className="text-4xl mb-3" aria-hidden="true">{s.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-blue transition-colors mb-2">
                  {s.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
                <span className="mt-4 inline-block text-brand-blue text-sm font-semibold group-hover:underline">
                  Saiba mais →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Area */}
      <section className="bg-blue-50 py-14 px-4" aria-labelledby="area-heading">
        <div className="max-w-5xl mx-auto text-center">
          <h2 id="area-heading" className="section-title">
            Área de Atendimento
          </h2>
          <p className="text-gray-500 mb-8">
            Atendemos Itaipava e toda a região de Petrópolis – RJ.
          </p>
          <ul className="flex flex-wrap justify-center gap-3">
            {AREAS.map((area) => (
              <li
                key={area}
                className="bg-white text-brand-blue font-medium text-sm px-4 py-2 rounded-full border border-blue-200 shadow-sm"
              >
                📍 {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-orange py-16 px-4 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-4">
            Precisa de um profissional agora?
          </h2>
          <p className="text-orange-100 text-lg mb-8">
            Entre em contato pelo WhatsApp e receba um orçamento gratuito em minutos.
            Atendemos emergências 24 horas.
          </p>
          <a
            href="https://wa.me/5524981044713?text=Olá!%20Tenho%20uma%20emergência%20e%20preciso%20de%20atendimento%20urgente."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-green-700 font-bold text-lg px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow"
          >
            <WhatsAppIcon size={24} />
            Falar pelo WhatsApp agora
          </a>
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
