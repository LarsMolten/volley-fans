"use client";

import { useState } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";

interface Match {
  id: number;
  date: string;
  time: string;
  home: string;
  away: string;
  location: string;
}

const defaultMatches: Match[] = [
  { id: 1, date: "25 Juil", time: "18h00", home: "VolleyFans", away: "Tigres VC", location: "Gymnase Central" },
  { id: 2, date: "02 Aoû", time: "20h00", home: "Dragons VV", away: "VolleyFans", location: "Salle des Sports" },
  { id: 3, date: "09 Aoû", time: "18h00", home: "VolleyFans", away: "Étoiles Volley", location: "Gymnase Central" },
  { id: 4, date: "16 Aoû", time: "15h00", home: "Aigles RC", away: "VolleyFans", location: "Palais des Sports" },
  { id: 5, date: "23 Aoû", time: "20h00", home: "VolleyFans", away: "Lions Volley", location: "Gymnase Central" },
  { id: 6, date: "30 Aoû", time: "18h00", home: "Phoenix VV", away: "VolleyFans", location: "Arena North" },
];

export default function AdminMatchs() {
  const [matches, setMatches] = useLocalStorage<Match[]>("vf_matches", defaultMatches);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Match | null>(null);
  const [form, setForm] = useState({ date: "", time: "", home: "", away: "", location: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setMatches((prev) => prev.map((m) => (m.id === editing.id ? { ...editing, ...form } : m)));
    } else {
      const newId = Math.max(0, ...matches.map((m) => m.id)) + 1;
      setMatches((prev) => [...prev, { id: newId, ...form }]);
    }
    setForm({ date: "", time: "", home: "", away: "", location: "" });
    setEditing(null);
    setShowForm(false);
  };

  const handleDelete = (id: number) => {
    if (confirm("Supprimer ce match ?")) {
      setMatches((prev) => prev.filter((m) => m.id !== id));
    }
  };

  const handleEdit = (match: Match) => {
    setEditing(match);
    setForm({ date: match.date, time: match.time, home: match.home, away: match.away, location: match.location });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-gray-500">{matches.length} match(s) programmé(s)</p>
        <button
          onClick={() => { setEditing(null); setForm({ date: "", time: "", home: "", away: "", location: "" }); setShowForm(true); }}
          className="bg-primary hover:bg-primary-dark text-white font-medium px-6 py-2 rounded-xl transition-colors"
        >
          + Ajouter un match
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-900">{editing ? "Modifier le match" : "Nouveau match"}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <input type="text" placeholder="Date (ex: 25 Juil)" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required className="px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
            <input type="text" placeholder="Heure (ex: 18h00)" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} required className="px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
            <input type="text" placeholder="Équipe domicile" value={form.home} onChange={(e) => setForm({ ...form, home: e.target.value })} required className="px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
            <input type="text" placeholder="Équipe extérieur" value={form.away} onChange={(e) => setForm({ ...form, away: e.target.value })} required className="px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
            <input type="text" placeholder="Lieu" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required className="px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="bg-primary hover:bg-primary-dark text-white font-medium px-6 py-2 rounded-xl transition-colors">
              {editing ? "Mettre à jour" : "Ajouter"}
            </button>
            <button type="button" onClick={() => { setShowForm(false); setEditing(null); }} className="px-6 py-2 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {matches.map((match) => (
          <div key={match.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col sm:flex-row items-center gap-4">
            <div className="text-center min-w-[80px]">
              <div className="text-sm text-gray-500">{match.date}</div>
              <div className="text-lg font-bold text-primary">{match.time}</div>
            </div>
            <div className="flex-1 flex items-center justify-center gap-4">
              <span className="font-bold text-gray-900">{match.home}</span>
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">VS</span>
              <span className="font-bold text-gray-900">{match.away}</span>
            </div>
            <div className="text-sm text-gray-500">{match.location}</div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(match)} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Modifier</button>
              <button onClick={() => handleDelete(match.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Supprimer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
