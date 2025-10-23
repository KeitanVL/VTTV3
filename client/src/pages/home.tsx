import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { useAuth } from "@/hooks/useAuth";
import { 
  Heart, 
  Shield, 
  CheckCircle, 
  Calendar,
  ArrowRight,
  Stethoscope,
  FileText,
  Building2,
  Truck,
  Play,
  ChevronRight,
  Zap,
  Users,
  Award,
  Leaf
} from "lucide-react";

export default function HomePage() {
  // All hooks must be called unconditionally at the top level
  const [activeStep, setActiveStep] = useState(0);
  const [, setLocation] = useLocation();
  const { user, isLoggedIn, isLoading } = useAuth();

  // useEffect for redirect - single, well-defined effect
  useEffect(() => {
    if (isLoggedIn && user?.role) {
      const roleRoutes = {
        admin: "/admin",
        doctor: "/medico", 
        consultant: "/comercial",
        patient: "/bem-estar",
        client: "/bem-estar"
      };
      
      const targetRoute = roleRoutes[user.role as keyof typeof roleRoutes];
      if (targetRoute) {
        setLocation(targetRoute);
      }
    }
  }, [isLoggedIn, user?.role, setLocation]);

  // useEffect for activeStep animation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Show loading state while auth is being determined
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  const getBenefitClasses = (index: number) => {
    const colors = [
      'hover:border-emerald-300 hover:bg-emerald-50',
      'hover:border-green-300 hover:bg-green-50', 
      'hover:border-teal-300 hover:bg-teal-50',
      'hover:border-lime-300 hover:bg-lime-50'
    ];
    return colors[index] || colors[0];
  };

  const getBenefitIconClasses = (index: number) => {
    const colors = [
      'bg-gradient-to-br from-emerald-400 to-emerald-600',
      'bg-gradient-to-br from-green-400 to-green-600',
      'bg-gradient-to-br from-teal-400 to-teal-600', 
      'bg-gradient-to-br from-lime-400 to-lime-600'
    ];
    return colors[index] || colors[0];
  };

  const getStepClasses = (stepIndex: number) => {
    if (activeStep === stepIndex) {
      const activeColors = [
        'bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-2xl scale-110',
        'bg-gradient-to-br from-green-400 to-green-600 text-white shadow-2xl scale-110',
        'bg-gradient-to-br from-teal-400 to-teal-600 text-white shadow-2xl scale-110',
        'bg-gradient-to-br from-lime-400 to-lime-600 text-white shadow-2xl scale-110'
      ];
      return activeColors[stepIndex];
    }
    return 'bg-white text-gray-700 hover:bg-gray-50 shadow-lg hover:shadow-xl';
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section - Verde Suave e Saudável */}
      <section className="relative pt-18 sm:pt-20 pb-6 sm:pb-10 overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        {/* Full-bleed background image with gradient overlay - Mobile first */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-100/80 via-emerald-100/60 to-teal-100/40 sm:backdrop-blur-[1px]"></div>
        
        {/* Elementos Decorativos Interativos */}
        <div className="hidden sm:block absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-green-200/40 to-emerald-200/40 rounded-full opacity-60 animate-pulse hover:scale-110 transition-transform cursor-pointer"></div>
        <div className="hidden md:block absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-r from-teal-200/30 to-green-200/30 rounded-full opacity-50 animate-bounce hover:animate-spin transition-all cursor-pointer"></div>
        <div className="hidden lg:block absolute top-1/2 left-1/4 w-20 h-20 bg-gradient-to-r from-emerald-300/20 to-green-300/20 rounded-full animate-float"></div>
        
        {/* MOBILE HERO - Responsivo e Equilibrado */}
        <div className="sm:hidden relative mx-auto px-6 py-10 text-center">
          {/* Título Mobile - Proporcional */}
          <h1 className="text-[2rem] font-bold mb-5 leading-tight">
            <span className="text-gray-900 block mb-1">
              Transforme sua Vida com
            </span>
            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent text-[1.75rem] block">
              Cannabis Medicinal
            </span>
          </h1>
          
          {/* Descrição Mobile - Legível */}
          <p className="text-gray-700 text-base mb-8 leading-relaxed font-medium px-2">
            Intermediação da importação de produtos CBD com autorização ANVISA e prescrição médica especializada
          </p>
          
          {/* CTAs Mobile - Proporcionais e Touch-Friendly */}
          <div className="space-y-3 px-3">
            {isLoggedIn ? (
              <Link href="/paciente/consulta" className="block">
                <Button variant="secondary" className="w-full !bg-gradient-to-r !from-green-600 !to-emerald-600 !text-white py-4 text-lg font-bold rounded-xl shadow-xl border-0 hover:shadow-2xl active:scale-[0.98] transition-all">
                  <Calendar className="w-6 h-6 mr-2" />
                  Acessar Área do Paciente
                </Button>
              </Link>
            ) : (
              <Link href="/registro" className="block">
                <Button variant="secondary" className="w-full !bg-gradient-to-r !from-green-600 !to-emerald-600 !text-white py-4 text-lg font-bold rounded-xl shadow-xl border-0 hover:shadow-2xl active:scale-[0.98] transition-all">
                  <Calendar className="w-6 h-6 mr-2" />
                  Iniciar Minha Jornada
                </Button>
              </Link>
            )}
            <Link href="/anvisa" className="block">
              <Button variant="outline" className="w-full border-2 border-green-600 text-green-600 py-3.5 text-base font-semibold rounded-xl hover:bg-green-50 active:scale-[0.98] transition-all shadow-md">
                <Users className="w-6 h-6 mr-2" />
                Rastrear Minha Autorização
              </Button>
            </Link>
          </div>
          
        </div>
        
        {/* DESKTOP HERO - Estrutura Original Mantida */}
        <div className="hidden sm:block relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            
            {/* Título com Gradiente */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8 leading-tight hover:scale-105 transition-transform cursor-default">
              <span className="text-gray-800">
                Transforme sua Vida com
              </span>
              <br />
              <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent text-xl sm:text-2xl md:text-3xl lg:text-5xl xl:text-6xl animate-pulse">
                Cannabis Medicinal
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed hover:text-green-700 transition-colors px-4">
              Intermediação da importação de produtos CBD com autorização ANVISA e prescrição médica especializada
              <br />
              <strong className="text-green-700">Seguro, legal e regulamentado</strong>
            </p>
            
            {/* CTA Interativo - Mobile Optimized */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-12 sm:mb-16 px-4">
              {isLoggedIn ? (
                <Link href="/paciente/consulta">
                  <Button variant="secondary" className="group !bg-gradient-to-r !from-green-600 !to-emerald-600 hover:!from-green-700 hover:!to-emerald-700 !text-white w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-5 text-base sm:text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1 transition-all border-0">
                    <Calendar className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
                    Acessar Área do Paciente
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </Link>
              ) : (
                <Link href="/registro">
                  <Button variant="secondary" className="group !bg-gradient-to-r !from-green-600 !to-emerald-600 hover:!from-green-700 hover:!to-emerald-700 !text-white w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-5 text-base sm:text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1 transition-all border-0">
                    <Calendar className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
                    Iniciar Minha Jornada
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </Link>
              )}
              <Link href="/anvisa">
                <Button variant="outline" className="border-2 border-green-600 text-green-600 hover:bg-green-50 hover:border-green-700 w-full sm:w-auto px-6 sm:px-10 py-3 sm:py-5 text-base sm:text-lg rounded-2xl font-semibold group transform hover:scale-105 hover:-translate-y-1 transition-all">
                  <Shield className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
                  Rastrear Minha Autorização
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
            </div>
            
          </div>
        </div>
      </section>

      {/* Benefícios Interativos */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Como Podemos Ajudar
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Tratamentos especializados com cannabis medicinal
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { icon: Heart, title: "Ansiedade e Depressão", desc: "Alívio natural para transtornos de ansiedade e depressão", href: "/login" },
              { icon: Leaf, title: "Dores Crônicas", desc: "Controle efetivo da dor sem dependência", href: "/login" },
              { icon: Shield, title: "Distúrbios do Sono", desc: "Recupere seu sono reparador", href: "/login" },
              { icon: Zap, title: "Epilepsia", desc: "Redução comprovada de crises epilépticas", href: "/login" }
            ].map((benefit, index) => (
              <Link key={index} href={benefit.href}>
                <div
                  className={`group cursor-pointer p-5 md:p-8 rounded-2xl md:rounded-3xl border-2 border-gray-100 ${getBenefitClasses(index)} bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300 h-full min-h-[200px] md:min-h-[280px] flex flex-col`}
                  data-testid={`card-benefit-${index}`}
                >
                  <div className={`w-12 h-12 md:w-16 md:h-16 ${getBenefitIconClasses(index)} rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:rotate-12 transition-transform shadow-lg`}>
                    <benefit.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  
                  <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-sm md:text-base text-gray-600 group-hover:text-gray-700 transition-colors mb-3 md:mb-4 flex-grow">
                    {benefit.desc}
                  </p>
                  
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 mt-auto">
                    <div className="inline-flex items-center text-green-600 font-semibold text-xs md:text-sm">
                      Saiba Mais <ChevronRight className="w-3 h-3 md:w-4 md:h-4 ml-1" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Processo - Simples Mobile, Interativo Desktop */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16 lg:mb-20">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-6">
              <span className="text-green-600">Como Funciona</span> Nossa Jornada
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Do primeiro contato até a entrega em sua casa, você é acompanhado em cada etapa
            </p>
          </div>
          
          {/* MOBILE - Steps Simples e Claros */}
          <div className="lg:hidden space-y-4">
            {[
              { icon: Stethoscope, title: "1. Consulta Médica", desc: "Avaliação completa com médico especializado" },
              { icon: FileText, title: "2. Prescrição", desc: "Receita personalizada para seu tratamento" },
              { icon: Building2, title: "3. Autorização ANVISA", desc: "Processo legal de importação" },
              { icon: Truck, title: "4. Entrega", desc: "Produto chega na sua casa com segurança" }
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-green-600"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* DESKTOP - Steps Interativos */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-8">
            {[
              { icon: Stethoscope, title: "Consulta Médica", desc: "Avaliação completa com médico especializado", time: "24h" },
              { icon: FileText, title: "Prescrição", desc: "Receita personalizada para seu tratamento", time: "Imediato" },
              { icon: Building2, title: "Autorização ANVISA", desc: "Processo legal de importação", time: "15-30 dias" },
              { icon: Truck, title: "Entrega", desc: "Produto chega na sua casa com segurança", time: "7-15 dias" }
            ].map((step, index) => (
              <div
                key={index}
                className={`group cursor-pointer text-center p-8 rounded-3xl transition-all duration-500 ${getStepClasses(index)}`}
                onClick={() => setActiveStep(index)}
              >
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all ${
                  activeStep === index 
                    ? 'bg-white/40' 
                    : 'bg-green-100 group-hover:bg-green-200'
                }`}>
                  <step.icon className={`w-10 h-10 ${
                    activeStep === index ? 'text-white' : 'text-green-600'
                  }`} />
                </div>
                
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-sm ${
                  activeStep === index 
                    ? 'bg-white text-green-600' 
                    : 'bg-green-600 text-white'
                }`}>
                  {index + 1}
                </div>
                
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className={`text-sm ${activeStep === index ? 'text-white/90' : 'text-gray-600'}`}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
          
          {/* Progress Bar - Desktop Only */}
          <div className="hidden lg:flex justify-center mt-12">
            <div className="flex items-center gap-2">
              {[0, 1, 2, 3].map((step, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                    activeStep === index ? 'bg-green-600 scale-150' : 'bg-gray-300 hover:bg-green-400'
                  }`}
                  onClick={() => setActiveStep(index)}
                />
              ))}
            </div>
          </div>
          
          {/* CTA Central */}
          <div className="text-center mt-16">
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl max-w-2xl mx-auto border border-green-100">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                Pronto para Começar seu Tratamento?
              </h3>
              <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg">
                Agende sua consulta agora e dê o primeiro passo para uma vida com mais qualidade
              </p>
              <Link href="/registro">
                <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-12 py-4 text-lg font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all group">
                  <Calendar className="w-6 h-6 mr-3" />
                  Iniciar Minha Jornada
                  <Zap className="w-5 h-5 ml-3 group-hover:animate-pulse" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Por que VittaVerde - Seção Confiança */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Conteúdo Principal */}
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-6">
                <Leaf className="w-4 h-4 mr-2" />
                Saúde e Bem-Estar
              </div>
              
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-8">
                Por que Escolher a VittaVerde?
              </h2>
              
              <div className="space-y-6 text-base sm:text-lg text-gray-700 leading-relaxed">
                <p>
                  <strong className="text-green-700">Sabemos como é importante</strong> encontrar segurança e confiança na hora de cuidar da sua saúde com canabidiol no Brasil. 
                  Por isso, criamos um espaço <span className="text-green-600 font-semibold">dedicado ao seu bem-estar, completo e transparente.</span>
                </p>
                
                <p>
                  Aqui você encontra variedade de produtos terapêuticos, diferentes opções para seu tratamento, sempre com 
                  <strong className="text-green-700"> qualidade farmacêutica garantida</strong> e acompanhamento médico especializado 
                  para sua jornada de <span className="text-green-600 font-semibold">saúde e qualidade de vida</span>.
                </p>
                
                <p>
                  Oferecemos <strong className="text-green-700">cuidado médico humanizado</strong>: consultas com profissionais qualificados que entendem suas necessidades, 
                  prescrições personalizadas para seu caso e suporte completo para que você tenha <span className="text-green-600 font-semibold">acesso legal e seguro</span> 
                  ao seu tratamento, sem complicações.
                </p>
                
                <p>
                  Na VittaVerde, priorizamos seu <strong className="text-green-700">bem-estar integral</strong>: condições facilitadas para seu tratamento, 
                  suporte humano em cada etapa e a <strong className="text-green-700">tranquilidade de uma equipe experiente</strong> 
                  que cuida de tudo para que você foque apenas em sua recuperação.
                </p>
              </div>
              
              {/* Compromisso com Saúde */}
              <div className="mt-10 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-100">
                <div className="flex items-center text-green-700 mb-3">
                  <Heart className="w-5 h-5 mr-2" />
                  <span className="font-semibold">Compromisso com sua Saúde</span>
                </div>
                <p className="text-sm text-gray-600">
                  Milhares de brasileiros já <strong>transformaram suas vidas</strong> com tratamentos seguros e regulamentados. 
                  Nossa missão é garantir que você tenha <strong>acesso digno à saúde</strong> e ao bem-estar que merece, 
                  com todo suporte necessário para sua jornada terapêutica.
                </p>
              </div>
            </div>
            
            {/* Métricas de Bem-Estar */}
            <div className="grid grid-cols-2 gap-6">
              
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-8 rounded-3xl text-white text-center transform hover:scale-105 transition-all cursor-pointer group">
                <div className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform">24h</div>
                <div className="text-green-100 text-sm font-medium">Suporte</div>
                <div className="text-xs text-green-200 mt-1">Sempre disponível</div>
              </div>
              
              <div className="bg-white border-2 border-green-200 p-8 rounded-3xl text-center transform hover:scale-105 transition-all cursor-pointer group hover:border-green-300">
                <div className="text-4xl font-bold text-green-600 mb-2 group-hover:scale-110 transition-transform">100%</div>
                <div className="text-gray-600 text-sm font-medium">Segurança</div>
                <div className="text-xs text-green-600 mt-1">Qualidade garantida</div>
              </div>
              
              <div className="bg-white border-2 border-green-200 p-8 rounded-3xl text-center transform hover:scale-105 transition-all cursor-pointer group hover:border-green-300">
                <div className="text-4xl font-bold text-green-600 mb-2 group-hover:scale-110 transition-transform">Tudo</div>
                <div className="text-gray-600 text-sm font-medium">Tudo Integrado</div>
                <div className="text-xs text-green-600 mt-1">em um só lugar</div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-8 rounded-3xl text-white text-center transform hover:scale-105 transition-all cursor-pointer group">
                <div className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform">Zero</div>
                <div className="text-blue-100 text-sm font-medium">Complicação</div>
                <div className="text-xs text-blue-200 mt-1">Fazemos tudo por você</div>
              </div>
              
            </div>
          </div>
          
          {/* CTA Seção */}
          <div className="text-center mt-16">
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <Link href="/registro">
                <Button variant="secondary" className="group !bg-gradient-to-r !from-green-600 !to-emerald-600 hover:!from-green-700 hover:!to-emerald-700 !text-white hover:!text-white px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all border-0">
                  <Stethoscope className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                  Iniciar Jornada
                  <ChevronRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              
              <Link href="/como-funciona">
                <Button variant="outline" className="border-2 border-green-600 text-green-600 hover:bg-green-50 px-8 py-4 text-lg font-semibold rounded-2xl group">
                  <FileText className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                  Conhecer o Processo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final Interativo */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-green-900 opacity-20"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 sm:mb-6">
            Pronto para Transformar sua Vida?
          </h2>
          
          <p className="text-base sm:text-lg lg:text-xl text-green-100 mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
            Inicie seu tratamento com cannabis medicinal de forma legal, segura e acompanhada por especialistas
          </p>
          
          <div className="flex justify-center mb-8 sm:mb-12">
            <Link href="/registro">
              <Button className="bg-white text-green-600 hover:bg-green-50 px-8 sm:px-12 py-4 sm:py-5 text-lg sm:text-xl font-bold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all group">
                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                Começar Agora
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 ml-2 sm:ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </div>
          
          <div className="flex justify-center items-center gap-4 sm:gap-8 text-green-200 text-xs sm:text-sm flex-wrap px-4">
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
              Médicos CFM
            </div>
            <div className="flex items-center">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
              Regulado ANVISA
            </div>
            <div className="flex items-center">
              <Award className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
              100% Legal
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Bottom CTA Bar - Mobile Only - REDESIGNED */}
      <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden" data-testid="sticky-cta-mobile">
        {/* Gradient background with blur */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/95 to-transparent backdrop-blur-xl"></div>
        
        {/* Shadow top border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-200 to-transparent"></div>
        
        <div className="relative px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]">
          <div className="flex gap-2">
            {isLoggedIn ? (
              <Link href="/paciente/consulta" className="flex-1">
                <Button className="w-full h-14 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-green-200 active:scale-95 transition-all">
                  <Calendar className="w-5 h-5 mr-2" />
                  Minha Área
                </Button>
              </Link>
            ) : (
              <Link href="/registro" className="flex-1">
                <Button className="w-full h-14 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-green-200 active:scale-95 transition-all">
                  <Calendar className="w-5 h-5 mr-2" />
                  Começar Agora
                </Button>
              </Link>
            )}
            <a 
              href="https://wa.me/5541984020678" 
              
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-shrink-0"
            >
              <Button className="h-14 w-14 bg-gradient-to-br from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-2xl shadow-lg shadow-green-200 active:scale-95 transition-all p-0 flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.088z"/>
                </svg>
              </Button>
            </a>
          </div>
        </div>
      </div>

      <Footer />
      
      {/* Add bottom padding to prevent sticky CTA from covering content on mobile */}
<div className="h-24 sm:h-0"></div>
    </div>
  );
}
