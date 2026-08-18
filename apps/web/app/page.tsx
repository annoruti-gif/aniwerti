import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-aniwerti-bg pb-20">
      {/* Header */}
      <header className="bg-aniwerti-card border-b border-aniwerti-accent/20 px-4 py-3 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold">
            🎬 <span className="text-aniwerti-accent">ANIWERTI</span>
          </div>
          <div className="flex gap-4">
            <button className="hover:text-aniwerti-accent transition">🔔</button>
            <button className="hover:text-aniwerti-accent transition">👤</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Continue Watching */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold mb-4">▶️ Продовжити переглядання</h2>
          <div className="bg-aniwerti-card rounded-lg p-4 flex gap-4 hover:bg-aniwerti-card/80 transition cursor-pointer">
            <div className="w-32 h-48 bg-aniwerti-accent/20 rounded flex-shrink-0 animate-pulse"></div>
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-xl font-bold mb-2">One Piece</h3>
              <p className="text-aniwerti-text-secondary mb-4">Серія 1120</p>
              <button className="bg-aniwerti-accent hover:bg-aniwerti-accent-hover px-6 py-2 rounded w-fit transition font-semibold">
                ▶ Продовжити
              </button>
            </div>
          </div>
        </section>

        {/* Popular */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            🔥 <span>Популярне</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-aniwerti-card rounded-lg overflow-hidden hover:shadow-xl hover:shadow-aniwerti-accent/30 transition cursor-pointer group"
              >
                <div className="w-full aspect-[2/3] bg-aniwerti-accent/20 animate-pulse relative group-hover:brightness-110 transition"></div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm line-clamp-2 mb-2">Аніме {i}</h3>
                  <div className="flex items-center justify-between text-xs text-aniwerti-text-secondary">
                    <span>⭐ 8.5</span>
                    <span>2024</span>
                  </div>
                  <div className="text-xs text-aniwerti-text-secondary mt-2">24 серії</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* New Episodes */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            🆕 <span>Нові серії</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-aniwerti-card rounded-lg overflow-hidden hover:shadow-xl hover:shadow-aniwerti-accent/30 transition cursor-pointer group"
              >
                <div className="w-full aspect-[2/3] bg-aniwerti-accent/20 animate-pulse relative group-hover:brightness-110 transition"></div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm line-clamp-2 mb-2">Нове Аніме {i}</h3>
                  <div className="text-xs text-aniwerti-accent font-semibold">Серія 1</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Schedule */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            📅 <span>Розклад випуску серій</span>
          </h2>
          <div className="bg-aniwerti-card rounded-lg p-4 space-y-3">
            {['18:00', '19:30', '21:00'].map((time, i) => (
              <div key={i} className="flex items-center gap-4 p-3 hover:bg-aniwerti-accent/10 rounded transition cursor-pointer">
                <div className="text-lg font-semibold text-aniwerti-accent min-w-16">{time}</div>
                <div className="flex-1">
                  <div className="font-semibold">Аніме {i + 1}</div>
                  <div className="text-sm text-aniwerti-text-secondary">Серія {8 + i}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-aniwerti-card border-t border-aniwerti-accent/20 px-4 py-2">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-2">
          <button className="flex flex-col items-center gap-1 py-2 px-2 rounded text-aniwerti-accent hover:bg-aniwerti-accent/10 transition font-semibold">
            <span className="text-xl">🏠</span>
            <span className="text-xs">Головна</span>
          </button>
          <button className="flex flex-col items-center gap-1 py-2 px-2 rounded hover:bg-aniwerti-accent/10 transition hover:text-aniwerti-accent">
            <span className="text-xl">🔍</span>
            <span className="text-xs">Пошук</span>
          </button>
          <button className="flex flex-col items-center gap-1 py-2 px-2 rounded hover:bg-aniwerti-accent/10 transition hover:text-aniwerti-accent">
            <span className="text-xl">🔖</span>
            <span className="text-xs">Закладки</span>
          </button>
          <button className="flex flex-col items-center gap-1 py-2 px-2 rounded hover:bg-aniwerti-accent/10 transition hover:text-aniwerti-accent">
            <span className="text-xl">👤</span>
            <span className="text-xs">Профіль</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
