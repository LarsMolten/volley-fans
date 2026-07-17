const news = [
  {
    date: "15 Juillet 2026",
    title: "Victoire historique en demi-finale",
    excerpt: "L'équipe a remporté une victoire spectaculaire 3-2 face aux Tigres VC devant 2000 supporters enthousiastes.",
    tag: "Résultat",
    tagColor: "bg-green-100 text-green-700",
  },
  {
    date: "10 Juillet 2026",
    title: "Recrutement de deux nouveaux joueurs",
    excerpt: "Deux jeunes talents rejoignent l'équipe pour renforcer le secteur offensif de la saison.",
    tag: "Transfert",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    date: "05 Juillet 2026",
    title: "Tournoi d'été : 1ère place",
    excerpt: "Notre équipe a dominé le tournoi régional, remportant les 5 matchs disputés sans set perdus.",
    tag: "Titre",
    tagColor: "bg-yellow-100 text-yellow-700",
  },
  {
    date: "28 Juin 2026",
    title: "Saison 2026 : Le début d'une nouvelle ère",
    excerpt: "Avec un effectif rajeuni et un nouvel entraîneur, la saison s'annonce prometteuse pour les fans.",
    tag: "Saison",
    tagColor: "bg-purple-100 text-purple-700",
  },
];

export default function Actus() {
  return (
    <section id="actus" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Actualités</span>
          <h2 className="mt-2 text-4xl sm:text-5xl font-bold text-gray-900">
            Les <span className="gradient-text">dernières news</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Restez informé de toute l&apos;actualité de l&apos;équipe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {news.map((item, i) => (
            <article
              key={i}
              className="card-hover bg-white rounded-2xl p-6 border border-gray-100 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.tagColor}`}>
                  {item.tag}
                </span>
                <span className="text-sm text-gray-400">{item.date}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.excerpt}</p>
              <a href="#" className="inline-flex items-center gap-1 mt-4 text-primary font-medium text-sm hover:gap-2 transition-all">
                Lire la suite
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
