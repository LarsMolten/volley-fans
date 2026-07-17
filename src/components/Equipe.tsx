const players = [
  { name: "Lucas Martin", number: 1, position: "Attaquant", avatar: " LM" },
  { name: "Hugo Dubois", number: 3, position: "Passeur", avatar: "HD" },
  { name: "Maxime Leroy", number: 5, position: "Central", avatar: "ML" },
  { name: "Antoine Moreau", number: 7, position: "Réceptionneur", avatar: "AM" },
  { name: "Théo Bernard", number: 9, position: "Libéro", avatar: "TB" },
  { name: "Nathan Petit", number: 11, position: "Attaquant", avatar: "NP" },
];

export default function Equipe() {
  return (
    <section id="equipe" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Notre Équipe</span>
          <h2 className="mt-2 text-4xl sm:text-5xl font-bold text-gray-900">
            Les <span className="gradient-text">joueurs</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Découvrez les athlètes qui défendent nos couleurs avec passion et détermination.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {players.map((player, i) => (
            <div
              key={player.number}
              className={`card-hover bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 animate-fade-in-up`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold shrink-0">
                  {player.avatar}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{player.name}</h3>
                  <p className="text-primary font-medium">{player.position}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-sm text-gray-500">Numéro</span>
                <span className="text-2xl font-bold text-gray-900">#{player.number}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
