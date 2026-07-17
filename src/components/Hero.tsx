export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl animate-float delay-200" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent rounded-full blur-3xl animate-float delay-400" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-primary text-sm font-medium">Saison 2026 en cours</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Rejoins la{" "}
              <span className="gradient-text">passion</span>
              <br />
              du volleyball
            </h1>

            <p className="text-lg text-gray-400 max-w-lg">
              Suivez nos joueurs, découvrez les meilleurs moments et fait partie d&apos;une communauté de fans passionnés.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#equipe"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 animate-pulse-glow"
              >
                Découvrir l&apos;équipe
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#matchs"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-all duration-300"
              >
                Prochains matchs
              </a>
            </div>

            <div className="flex gap-12 pt-4">
              <div>
                <div className="text-3xl font-bold text-white">15+</div>
                <div className="text-sm text-gray-500">Joueurs</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">24</div>
                <div className="text-sm text-gray-500">Matchs joués</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">85%</div>
                <div className="text-sm text-gray-500">Victoires</div>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center animate-fade-in-up delay-200">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full animate-pulse-glow" />
              <div className="absolute inset-2 bg-gray-900 rounded-full flex items-center justify-center">
                <span className="text-[140px] lg:text-[180px] animate-float">🏐</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
