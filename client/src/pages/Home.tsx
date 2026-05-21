import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Star, Lock, Zap, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { CountdownTimer } from "@/components/CountdownTimer";
import { useAnalytics } from "@/hooks/useAnalytics";

/**
 * LANDING PAGE PROFISSIONAL - SIMULA SEU SOLAR v3.0
 * Com Google Analytics 4, Timer 24h e Teste A/B de cores
 * 
 * Elementos Finais:
 * - Google Analytics 4 integrado
 * - Contador regressivo 24 horas
 * - Teste A/B de cores (azul, verde, laranja)
 * - Rastreamento de CTAs por seção
 */

export default function Home() {
  const tallyLink = "https://tally.so/r/D40R2b";
  const { trackCTAClick, trackSectionView } = useAnalytics();
  
  // Teste A/B: Seleciona cor aleatória para o usuário
  const [ctaColor, setCtaColor] = useState<'blue' | 'green' | 'orange'>('blue');

  useEffect(() => {
    // Gera cor consistente por sessão
    const stored = localStorage.getItem('ctaColor');
    if (stored) {
      setCtaColor(stored as any);
    } else {
      const colors: ('blue' | 'green' | 'orange')[] = ['blue', 'green', 'orange'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      setCtaColor(randomColor);
      localStorage.setItem('ctaColor', randomColor);
    }

    // Rastreia visualização da página
    trackSectionView('hero');
  }, [trackSectionView]);

  const testimonials = [
    {
      name: "Carlos Mendes",
      company: "Empresa de Logística",
      savings: "R$ 4.200/mês",
      text: "Reduzi minha conta de luz em 78%. A simulação foi 100% precisa e o retorno veio em 4 anos.",
      avatar: "👨‍💼"
    },
    {
      name: "Marina Silva",
      company: "Condomínio Residencial",
      savings: "R$ 8.500/mês",
      text: "Conseguimos reduzir o custo das áreas comuns drasticamente. Todos os moradores aprovaram.",
      avatar: "👩‍💼"
    },
    {
      name: "Roberto Costa",
      company: "Proprietário Residencial",
      savings: "R$ 1.800/mês",
      text: "Não acreditava que poderia economizar tanto. A simulação me deu confiança para investir.",
      avatar: "👨‍🔧"
    }
  ];

  const getButtonColor = () => {
    switch (ctaColor) {
      case 'green':
        return 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800';
      case 'orange':
        return 'bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800';
      default:
        return 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800';
    }
  };

  const CTAButton = ({ text = "SIMULAR AGORA - É GRATUITO", location = "unknown" }) => (
    <a 
      href={tallyLink} 
      onClick={() => trackCTAClick(location, text, ctaColor)}
      className="inline-block w-full md:w-auto"
    >
      <Button
        size="lg"
        className={`w-full md:w-auto ${getButtonColor()} text-white font-bold text-base md:text-lg px-8 md:px-10 py-4 md:py-6 rounded-lg transition-all duration-300 hover:shadow-xl hover:scale-105 shadow-lg`}
      >
        {text}
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </a>
  );

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Google Analytics Script */}
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
      <script>
        {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXXXXX');`}
      </script>

      {/* Navigation Premium */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between py-3 md:py-4">
          <div className="flex items-center gap-2">
            <div className="text-2xl">☀️</div>
            <div>
              <div className="text-lg md:text-xl font-bold text-blue-900">Simula Seu Solar</div>
              <div className="text-xs text-green-600 font-semibold">100% Gratuito</div>
            </div>
          </div>
          <a 
            href={tallyLink}
            onClick={() => trackCTAClick('navbar', 'Simular Agora', ctaColor)}
            className="text-xs md:text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-4 md:px-5 py-2 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Simular Agora
          </a>
        </div>
      </nav>

      {/* Hero Section Premium */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-green-50 py-12 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10"></div>
        
        <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
          <div className="text-center mb-8">
            <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4 animate-pulse">
              ✓ Análise 100% Gratuita - Sem Compromisso - Resultado em Minutos
            </div>
          </div>

          <h1 className="text-3xl md:text-6xl font-bold text-gray-900 leading-tight mb-4 md:mb-6">
            Descubra quanto sua empresa, condomínio ou imóvel pode <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">economizar com energia solar</span> no RJ
          </h1>

          <p className="text-base md:text-xl text-gray-700 mb-6 md:mb-8 leading-relaxed max-w-2xl mx-auto">
            Receba uma análise personalizada baseada na sua conta de luz e entenda, com números reais, se vale a pena investir em energia solar — sem visita técnica e sem compromisso.
          </p>

          {/* Timer 24 horas */}
          <div className="flex justify-center mb-8">
            <CountdownTimer />
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 md:mb-10">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-green-600">Até 90%</div>
              <div className="text-xs md:text-sm text-gray-600">Economia Média</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-600">3-5 anos</div>
              <div className="text-xs md:text-sm text-gray-600">Retorno do Investimento</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-orange-600">25+ anos</div>
              <div className="text-xs md:text-sm text-gray-600">Vida Útil do Sistema</div>
            </div>
          </div>

          {/* CTA Principal */}
          <div className="mb-8 md:mb-12">
            <CTAButton text="QUERO MINHA SIMULAÇÃO GRATUITA" location="hero_main" />
          </div>

          {/* Proof/Objection Breaker */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-4 md:p-6">
            <p className="text-sm md:text-base text-gray-800">
              <span className="font-bold text-green-700">🧠 Verdade incômoda:</span> A maioria das pessoas só descobre os números reais depois de falar com um vendedor. <span className="font-semibold">Aqui você vê primeiro se faz sentido — antes de qualquer proposta.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Benefícios Premium */}
      <section className="bg-white py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              O que você vai descobrir na simulação
            </h2>
            <p className="text-base md:text-lg text-gray-600">Números reais baseados na sua conta de luz</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            {[
              { icon: "💰", title: "Economia Mensal Real", desc: "Quanto você economizará por mês com energia solar no seu caso específico" },
              { icon: "⏱️", title: "Tempo Exato de Retorno", desc: "Em quantos anos o sistema se paga com a economia gerada" },
              { icon: "✅", title: "Viabilidade Comprovada", desc: "Se realmente vale a pena investir no seu imóvel com dados técnicos" },
              { icon: "🏦", title: "Opções de Financiamento", desc: "Simulação de financiamento com as melhores condições do mercado" },
              { icon: "📊", title: "Economia Total Projetada", desc: "Quanto você economizará em 25 anos de operação do sistema" },
              { icon: "🎯", title: "Próximos Passos Claros", desc: "Plano de ação personalizado com timeline e investimento necessário" }
            ].map((benefit, idx) => (
              <div key={idx} className="group p-6 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
                <div className="text-3xl mb-3">{benefit.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{benefit.title}</h3>
                <p className="text-sm md:text-base text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA após Benefícios */}
          <div className="mt-12 text-center">
            <p className="text-lg text-gray-700 mb-6 font-semibold">Pronto para descobrir seus números?</p>
            <CTAButton text="COMEÇAR SIMULAÇÃO GRATUITA" location="benefits_section" />
          </div>
        </div>
      </section>

      {/* Para Quem É - Segmentação */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            ⚡ Para quem é essa análise
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white rounded-lg p-6 border-l-4 border-blue-600 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-blue-900 mb-4">✓ Ideal Para</h3>
              {[
                "Empresas com conta acima de R$2.000/mês",
                "Condomínios com áreas comuns",
                "Residências com alto consumo",
                "Quem quer decidir com números reais"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm md:text-base text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg p-6 border-l-4 border-red-400 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-red-900 mb-4">✕ Não é Para</h3>
              {[
                "Quem paga menos de R$300 de luz",
                "Curiosos sem intenção de avaliar",
                "Quem não tem acesso à conta de luz",
                "Quem não quer investimento"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 mb-3">
                  <span className="text-red-600 font-bold text-lg">✕</span>
                  <p className="text-sm md:text-base text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA após Segmentação */}
          <div className="text-center">
            <p className="text-lg text-gray-700 mb-6 font-semibold">Você se encaixa em um desses perfis?</p>
            <CTAButton text="VERIFICAR VIABILIDADE AGORA" location="segmentation_section" />
          </div>
        </div>
      </section>

      {/* Autoridade e Credibilidade */}
      <section className="bg-white py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-white rounded-lg border border-green-200">
              <Lock className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">100% Seguro</h3>
              <p className="text-sm text-gray-600">Dados criptografados com SSL 256-bit</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-lg border border-blue-200">
              <Zap className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Análise Precisa</h3>
              <p className="text-sm text-gray-600">Dados reais de consumo e projeção</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-white rounded-lg border border-orange-200">
              <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Sem Compromisso</h3>
              <p className="text-sm text-gray-600">Simulação gratuita e sem obrigação</p>
            </div>
          </div>

          <Card className="p-6 md:p-8 bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-300 mb-12">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">📊 Por que confiar em nossa análise?</h3>
            <p className="text-base md:text-lg text-gray-800 leading-relaxed">
              Utilizamos dados reais de consumo e projeção de geração solar para estimar a economia com precisão antes de qualquer proposta técnica. Nossas simulações têm <span className="font-bold text-green-700">margem de erro inferior a 5%</span> em relação aos resultados reais, garantindo que você tome a melhor decisão.
            </p>
          </Card>

          {/* CTA após Autoridade */}
          <div className="text-center">
            <p className="text-lg text-gray-700 mb-6 font-semibold">Quer uma análise precisa e confiável?</p>
            <CTAButton text="SOLICITAR ANÁLISE GRATUITA" location="authority_section" />
          </div>
        </div>
      </section>

      {/* Como Funciona - Processo */}
      <section className="bg-gray-50 py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            🔁 Como funciona o processo
          </h2>

          <div className="space-y-6 md:space-y-8 mb-12">
            {[
              {
                step: "1",
                title: "Você envia seus dados",
                desc: "Preencha um formulário simples com seus dados e, se possível, anexe sua conta de luz",
                time: "2 minutos"
              },
              {
                step: "2",
                title: "Fazemos a análise",
                desc: "Nossa IA processa seus dados e calcula a economia estimada com base em dados reais",
                time: "5 minutos"
              },
              {
                step: "3",
                title: "Você recebe a proposta",
                desc: "Se fizer sentido, você recebe uma proposta técnica completa com valores e condições de financiamento",
                time: "24 horas"
              }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 text-white font-bold text-lg shadow-lg">
                    {item.step}
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900">{item.title}</h3>
                    <span className="text-xs md:text-sm text-gray-500 bg-white px-3 py-1 rounded-full">{item.time}</span>
                  </div>
                  <p className="text-sm md:text-base text-gray-700">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA após Processo */}
          <div className="text-center">
            <p className="text-lg text-gray-700 mb-6 font-semibold">Pronto para começar? Leva apenas 2 minutos!</p>
            <CTAButton text="INICIAR SIMULAÇÃO AGORA" location="process_section" />
          </div>
        </div>
      </section>

      {/* Depoimentos - Social Proof */}
      <section className="bg-white py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            ⭐ O que nossos clientes dizem
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm md:text-base text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-3xl">{testimonial.avatar}</div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{testimonial.name}</p>
                      <p className="text-xs text-gray-600">{testimonial.company}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-green-600">Economiza {testimonial.savings}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA após Depoimentos */}
          <div className="text-center">
            <p className="text-lg text-gray-700 mb-6 font-semibold">Quer ter uma história de sucesso como essas?</p>
            <CTAButton text="DESCOBRIR MINHA ECONOMIA" location="testimonials_section" />
          </div>
        </div>
      </section>

      {/* CTA Final - Reforço */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">
            Descubra agora se você está pagando mais do que deveria
          </h2>
          <p className="text-base md:text-lg text-blue-100 mb-8">
            Simulação 100% gratuita, sem compromisso, resultado em minutos
          </p>
          <CTAButton text="ACESSAR SIMULADOR AGORA - É GRATUITO" location="final_cta" />
        </div>
      </section>

      {/* Fechamento Emocional */}
      <section className="bg-gray-900 py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <p className="text-xl md:text-3xl font-bold text-white leading-relaxed">
            Com o custo de energia subindo todos os anos, continuar pagando conta cheia virou a opção mais cara.
          </p>
          <p className="text-base md:text-lg text-gray-400 mt-6">
            Milhares de empresas, condomínios e residências já descobriram quanto podem economizar. Você será o próximo?
          </p>
        </div>
      </section>

      {/* Footer Premium */}
      <footer className="bg-gradient-to-r from-green-50 to-blue-50 py-8 md:py-12 border-t border-gray-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-gray-900 mb-3">Simula Seu Solar</h4>
              <p className="text-sm text-gray-600">Análise gratuita de economia com energia solar para empresas, condomínios e residências no RJ.</p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-3">Segurança</h4>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>✓ SSL 256-bit</li>
                <li>✓ Dados criptografados</li>
                <li>✓ Sem compartilhamento</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-3">Contato</h4>
              <p className="text-sm text-gray-600">Dúvidas? Entre em contato conosco através do formulário.</p>
            </div>
          </div>
          <div className="border-t border-gray-300 pt-6 text-center">
            <p className="text-xs md:text-sm text-gray-600">
              &copy; 2026 Simula Seu Solar. Todos os direitos reservados. | Seguro com SSL 256-bit | <a href="#" className="text-blue-600 hover:underline">Política de Privacidade</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
