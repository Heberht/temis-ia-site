import { useLocation } from "wouter";
import { ArrowRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemisiaLogoSimple from "@/components/ThemisiaLogoSimple";
import MobileMenu from "@/components/MobileMenu";

export default function Planos() {
  const [, setLocation] = useLocation();

  const plans = [
    {
      name: "Freemium",
      price: "Grátis",
      description: "Perfeito para começar",
      badge: "Iniciante",
      badgeColor: "bg-blue-100 text-blue-700",
      features: [
        { name: "Acesso ao site", included: true },
        { name: "2 consultas por mês", included: true },
        { name: "Histórico de conversas", included: false },
        { name: "Exportar em PDF", included: false },
        { name: "Suporte prioritário", included: false },
      ],
      buttonText: "Começar Grátis",
      buttonStyle: "outline",
      cardStyle: "bg-white border-2 border-gray-200 hover:border-blue-400",
      highlighted: false,
    },
    {
      name: "Premium",
      price: "R$ 99",
      description: "Para profissionais ativos",
      badge: "Mais Popular",
      badgeColor: "bg-blue-600 text-white",
      features: [
        { name: "Acesso ao site", included: true },
        { name: "10 consultas por mês", included: true },
        { name: "Histórico de conversas", included: true },
        { name: "Exportar em PDF", included: true },
        { name: "Suporte prioritário", included: false },
      ],
      buttonText: "Assinar Agora",
      buttonStyle: "primary",
      cardStyle: "bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-400 shadow-lg",
      highlighted: true,
    },
    {
      name: "Gold",
      price: "R$ 299",
      description: "Para escritórios e empresas",
      badge: "Premium",
      badgeColor: "bg-amber-100 text-amber-700",
      features: [
        { name: "Acesso ilimitado", included: true },
        { name: "Consultas ilimitadas", included: true },
        { name: "Histórico completo", included: true },
        { name: "Exportar em PDF", included: true },
        { name: "Suporte prioritário", included: true },
      ],
      buttonText: "Assinar Agora",
      buttonStyle: "primary",
      cardStyle: "bg-white border-2 border-gray-200 hover:border-cyan-400",
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setLocation("/")}
              className="flex items-center gap-2 hover:opacity-80 transition"
            >
              <ThemisiaLogoSimple />
              <span className="text-xl font-bold text-blue-600">Themisia</span>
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
                className="text-blue-600 font-medium"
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
            
            <button
              onClick={() => setLocation("/app")}
              className="hidden md:inline-flex bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition duration-300 transform hover:scale-105"
            >
              Acessar Plataforma
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Escolha o Plano Perfeito para Você
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Acesso a análises jurídicas com IA, com diferentes níveis de consultas mensais
          </p>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative group rounded-lg p-8 transition-all duration-300 ${
                  plan.highlighted ? "md:scale-105 md:shadow-2xl" : "hover:shadow-lg"
                } ${plan.cardStyle}`}
              >
                {/* Badge */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className={`px-4 py-1 rounded-full text-sm font-semibold ${plan.badgeColor}`}>
                    {plan.badge}
                  </span>
                </div>

                {/* Plan Header */}
                <div className="mt-4 mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div>
                    <p className={`text-4xl font-bold ${plan.highlighted ? "text-blue-600" : "text-gray-900"}`}>
                      {plan.price}
                    </p>
                    <p className="text-gray-600 text-sm mt-2">por mês</p>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                      )}
                      <span className={feature.included ? "text-gray-700" : "text-gray-500"}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={() => setLocation("/app")}
                  className={`w-full ${
                    plan.buttonStyle === "primary"
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
                      : "border-blue-400 text-blue-600 hover:bg-blue-50"
                  }`}
                  variant={plan.buttonStyle === "outline" ? "outline" : "default"}
                >
                  {plan.buttonText}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
        {/* Floating Chat Button */}
        <button
          onClick={() => setLocation("/app")}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-semibold"
        >
          <span>Começar Análise</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Floating Contact Button */}
        <button
          onClick={() => setLocation("/contato")}
          className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-semibold"
        >
          <span>Fale Conosco</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Perguntas Frequentes
          </h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Posso mudar de plano a qualquer momento?
              </h3>
              <p className="text-gray-600">
                Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. As mudanças entram em vigor no próximo ciclo de cobrança.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Como as consultas são contabilizadas?
              </h3>
              <p className="text-gray-600">
                Cada análise jurídica realizada conta como uma consulta. O contador é resetado no primeiro dia de cada mês.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Há período de teste gratuito?
              </h3>
              <p className="text-gray-600">
                Sim! O plano Freemium oferece acesso completo com 2 consultas por mês, sem necessidade de cartão de crédito.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Qual é a política de reembolso?
              </h3>
              <p className="text-gray-600">
                Oferecemos garantia de satisfação de 30 dias. Se não estiver satisfeito, reembolsaremos 100% do valor pago.
              </p>
            </div>
          </div>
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
