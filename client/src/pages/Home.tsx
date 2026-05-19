import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Check, Sun, Leaf, Zap, Globe } from "lucide-react";
import { useState } from "react";

/**
 * Design: Minimalismo Sustentável
 * - Tipografia forte (Poppins para títulos, Inter para corpo)
 * - Paleta: Verde escuro (#1B4332), Laranja (#FF8C42), Branco
 * - Layout assimétrico com espaço em branco generoso
 * - Animações suaves e transições de 300ms
 */

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Sun className="w-8 h-8 text-accent" />
            <span className="text-2xl font-bold text-primary">SolarEnergy</span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#beneficios" className="text-foreground hover:text-primary transition-colors">
              Benefícios
            </a>
            <a href="#processo" className="text-foreground hover:text-primary transition-colors">
              Processo
            </a>
            <a href="#contato" className="text-foreground hover:text-primary transition-colors">
              Contato
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container grid md:grid-cols-2 gap-12 items-center py-20 md:py-32">
          {/* Left: Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-primary leading-tight">
                Energia Solar para seu Futuro
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Reduza suas contas de energia em até 80% com painéis solares de alta eficiência. Investimento inteligente, retorno garantido.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white font-semibold transition-all duration-300 hover:scale-105"
              >
                Solicitar Orçamento
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary/5 font-semibold"
              >
                Saiba Mais
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">10+ anos de experiência</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">500+ clientes satisfeitos</span>
              </div>
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative h-96 md:h-full hidden md:block">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663161527408/ABd9di7eZSCG3AvASSNyvh/hero-solar-panels-VU9ME2nb57WnpyJD6t5P3g.webp"
              alt="Painéis solares em telhado"
              className="w-full h-full object-cover rounded-lg shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
          </div>
        </div>

        {/* Diagonal Divider */}
        <div
          className="absolute bottom-0 left-0 right-0 h-24 bg-secondary"
          style={{
            clipPath: "polygon(0 40%, 100% 0, 100% 100%, 0 100%)",
          }}
        />
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="relative py-20 md:py-32 bg-secondary">
        <div className="container space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-primary">Por que Energia Solar?</h2>
            <p className="text-lg text-muted-foreground">
              Descubra os benefícios que transformarão sua vida e sua carteira
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Zap,
                title: "Reduza suas Contas",
                description: "Economize até 80% em suas contas de energia elétrica mensais",
              },
              {
                icon: Leaf,
                title: "Energia Limpa",
                description: "Contribua para um planeta mais sustentável e limpo",
              },
              {
                icon: Globe,
                title: "Independência Energética",
                description: "Produza sua própria energia e seja independente",
              },
              {
                icon: Sun,
                title: "Valorização do Imóvel",
                description: "Aumente o valor de sua propriedade significativamente",
              },
            ].map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <Card
                  key={idx}
                  className="p-8 border-border hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px] bg-white"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-bold text-primary">{benefit.title}</h3>
                      <p className="text-muted-foreground text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Benefits Image */}
          <div className="mt-12 flex justify-center">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663161527408/ABd9di7eZSCG3AvASSNyvh/benefits-solar-energy-iiUQYaJyX4K2Tmyyx4V9wp.webp"
              alt="Benefícios da energia solar"
              className="max-w-2xl w-full rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="processo" className="py-20 md:py-32 bg-background">
        <div className="container space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-primary">Como Funciona</h2>
            <p className="text-lg text-muted-foreground">
              Processo simples e transparente em 3 etapas
            </p>
          </div>

          {/* Process Image */}
          <div className="flex justify-center">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663161527408/ABd9di7eZSCG3AvASSNyvh/solar-installation-process-mky56Wb2vLZCGKvZt3Mrnd.webp"
              alt="Processo de instalação"
              className="max-w-4xl w-full rounded-lg shadow-lg"
            />
          </div>

          {/* Process Steps */}
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                number: "1",
                title: "Avaliação",
                description: "Analisamos seu imóvel e necessidades energéticas",
              },
              {
                number: "2",
                title: "Instalação",
                description: "Nossos especialistas instalam seu sistema solar",
              },
              {
                number: "3",
                title: "Monitoramento",
                description: "Acompanhamos o desempenho em tempo real",
              },
            ].map((step, idx) => (
              <div key={idx} className="text-center space-y-4">
                <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center mx-auto font-bold text-2xl">
                  {step.number}
                </div>
                <h3 className="font-bold text-primary text-lg">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative py-20 md:py-32 bg-primary text-white overflow-hidden"
        style={{
          backgroundImage:
            "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663161527408/ABd9di7eZSCG3AvASSNyvh/testimonial-background-ioSoaVK56BSv3BfPXgHfSo.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-primary/85" />
        <div className="container relative z-10 text-center space-y-8 max-w-2xl mx-auto">
          <h2 className="text-white">Comece sua Jornada Solar Hoje</h2>
          <p className="text-lg text-white/90">
            Receba uma avaliação gratuita e descubra quanto você pode economizar
          </p>
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-primary font-bold transition-all duration-300 hover:scale-105"
          >
            Solicitar Avaliação Gratuita
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 md:py-32 bg-secondary">
        <div className="container max-w-2xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-primary">Entre em Contato</h2>
            <p className="text-lg text-muted-foreground">
              Preencha o formulário abaixo e nossa equipe entrará em contato em breve
            </p>
          </div>

          <Card className="p-8 bg-white border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Seu Nome"
                  className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  required
                />
                <input
                  type="email"
                  placeholder="Seu Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  required
                />
              </div>

              <input
                type="tel"
                placeholder="Seu Telefone"
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                required
              />

              <textarea
                placeholder="Conte-nos sobre seu imóvel e necessidades"
                rows={4}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
              />

              <Button
                type="submit"
                size="lg"
                className="w-full bg-accent hover:bg-accent/90 text-white font-semibold transition-all duration-300"
              >
                Enviar Solicitação
              </Button>

              {submitted && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center animate-fade-in">
                  ✓ Obrigado! Entraremos em contato em breve.
                </div>
              )}
            </form>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sun className="w-6 h-6" />
                <span className="font-bold text-lg">SolarEnergy</span>
              </div>
              <p className="text-white/70 text-sm">
                Transformando vidas através da energia solar sustentável
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Empresa</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Serviços</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Suporte</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold">Legal</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Segurança</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-white/70 text-sm">
            <p>&copy; 2026 SolarEnergy. Todos os direitos reservados. | Seguro com SSL 256-bit</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
