export default function sitemap() {
  const base = 'https://dr-conseto-marido-de-aluguel-petropolis.vercel.app'
  const now = new Date()

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/servicos/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/servicos/encanador/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/servicos/eletricista/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/servicos/pequenos-reparos/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/servicos/montagem-moveis/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/servicos/pintura/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/sobre/`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/contato/`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ]
}
