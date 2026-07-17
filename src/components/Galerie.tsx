"use client";

import { useState } from "react";

const images = [
  { id: 1, alt: "Spike en pleine action", color: "from-orange-400 to-red-500", emoji: "🏐" },
  { id: 2, alt: "Blocage au filet", color: "from-blue-400 to-indigo-500", emoji: "🙌" },
  { id: 3, alt: "Service puissant", color: "from-green-400 to-teal-500", emoji: "💪" },
  { id: 4, alt: "Célébration de l'équipe", color: "from-yellow-400 to-orange-500", emoji: "🎉" },
  { id: 5, alt: "Réception parfaite", color: "from-purple-400 to-pink-500", emoji: "⭐" },
  { id: 6, alt: "Match en salle", color: "from-red-400 to-rose-500", emoji: "🏟️" },
];

export default function Galerie() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="galerie" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Galerie</span>
          <h2 className="mt-2 text-4xl sm:text-5xl font-bold text-gray-900">
            Moments <span className="gradient-text">forts</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Les meilleurs instants capturés sur et en dehors du terrain.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setSelected(selected === img.id ? null : img.id)}
              className={`card-hover relative rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-br ${img.color} flex items-center justify-center group cursor-pointer animate-fade-in-up`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="text-6xl md:text-8xl group-hover:scale-110 transition-transform duration-300">{img.emoji}</span>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white text-sm font-medium">{img.alt}</p>
              </div>
            </button>
          ))}
        </div>

        {selected !== null && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
            <div className="bg-white rounded-2xl p-8 max-w-lg w-full text-center" onClick={(e) => e.stopPropagation()}>
              {(() => {
                const img = images.find((i) => i.id === selected);
                if (!img) return null;
                return (
                  <>
                    <div className={`w-32 h-32 rounded-2xl bg-gradient-to-br ${img.color} flex items-center justify-center mx-auto mb-4`}>
                      <span className="text-6xl">{img.emoji}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{img.alt}</h3>
                    <p className="text-gray-500 mt-2">Photo de la saison 2026</p>
                    <button
                      onClick={() => setSelected(null)}
                      className="mt-6 px-6 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors"
                    >
                      Fermer
                    </button>
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
