import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, CheckCircle2 } from "lucide-react";

/**
 * Design: Landing Page Simulador Solar
 * Estrutura dos 11 pontos:
 * 1. Headline - economia no RJ
 * 2. Subtítulo - análise personalizada
 * 3. Prova/Objeção - veja números antes do vendedor
 * 4. CTA Principal - link Tally
 * 5. Benefícios - o que vai descobrir
 * 6. Para quem é - filtro de cliente
 * 7. Para quem não é - aumenta conversão
 * 8. Autoridade - dados reais
 * 9. Como funciona - 3 passos
 * 10. CTA Final - reforço
 * 11. Frase final - fechamento emocional
 */

export default function Home() {
  const tallyLink = "https://tally.so/r/D40R2b";

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between py-3 md:py-4">
          <div className="text-xl md:text-2xl font-bold text-blue-600">☀️ Simula Seu Solar</div>
          <a href={tallyLink} className="text-xs md:text-sm font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 md:px-4 py-2 rounded">
            Simular
          </a>
        </div>
      </nav>

      {/* 1. HEADLINE */}
      <section className="bg-white py-8 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-4 md:mb-6">
            Descubra quanto sua empresa, condomínio ou imóvel pode economizar com energia solar no RJ — em poucos minutos
          </h1>

          {/* 2. SUBTÍTULO */}
          <p className="text-base md:text-xl text-gray-700 mb-6 md:mb-8 leading-relaxed">
            Receba uma análise personalizada baseada na sua conta de luz e entenda, com números reais, se vale a pena investir em energia solar — sem visita técnica e sem compromisso.
          </p>

          {/* 3. PROVA / QUEBRA DE OBJEÇÃO */}
          <div className="bg-green-50 border-l-4 border-green-400 p-4 md:p-6 mb-6 md:mb-8 rounded">
            <p className="text-sm md:text-base text-gray-800 font-semibold mb-2">
              🧠 A maioria das pessoas só descobre os números reais depois de falar com um vendedor.
            </p>
            <p className="text-sm md:text-base text-gray-700">
              Aqui você vê primeiro se faz sentido — antes de qualquer proposta.
            </p>
          </div>

          {/* 4. CTA PRINCIPAL */}
          <a href={tallyLink} className="inline-block mb-8 md:mb-12 w-full md:w-auto">
            <Button
              size="lg"
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold text-base md:text-lg px-6 md:px-8 py-4 md:py-6 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg"
            >
              QUERO MINHA SIMULAÇÃO GRATUITA
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
        </div>
      </section>

      {/* 5. SEÇÃO DE BENEFÍCIOS */}
      <section className="bg-green-50 py-8 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
            O que você vai descobrir:
          </h2>
          <p className="text-sm md:text-base text-gray-600 mb-6 md:mb-8">Números reais baseados na sua conta de luz</p>

          <div className="space-y-3 md:space-y-4">
            {[
              "Quanto pode economizar por mês",
              "Quanto tempo leva para o sistema se pagar",
              "Se vale a pena no seu caso específico",
              "Como funcionaria o financiamento (sem entrada, quando aplicável)",
              "Quanto você deixa de pagar para a concessionária ao longo dos anos",
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-3 md:gap-4 p-3 md:p-4 bg-white rounded-lg border border-green-200">
                <CheckCircle2 className="w-5 md:w-6 h-5 md:h-6 text-green-600 flex-shrink-0 mt-0.5 md:mt-1" />
                <p className="text-sm md:text-lg text-gray-800 font-medium">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PARA QUEM É */}
      <section className="bg-white py-8 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-8">
            ⚡ Para quem é essa análise
          </h2>

          <p className="text-sm md:text-lg text-gray-700 mb-4 md:mb-6">
            Essa análise é ideal para:
          </p>

          <div className="grid gap-3 md:gap-4 mb-6 md:mb-8">
            {[
              "Empresas com conta de luz acima de R$2.000/mês",
              "Condomínios que querem reduzir custo das áreas comuns",
              "Residências de alto consumo (ar-condicionado, piscina, etc.)",
              "Pessoas que querem decidir com base em números reais",
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 md:p-4 bg-blue-50 rounded-lg border border-blue-200">
                <span className="text-blue-600 font-bold text-lg md:text-xl flex-shrink-0">✓</span>
                <p className="text-sm md:text-lg text-gray-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PARA QUEM NÃO É */}
      <section className="bg-gray-50 py-8 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-8">
            🚫 Para quem NÃO é
          </h2>

          <p className="text-sm md:text-lg text-gray-700 mb-4 md:mb-6">
            Não é para:
          </p>

          <div className="grid gap-3 md:gap-4">
            {[
              "Quem paga menos de R$300 de luz",
              "Quem está só curioso sem intenção de avaliar",
              "Quem não tem acesso à conta de luz",
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 md:p-4 bg-red-50 rounded-lg border border-red-200">
                <span className="text-red-600 font-bold text-lg md:text-xl flex-shrink-0">✕</span>
                <p className="text-sm md:text-lg text-gray-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. AUTORIDADE */}
      <section className="bg-white py-8 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <Card className="p-4 md:p-8 bg-green-50 border-2 border-green-300">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">📊 Por que confiar em nossa análise?</h3>
            <p className="text-sm md:text-lg text-gray-800 leading-relaxed">
              Utilizamos dados reais de consumo e projeção de geração para estimar a economia com precisão antes de qualquer proposta técnica.
            </p>
          </Card>
        </div>
      </section>

      {/* 9. COMO FUNCIONA */}
      <section className="bg-gray-50 py-8 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-8 md:mb-12 text-center">
            🔁 Como funciona
          </h2>

          <div className="space-y-6 md:space-y-8">
            {[
              {
                step: "1",
                title: "Você envia seus dados",
                desc: "Você envia seus dados e, se possível, a conta de luz",
              },
              {
                step: "2",
                title: "Fazemos a análise",
                desc: "Fazemos a análise inicial de economia",
              },
              {
                step: "3",
                title: "Você recebe a proposta",
                desc: "Se fizer sentido, você recebe uma proposta técnica completa com valores e condições",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 md:h-12 w-10 md:w-12 rounded-full bg-orange-500 text-white font-bold text-base md:text-lg">
                    {item.step}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 md:mb-2">{item.title}</h3>
                  <p className="text-sm md:text-lg text-gray-700">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA FINAL */}
      <section className="bg-blue-600 py-8 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-6 leading-tight">
            Descubra agora se você está pagando mais do que deveria na sua conta de luz
          </h2>
          <a href={tallyLink} className="inline-block w-full md:w-auto">
            <Button
              size="lg"
              className="w-full md:w-auto bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold text-base md:text-lg px-6 md:px-8 py-4 md:py-6 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg"
            >
              ACESSAR SIMULADOR
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
        </div>
      </section>

      {/* 11. FRASE FINAL - FECHAMENTO EMOCIONAL */}
      <section className="bg-gray-900 py-8 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <p className="text-xl md:text-3xl font-bold text-white leading-relaxed">
            Com o custo de energia subindo todos os anos, continuar pagando conta cheia virou a opção mais cara.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-50 py-6 md:py-8 border-t border-green-200">
        <div className="container mx-auto px-4 md:px-6 text-center text-gray-600 text-xs md:text-sm">
            <p>&copy; 2026 Simula Seu Solar. Todos os direitos reservados. | Seguro com SSL 256-bit</p>
        </div>
      </footer>
    </div>
  );
}
