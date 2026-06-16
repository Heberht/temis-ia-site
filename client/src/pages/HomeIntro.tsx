import { useLocation } from "wouter";
import { ArrowRight, Search, Zap, Brain, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemisiaLogoBrand from "@/components/ThemisiaLogoBrand";
import ThemisiaLogoSimple from "@/components/ThemisiaLogoSimple";
import MobileMenu from "@/components/MobileMenu";

export default function HomeIntro() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button onClick={() => setLocation("/")} className="hover:opacity-80 transition">
            <ThemisiaLogoSimple />
          </button>
          <div className="flex gap-3 items-center">
            <Button
              onClick={() => setLocation("/search")}
              variant="outline"
              className="hidden md:inline-flex text-blue-600 border-blue-600 hover:bg-blue-50"
            >
              <Search className="w-4 h-4 mr-2" />
              Pesquisar
            </Button>
            <Button
              onClick={() => setLocation("/app")}
              className="hidden md:inline-flex bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white"
            >
              Plataforma
            </Button>
            <MobileMenu />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Logo and Branding */}
          <div className="flex flex-col items-center lg:items-start space-y-8">
            {/* Logo Sign */}
            <div className="w-full max-w-md flex justify-center">
              <div className="flex flex-col items-center gap-4">
                {/* Logo sem a balança */}
                <div className="w-48 h-48 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center shadow-lg">
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight">
                  Themisia
                </h1>
              </div>
            </div>

            {/* Brand Info */}
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Bem-vindo à <span className="text-blue-600">Themisia</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Sua nova sócia digital para inteligência jurídica de próxima geração
              </p>
            </div>
          </div>

          {/* Right side - Project Overview */}
          <div className="space-y-8">
            <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">O que é Themisia?</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Themisia é uma plataforma de inteligência artificial especializada em análise jurídica. 
                Desenvolvida para advogados modernos, oferece ferramentas avançadas para análise de casos, 
                estratégia processual e elaboração de peças jurídicas com precisão e profundidade.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Combinando tecnologia de IA de ponta com conhecimento jurídico profundo, Themisia se torna 
                sua parceira confiável em cada etapa do processo jurídico, desde a análise inicial até a 
                elaboração final de documentos.
              </p>
            </div>

            {/* Features Overview */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Funcionalidades Principais:</h3>
              <div className="space-y-3">
                <div className="flex gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Análise Adversarial</p>
                    <p className="text-sm text-gray-600">Simule argumentos da parte contrária</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition">
                  <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Brain className="w-5 h-5 text-cyan-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Inteligência Probatória</p>
                    <p className="text-sm text-gray-600">Mapeie provas críticas e lacunas</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Redação Jurídica</p>
                    <p className="text-sm text-gray-600">Elabore peças com retórica avançada</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                onClick={() => setLocation("/search")}
                size="lg"
                className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white flex-1"
              >
                Começar a Pesquisar <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                onClick={() => setLocation("/app")}
                size="lg"
                variant="outline"
                className="border-blue-400 text-blue-600 hover:bg-blue-50 flex-1"
              >
                Acessar Plataforma Completa
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-12 border-t border-gray-200">
          <div className="text-center">
            <p className="text-4xl font-bold text-blue-600 mb-2">5</p>
            <p className="text-gray-600">Módulos Especializados</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-blue-600 mb-2">∞</p>
            <p className="text-gray-600">Possibilidades de Análise</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-blue-600 mb-2">24/7</p>
            <p className="text-gray-600">Disponível Sempre</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-4">Themisia</h3>
              <p className="text-sm">Sua nova sócia digital para inteligência jurídica</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Plataforma</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button onClick={() => setLocation("/search")} className="hover:text-white transition">
                    Pesquisar
                  </button>
                </li>
                <li>
                  <button onClick={() => setLocation("/app")} className="hover:text-white transition">
                    Plataforma Completa
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Sobre
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contato
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacidade
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Termos
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Themisia. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
