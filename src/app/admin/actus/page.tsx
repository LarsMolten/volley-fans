"use client";

import { useState } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";

interface Article {
  id: number;
  title: string;
  excerpt: string;
  tag: string;
  date: string;
}

const defaultNews: Article[] = [
  { id: 1, date: "15 Juillet 2026", title: "Victoire historique en demi-finale", excerpt: "L'équipe a remporté une victoire spectaculaire 3-2 face aux Tigres VC.", tag: "Résultat" },
  { id: 2, date: "10 Juillet 2026", title: "Recrutement de deux nouveaux joueurs", excerpt: "Deux jeunes talents rejoignent l'équipe pour renforcer le secteur offensif.", tag: "Transfert" },
  { id: 3, date: "05 Juillet 2026", title: "Tournoi d'été : 1ère place", excerpt: "Notre équipe a dominé le tournoi régional sans set perdus.", tag: "Titre" },
  { id: 4, date: "28 Juin 2026", title: "Saison 2026 : Le début d'une nouvelle ère", excerpt: "Avec un effectif rajeuni, la saison s'annonce prometteuse.", tag: "Saison" },
];

const tagColors: Record<string, string> = {
  Résultat: "bg-green-100 text-green-700",
  Transfert: "bg-blue-100 text-blue-700",
  Titre: "bg-yellow-100 text-yellow-700",
  Saison: "bg-purple-100 text-purple-700",
};

export default function AdminActus() {
  const [articles, setArticles] = useLocalStorage<Article[]>("vf_news", defaultNews);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Article | null>(null);
  const [form, setForm] = useState({ title: "", excerpt: "", tag: "Résultat", date: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setArticles((prev) => prev.map((a) => (a.id === editing.id ? { ...editing, ...form } : a)));
    } else {
      const newId = Math.max(0, ...articles.map((a) => a.id)) + 1;
      setArticles((prev) => [...prev, { id: newId, ...form }]);
    }
    setForm({ title: "", excerpt: "", tag: "Résultat", date: "" });
    setEditing(null);
    setShowForm(false);
  };

  const handleDelete = (id: number) => {
    if (confirm("Supprimer cet article ?")) {
      setArticles((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const handleEdit = (article: Article) => {
    setEditing(article);
    setForm({ title: article.title, excerpt: article.excerpt, tag: article.tag, date: article.date });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-gray-500">{articles.length} article(s)</p>
        <button
          onClick={() => { setEditing(null); setForm({ title: "", excerpt: "", tag: "Résultat", date: "" }); setShowForm(true); }}
          className="bg-primary hover:bg-primary-dark text-white font-medium px-6 py-2 rounded-xl transition-colors"
        >
          + Nouvel article
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
          <h3 className="font-semibold text-gray-900">{editing ? "Modifier l'article" : "Nouvel article"}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="text" placeholder="Titre" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className="px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
            <input type="text" placeholder="Date (ex: 15 Juillet 2026)" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required className="px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
          </div>
          <select value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value })} className="px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white">
            <option>Résultat</option>
            <option>Transfert</option>
            <option>Titre</option>
            <option>Saison</option>
          </select>
          <textarea placeholder="Résumé de l'article" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} required rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none" />
          <div className="flex gap-3">
            <button type="submit" className="bg-primary hover:bg-primary-dark text-white font-medium px-6 py-2 rounded-xl transition-colors">
              {editing ? "Mettre à jour" : "Publier"}
            </button>
            <button type="button" onClick={() => { setShowForm(false); setEditing(null); }} className="px-6 py-2 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {articles.map((article) => (
          <div key={article.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col sm:flex-row items-start gap-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${tagColors[article.tag] || "bg-gray-100 text-gray-700"}`}>
              {article.tag}
            </span>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900">{article.title}</h4>
              <p className="text-sm text-gray-500 mt-1">{article.excerpt}</p>
              <p className="text-xs text-gray-400 mt-2">{article.date}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => handleEdit(article)} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Modifier</button>
              <button onClick={() => handleDelete(article.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Supprimer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
