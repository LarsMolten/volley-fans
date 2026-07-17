"use client";

import { useLocalStorage } from "@/lib/useLocalStorage";

export default function AdminDashboard() {
  const [players] = useLocalStorage("vf_players", []);
  const [matches] = useLocalStorage("vf_matches", []);
  const [news] = useLocalStorage("vf_news", []);

  const stats = [
    { label: "Joueurs", value: players.length || 6, icon: "🏐", color: "from-orange-400 to-red-500" },
    { label: "Matchs prévus", value: matches.length || 6, icon: "📅", color: "from-blue-400 to-indigo-500" },
    { label: "Articles publiés", value: news.length || 4, icon: "📰", color: "from-green-400 to-teal-500" },
    { label: "Victoires", value: 20, icon: "🏆", color: "from-yellow-400 to-orange-500" },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Activité récente</h3>
          <div className="space-y-4">
            {[
              { text: "Nouveau joueur ajouté : Nathan Petit", time: "Il y a 2h" },
              { text: "Match programmé : VolleyFans vs Tigres VC", time: "Il y a 5h" },
              { text: "Article publié : Victoire en demi-finale", time: "Hier" },
              { text: "Photo ajoutée à la galerie", time: "Il y a 2 jours" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                <div>
                  <p className="text-sm text-gray-700">{item.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Prochains matchs</h3>
          <div className="space-y-3">
            {[
              { date: "25 Juil", teams: "VolleyFans vs Tigres VC", time: "18h00" },
              { date: "02 Aoû", teams: "Dragons VV vs VolleyFans", time: "20h00" },
              { date: "09 Aoû", teams: "VolleyFans vs Étoiles Volley", time: "18h00" },
            ].map((match, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50">
                <div className="text-center min-w-[50px]">
                  <div className="text-xs text-gray-500">{match.date}</div>
                  <div className="text-sm font-bold text-primary">{match.time}</div>
                </div>
                <div className="text-sm font-medium text-gray-700">{match.teams}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
