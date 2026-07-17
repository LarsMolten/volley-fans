const matches = [
  { date: "25 Juil", time: "18h00", home: "VolleyFans", away: "Tigres VC", location: "Gymnase Central", status: "upcoming" },
  { date: "02 Aoû", time: "20h00", home: "Dragons VV", away: "VolleyFans", location: "Salle des Sports", status: "upcoming" },
  { date: "09 Aoû", time: "18h00", home: "VolleyFans", away: "Étoiles Volley", location: "Gymnase Central", status: "upcoming" },
  { date: "16 Aoû", time: "15h00", home: "Aigles RC", away: "VolleyFans", location: "Palais des Sports", status: "upcoming" },
  { date: "23 Aoû", time: "20h00", home: "VolleyFans", away: "Lions Volley", location: "Gymnase Central", status: "upcoming" },
  { date: "30 Aoû", time: "18h00", home: "Phoenix VV", away: "VolleyFans", location: "Arena North", status: "upcoming" },
];

export default function Calendrier() {
  return (
    <section id="matchs" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Calendrier</span>
          <h2 className="mt-2 text-4xl sm:text-5xl font-bold text-gray-900">
            Prochains <span className="gradient-text">matchs</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Ne manquez aucune rencontre de la saison. Retrouvez tous les horaires ici.
          </p>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {matches.map((match, i) => (
            <div
              key={i}
              className="card-hover bg-white rounded-xl border border-gray-100 p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
            >
              <div className="flex flex-col items-center min-w-[80px]">
                <span className="text-sm text-gray-500">{match.date}</span>
                <span className="text-xl font-bold text-primary">{match.time}</span>
              </div>

              <div className="flex-1 flex items-center justify-center gap-4 sm:gap-8">
                <span className="text-lg font-bold text-gray-900 text-right flex-1">{match.home}</span>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold text-sm">VS</span>
                </div>
                <span className="text-lg font-bold text-gray-900 text-left flex-1">{match.away}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500 min-w-[180px]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{match.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
