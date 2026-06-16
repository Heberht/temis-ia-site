import { useLocation } from "wouter";
import MobileMenu from "@/components/MobileMenu";

export default function Contato() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setLocation("/")}
              className="text-xl font-bold text-blue-600 hover:opacity-80 transition"
            >
              Themisia
            </button>
            {/* Navigation Menu */}
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => setLocation("/")}
                className="text-gray-700 font-medium hover:text-blue-600 transition duration-200"
              >
                Início
              </button>
              <button
                onClick={() => setLocation("/planos")}
                className="text-gray-700 font-medium hover:text-blue-600 transition duration-200"
              >
                Planos
              </button>
              <button
                onClick={() => setLocation("/quem-somos")}
                className="text-gray-700 font-medium hover:text-blue-600 transition duration-200"
              >
                Quem Somos
              </button>
              <button
                onClick={() => setLocation("/contato")}
                className="text-blue-600 font-medium"
              >
                Contato
              </button>
            </nav>
            
            {/* Mobile Menu */}
            <MobileMenu />
            
            <button
              onClick={() => setLocation("/app")}
              className="hidden md:inline-flex bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition duration-300 transform hover:scale-105"
            >
              Acessar Plataforma
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Contato
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Página em desenvolvimento. Em breve você poderá entrar em contato conosco.
          </p>
        </div>
      </main>
    </div>
  );
}
