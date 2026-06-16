import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowRight, Zap, Brain, FileText, BarChart3, MessageSquare } from "lucide-react";
import ThemisiaLogoBrand from "@/components/ThemisiaLogoBrand";
import ThemisiaLogoSimple from "@/components/ThemisiaLogoSimple";
import ContactForm from "@/components/ContactForm";
import MobileMenu from "@/components/MobileMenu";

export default function Landing() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Ataque Meu Caso",
      description: "Simula a tese da parte contrária e destrói seus argumentos com análise implacável",
      color: "text-blue-400",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Análise Estratégica",
      description: "Ranking de teses por força persuasiva e viabilidade processual",
      color: "text-blue-500",
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Inteligência Probatória",
      description: "Mapeamento de provas críticas e lacunas probatórias",
      color: "text-cyan-400",
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Redação Jurídica",
      description: "Elaboração de peças processuais com retórica avançada",
      color: "text-green-400",
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "Interrogatório Socrático",
      description: "Interrogação ativa para robustecer a estrutura do caso",
      color: "text-purple-400",
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => setLocation("/")} className="hover:opacity-80 transition">
              <span className="text-xl font-bold text-blue-600">Themisia</span>
            </button>
            
            {/* Navigation Menu */}
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => {
                  // Se já está na página inicial, fazer scroll para a seção de módulos
                  const modulosSection = document.getElementById("modulos");
                  if (modulosSection) {
                    modulosSection.scrollIntoView({ behavior: "smooth" });
                  } else {
                    // Caso contrário, navegar para a página inicial
                    setLocation("/");
                  }
                }}
                className="text-gray-700 font-medium hover:text-blue-600 transition duration-200"
              >
                Themisia
              </button>
              <button
                onClick={() => setLocation("/")}
                className="text-gray-700 font-medium hover:text-blue-600 transition duration-200"
              >
                Inicio
              </button>
              <button
                onClick={() => setLocation("/planos")}
                className="text-gray-700 hover:text-blue-600 transition font-medium"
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
                className="text-gray-700 font-medium hover:text-blue-600 transition duration-200"
              >
                Contato
              </button>
            </nav>
            
            {/* Mobile Menu */}
            <MobileMenu />
            
            <Button
              onClick={() => setLocation("/app")}
              className="hidden md:inline-flex bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition duration-300 transform hover:scale-105"
            >
              Acessar Plataforma <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section with Tech Lines */}
      <section className="relative py-8 lg:py-16 overflow-hidden bg-gradient-to-b from-blue-50 via-white to-blue-50">
        {/* Tech Lines Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Animated SVG with circuit lines */}
          <svg
            className="absolute w-full h-full opacity-10"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Horizontal lines */}
            <line x1="0" y1="100" x2="1200" y2="100" stroke="#1e40af" strokeWidth="2" />
            <line x1="0" y1="300" x2="1200" y2="300" stroke="#60a5fa" strokeWidth="2" />
            <line x1="0" y1="500" x2="1200" y2="500" stroke="#10b981" strokeWidth="2" />
            <line x1="0" y1="700" x2="1200" y2="700" stroke="#1e3a8a" strokeWidth="2" />

            {/* Vertical lines */}
            <line x1="150" y1="0" x2="150" y2="800" stroke="#1e40af" strokeWidth="2" />
            <line x1="400" y1="0" x2="400" y2="800" stroke="#10b981" strokeWidth="2" />
            <line x1="650" y1="0" x2="650" y2="800" stroke="#60a5fa" strokeWidth="2" />
            <line x1="900" y1="0" x2="900" y2="800" stroke="#1e3a8a" strokeWidth="2" />

            {/* Diagonal connecting lines */}
            <line x1="150" y1="100" x2="400" y2="300" stroke="#1e40af" strokeWidth="1.5" opacity="0.6" />
            <line x1="400" y1="300" x2="650" y2="500" stroke="#10b981" strokeWidth="1.5" opacity="0.6" />
            <line x1="650" y1="500" x2="900" y2="700" stroke="#1e3a8a" strokeWidth="1.5" opacity="0.6" />

            {/* Nodes/circles at intersections */}
            <circle cx="150" cy="100" r="4" fill="#1e40af" />
            <circle cx="400" cy="300" r="4" fill="#10b981" />
            <circle cx="650" cy="500" r="4" fill="#60a5fa" />
            <circle cx="900" cy="700" r="4" fill="#1e3a8a" />
            <circle cx="1050" cy="200" r="3" fill="#10b981" opacity="0.7" />
          </svg>

          {/* Gradient overlays */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: "2s" }}></div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left side - Logo */}
            <div className="flex justify-center lg:justify-start pt-0">
              <ThemisiaLogoBrand size="xl" />
            </div>

            {/* Right side - Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  Inteligência Jurídica de <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Próxima Geração</span>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Themis IA é sua nova sócia digital, transformando a forma como advogados analisam, estrategizam e elaboram casos jurídicos. Potenciada por inteligência artificial avançada, oferece análises profundas e recomendações acionáveis.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Planos</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>Análise Adversarial:</strong> Simule argumentos da parte contrária antes do julgamento
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>Estratégia Jurídica:</strong> Ranking de teses por força persuasiva e viabilidade
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>Inteligência Probatória:</strong> Mapeie provas críticas e lacunas em seus casos
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">
                      <strong>Redação Jurídica:</strong> Elabore peças processuais com retórica avançada
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => setLocation("/search")}
                  size="lg"
                  className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all"
                >
                  Pesquisar <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  onClick={() => setLocation("/app")}
                  size="lg"
                  variant="outline"
                  className="border-blue-400 text-blue-600 hover:bg-blue-50"
                >
                  Plataforma Completa <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with Tech Design */}
      <section id="modulos" className="py-20 bg-white border-t-2 border-b-2 border-blue-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              5 Módulos Operacionais <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent" style={{backgroundColor: '#6b9ee1'}}>Especializados</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Cada módulo foi desenvolvido para atender a uma necessidade específica da prática jurídica moderna
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
              >
                {/* Tech corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-10 rounded-full -mr-10 -mt-10 transition-all duration-300"></div>

                <div className={`${feature.color} mb-4 relative z-10`}>{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 relative z-10">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed relative z-10">{feature.description}</p>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 w-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Tech Background */}
      <section className="py-20 relative overflow-hidden">
        {/* Tech background */}
        <div className="absolute inset-0 overflow-hidden">
          <svg
            className="absolute w-full h-full opacity-5"
            viewBox="0 0 1200 400"
            preserveAspectRatio="xMidYMid slice"
          >
            <line x1="0" y1="50" x2="1200" y2="50" stroke="#60a5fa" strokeWidth="2" />
            <line x1="0" y1="150" x2="1200" y2="150" stroke="#06b6d4" strokeWidth="2" />
            <line x1="0" y1="250" x2="1200" y2="250" stroke="#60a5fa" strokeWidth="2" />
            <line x1="0" y1="350" x2="1200" y2="350" stroke="#06b6d4" strokeWidth="2" />

            <line x1="200" y1="0" x2="200" y2="400" stroke="#60a5fa" strokeWidth="2" />
            <line x1="500" y1="0" x2="500" y2="400" stroke="#06b6d4" strokeWidth="2" />
            <line x1="800" y1="0" x2="800" y2="400" stroke="#60a5fa" strokeWidth="2" />
            <line x1="1100" y1="0" x2="1100" y2="400" stroke="#06b6d4" strokeWidth="2" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-white to-cyan-50"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Pronto para transformar sua <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">prática jurídica?</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Acesse Themis IA agora e descubra como inteligência artificial pode potencializar suas análises jurídicas
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => setLocation("/search")}
              size="lg"
              className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all"
            >
              Pesquisar Agora <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              onClick={() => setLocation("/app")}
              size="lg"
              variant="outline"
              className="border-blue-400 text-blue-600 hover:bg-blue-50"
            >
              Plataforma Completa <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Seção de Planos */}
      <section id="planos" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Escolha o Plano Perfeito para Você
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Acesso a análises jurídicas com IA, com diferentes níveis de consultas mensais
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Plano Freemium */}
            <div className="relative group bg-white rounded-lg border-2 border-gray-200 p-8 hover:border-blue-400 transition-all duration-300 hover:shadow-lg">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold">Iniciante</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mt-4 mb-2">Freemium</h3>
              <p className="text-gray-600 mb-6">Perfeito para começar</p>
              <div className="mb-6">
                <p className="text-4xl font-bold text-gray-900">Grátis</p>
                <p className="text-gray-600 text-sm mt-2">por mês</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Acesso ao site</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700"><strong>2 consultas</strong> por mês</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-400 mr-3 mt-1">✗</span>
                  <span className="text-gray-500">Histórico de conversas</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-400 mr-3 mt-1">✗</span>
                  <span className="text-gray-500">Exportar em PDF</span>
                </li>
              </ul>
              <Button
                onClick={() => setLocation("/app")}
                variant="outline"
                className="w-full border-blue-400 text-blue-600 hover:bg-blue-50"
              >
                Começar Grátis
              </Button>
            </div>

            {/* Plano Premium */}
            <div className="relative group bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-400 p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">Mais Popular</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mt-4 mb-2">Premium</h3>
              <p className="text-gray-600 mb-6">Para profissionais ativos</p>
              <div className="mb-6">
                <p className="text-4xl font-bold text-blue-600">R$ 99</p>
                <p className="text-gray-600 text-sm mt-2">por mês</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Acesso ao site</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700"><strong>10 consultas</strong> por mês</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Histórico de conversas</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Exportar em PDF</span>
                </li>
              </ul>
              <Button
                onClick={() => setLocation("/app")}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
              >
                Assinar Agora
              </Button>
            </div>

            {/* Plano Gold */}
            <div className="relative group bg-white rounded-lg border-2 border-gray-200 p-8 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <span className="bg-amber-100 text-amber-700 px-4 py-1 rounded-full text-sm font-semibold">Premium</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mt-4 mb-2">Gold</h3>
              <p className="text-gray-600 mb-6">Para escritórios e empresas</p>
              <div className="mb-6">
                <p className="text-4xl font-bold text-cyan-600">R$ 299</p>
                <p className="text-gray-600 text-sm mt-2">por mês</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700"><strong>Acesso ilimitado</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700"><strong>Consultas ilimitadas</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Histórico completo</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Suporte prioritário</span>
                </li>
              </ul>
              <Button
                onClick={() => setLocation("/app")}
                className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white"
              >
                Assinar Agora
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Contato */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display text-gray-900 mb-4">
              Pronto para transformar sua prática jurídica?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Entre em contato conosco e descubra como Themis IA pode revolucionar a forma como você trabalha.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t-2 border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-4">Themis IA</h3>
              <p className="text-sm">Sua nova sócia digital para inteligência jurídica</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Plataforma</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button onClick={() => setLocation("/app")} className="hover:text-white transition">
                    Acessar
                  </button>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Documentação
                  </a>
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
            <p>&copy; 2026 Themis IA. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
