"use client";

import { useState } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";

interface Player {
  id: number;
  name: string;
  number: number;
  position: string;
}

const defaultPlayers: Player[] = [
  { id: 1, name: "Lucas Martin", number: 1, position: "Attaquant" },
  { id: 2, name: "Hugo Dubois", number: 3, position: "Passeur" },
  { id: 3, name: "Maxime Leroy", number: 5, position: "Central" },
  { id: 4, name: "Antoine Moreau", number: 7, position: "Réceptionneur" },
  { id: 5, name: "Théo Bernard", number: 9, position: "Libéro" },
  { id: 6, name: "Nathan Petit", number: 11, position: "Attaquant" },
];

export default function AdminJoueurs() {
  const [players, setPlayers] = useLocalStorage<Player[]>("vf_players", defaultPlayers);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Player | null>(null);
  const [form, setForm] = useState({ name: "", number: 0, position: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setPlayers((prev) => prev.map((p) => (p.id === editing.id ? { ...editing, ...form } : p)));
    } else {
      const newId = Math.max(0, ...players.map((p) => p.id)) + 1;
      setPlayers((prev) => [...prev, { id: newId, ...form }]);
    }
    setForm({ name: "", number: 0, position: "" });
    setEditing(null);
    setShowForm(false);
  };

  const handleDelete = (id: number) => {
    if (confirm("Supprimer ce joueur ?")) {
      setPlayers((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleEdit = (player: Player) => {
    setEditing(player);
    setForm({ name: player.name, number: player.number, position: player.position });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-gray-500">{players.length} joueur(s)</p>
        <button
          onClick={() => { setEditing(null); setForm({ name: "", number: 0, position: "" }); setShowForm(true); }}
          className="bg-primary hover:bg-primary-dark text-white font-medium px-6 py-2 rounded-xl transition-colors"
        >
          + Ajouter un joueur
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-900">{editing ? "Modifier le joueur" : "Nouveau joueur"}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Nom complet"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
            <input
              type="number"
              placeholder="Numéro"
              value={form.number || ""}
              onChange={(e) => setForm({ ...form, number: Number(e.target.value) })}
              required
              min={0}
              max={99}
              className="px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
            <select
              value={form.position}
              onChange={(e) => setForm({ ...form, position: e.target.value })}
              required
              className="px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
            >
              <option value="">Choisir la position</option>
              <option>Attaquant</option>
              <option>Passeur</option>
              <option>Central</option>
              <option>Réceptionneur</option>
              <option>Libéro</option>
            </select>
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

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Joueur</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Numéro</th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Position</th>
              <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {players.map((player) => (
              <tr key={player.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-bold">
                      {player.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <span className="font-medium text-gray-900">{player.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-700 font-bold">#{player.number}</td>
                <td className="px-6 py-4 text-gray-500">{player.position}</td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => handleEdit(player)} className="text-blue-600 hover:text-blue-800 text-sm font-medium mr-3">Modifier</button>
                  <button onClick={() => handleDelete(player.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
