// src/components/Header.tsx


function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-white/20 shadow-lg">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Гутлын Хэмжээ Хөрвүүлэгч
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Олон улсын стандартаар хэмжээ хөрвүүлэх
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;