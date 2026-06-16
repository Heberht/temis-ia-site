import { useLocation } from "wouter";
import { useState } from "react";
import { ArrowRight, Zap, Shield, Brain, Heart, Lightbulb, Users, ChevronDown } from "lucide-react";
import MobileMenu from "@/components/MobileMenu";

export default function QuemSomos() {
  const [, setLocation] = useLocation();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Como a Themisia garante a confidencialidade dos meus casos?",
      answer: "Utilizamos criptografia de ponta a ponta em todos os dados. Suas conversas são armazenadas de forma segura e nunca são compartilhadas com terceiros. Você tem controle total sobre seus dados e pode deletá-los a qualquer momento.",
    },
    {
      question: "Qual é a diferença entre os 5 modos de análise?",
      answer: "Cada modo oferece uma perspectiva diferente: Análise Adversarial simula argumentos contrários, Estratégia Jurídica ranking teses por força, Inteligência Probatória mapeia provas, Redação Jurídica elabora peças, e Interrogatório Socrático questiona sua estrutura.",
    },
    {
      question: "Posso exportar minhas análises?",
      answer: "Sim! Todas as conversas podem ser exportadas em formato PDF profissional. Você pode compartilhar com colegas ou arquivar para referência futura.",
    },
    {
      question: "A Themisia substitui um advogado?",
      answer: "Não. Themisia é uma ferramenta de suporte para advogados. Ela fornece análises, estratégias e insights, mas decisões finais devem ser tomadas por profissionais qualificados.",
    },
    {
      question: "Como funciona o plano Freemium?",
      answer: "O plano Freemium oferece acesso ao site e 2 consultas por mês. É ideal para advogados que desejam conhecer a plataforma antes de investir em planos pagos.",
    },
    {
      question: "Posso fazer upgrade de plano a qualquer momento?",
      answer: "Sim! Você pode fazer upgrade ou downgrade de plano a qualquer momento. Alterações entram em vigor imediatamente e ajustamos o valor proporcional.",
    },
    {
      question: "A plataforma está disponível em dispositivos móveis?",
      answer: "Sim, Themisia é totalmente responsiva e funciona em smartphones e tablets. Você pode acessar suas análises de qualquer lugar.",
    },
    {
      question: "Como a IA é treinada para jurisprudência brasileira?",
      answer: "Nossa IA é treinada com jurisprudência consolidada, legislação brasileira atualizada e boas práticas jurídicas. Atualizamos constantemente com novas decisões e mudanças legislativas.",
    },
  ];

  const values = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Excelência Jurídica",
      description: "Padrões rigorosos de análise e recomendações baseadas em jurisprudência consolidada",
      color: "text-blue-500",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Segurança e Confidencialidade",
      description: "Proteção total dos dados dos usuários com criptografia de ponta a ponta",
      color: "text-cyan-500",
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Inovação Contínua",
      description: "Atualização constante com as últimas jurisprudências e mudanças legislativas",
      color: "text-purple-500",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Ética e Integridade",
      description: "Compromisso com práticas éticas e transparência em todas as operações",
      color: "text-red-500",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Acessibilidade",
      description: "Democratização da inteligência jurídica para advogados de todos os portes",
      color: "text-yellow-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Colaboração",
      description: "Parceria genuína com profissionais jurídicos para aprimorar soluções",
      color: "text-green-500",
    },
  ];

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
                className="text-blue-600 font-medium"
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
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Quem Somos
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transformando a prática jurídica através da inteligência artificial responsável e ética
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Nossa Missão
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  A Themisia foi criada com uma visão clara: democratizar o acesso à inteligência jurídica de alta qualidade. Acreditamos que todo advogado, independentemente do tamanho de seu escritório ou especialidade, merece ferramentas poderosas para análise, estratégia e elaboração de casos.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-lg border border-blue-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Visão</h3>
                <p className="text-gray-700">
                  Ser a inteligência artificial jurídica mais confiável e inovadora do Brasil, reconhecida por sua excelência, ética e impacto positivo na profissão jurídica.
                </p>
              </div>
            </div>

            {/* Right Visual */}
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg p-12 flex items-center justify-center min-h-96">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mb-6">
                  <Zap className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Themisia</h3>
                <p className="text-gray-600 mt-2">Sua Sócia Digital Jurídica</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nossos Valores
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Princípios que guiam cada decisão e desenvolvimento na Themisia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="p-8 bg-white rounded-lg border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 group"
              >
                <div className={`${value.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Por Que Escolher Themisia
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Diferenças que fazem a diferença na sua prática jurídica
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                  <span className="text-lg font-bold">✓</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Análise Profunda e Contextualizada
                </h3>
                <p className="text-gray-600">
                  Compreensão completa do contexto jurídico, legislativo e jurisprudencial de cada caso
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-cyan-500 text-white">
                  <span className="text-lg font-bold">✓</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Múltiplas Perspectivas
                </h3>
                <p className="text-gray-600">
                  5 modos especializados para análise adversarial, estratégica, probatória, redação e socrática
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-500 text-white">
                  <span className="text-lg font-bold">✓</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Histórico de Conversas
                </h3>
                <p className="text-gray-600">
                  Acesso completo a todas as suas análises anteriores para continuidade e referência
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white">
                  <span className="text-lg font-bold">✓</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Exportação em PDF
                </h3>
                <p className="text-gray-600">
                  Compartilhe e arquive suas análises em formato profissional e facilmente acessível
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-lg text-gray-600">
              Tire suas dúvidas sobre a Themisia
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-gray-200 rounded-lg overflow-hidden hover:border-blue-400 transition-colors duration-300"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className="text-lg font-semibold text-gray-900 text-left">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-blue-600 flex-shrink-0 transition-transform duration-300 ${
                      expandedFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedFaq === idx && (
                  <div className="px-6 py-4 bg-gradient-to-br from-blue-50 to-cyan-50 border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Pronto para Transformar Sua Prática Jurídica?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Junte-se a centenas de advogados que já confiam na Themisia para análises jurídicas avançadas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setLocation("/app")}
              className="flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105"
            >
              Começar Agora <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => setLocation("/planos")}
              className="flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-300"
            >
              Ver Planos <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-4">Themisia</h3>
              <p className="text-sm">Sua nova sócia digital jurídica</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setLocation("/app")} className="hover:text-white transition">Plataforma</button></li>
                <li><button onClick={() => setLocation("/planos")} className="hover:text-white transition">Planos</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setLocation("/quem-somos")} className="hover:text-white transition">Sobre</button></li>
                <li><button onClick={() => setLocation("/contato")} className="hover:text-white transition">Contato</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition">Termos</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 Themisia. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
