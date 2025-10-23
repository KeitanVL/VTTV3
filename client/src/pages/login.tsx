import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { 
  Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, Shield, Clock, CheckCircle2
} from "lucide-react";

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { login, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const result = await login(formData.email, formData.password);

      toast({
        title: "✅ Login realizado!",
        description: "Bem-vindo de volta à VittaVerde",
      });

      // Redirect based on targetUrl
      if (result?.targetUrl) {
        setTimeout(() => {
          setLocation(result.targetUrl);
        }, 500);
      }
    } catch (error: any) {
      // Check if it's an email verification error
      if (error.message && error.message.includes("Email não verificado")) {
        toast({
          title: "📧 Email não verificado",
          description: "Verifique sua caixa de entrada para ativar sua conta antes de fazer login.",
          variant: "destructive",
          duration: 6000,
        });
      } else {
        toast({
          title: "❌ Erro no login",
          description: "Email ou senha incorretos. Tente novamente.",
          variant: "destructive",
        });
      }
    }
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Lado Esquerdo - Informações (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 relative overflow-hidden">
        {/* Elementos Flutuantes */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 text-white w-full">
          {/* Logo & Título */}
          <div>
            <Link href="/">
              <div className="flex items-center gap-3 mb-4 group cursor-pointer">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-3xl font-bold">VittaVerde</span>
              </div>
            </Link>
            <p className="text-emerald-50 text-lg max-w-md leading-relaxed">
              Plataforma de <strong>intermediação da importação</strong> de cannabis medicinal no Brasil
            </p>
          </div>

          {/* Features */}
          <div className="space-y-6 my-auto">
            <h2 className="text-4xl font-bold leading-tight mb-8">
              Acesso legal e seguro à<br />cannabis medicinal
            </h2>
            
            <div className="space-y-4">
              {[
                { icon: Shield, text: "100% Legal e Regulamentado pela ANVISA" },
                { icon: CheckCircle2, text: "Prescrição médica especializada" },
                { icon: Clock, text: "Acompanhamento em todas as etapas" }
              ].map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl hover:bg-white/20 transition-all group"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-white font-medium text-lg">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="text-emerald-100 text-sm">
            © 2025 VittaVerde. Todos os direitos reservados.
          </div>
        </div>
      </div>

      {/* Lado Direito - Formulário */}
      <div className="w-full lg:w-1/2 flex items-start lg:items-center justify-center p-6 sm:p-8 pt-12 lg:pt-8 bg-gray-50 relative">
        {/* Mobile Logo - Grande e Centralizada */}
        <div className="lg:hidden absolute top-8 left-0 right-0 flex justify-center">
          <Link href="/">
            <img 
              src="/logo-vittaverde-nova.png" 
              alt="VittaVerde" 
              className="h-32 w-auto"
            />
          </Link>
        </div>

        {/* Formulário */}
        <div className="w-full max-w-md mt-32 lg:mt-0">
          <div className="mb-8 text-center lg:text-left">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              Bem-vindo de volta
            </h1>
            <p className="text-gray-600 text-base lg:text-lg">
              Acesse sua conta para continuar
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 font-medium text-base">
                Email
              </Label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-green-600 transition-colors" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="pl-12 h-14 border-2 border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 rounded-xl text-base transition-all"
                  placeholder="seu@email.com"
                  required
                  data-testid="input-email"
                />
              </div>
            </div>

            {/* Senha */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700 font-medium text-base">
                Senha
              </Label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-green-600 transition-colors" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className="pl-12 pr-12 h-14 border-2 border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 rounded-xl text-base transition-all"
                  placeholder="Digite sua senha"
                  required
                  data-testid="input-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  data-testid="button-toggle-password"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <div className="text-right">
                <Link 
                  href="/esqueci-senha" 
                  className="text-sm text-green-600 hover:text-green-700 font-medium hover:underline transition-all"
                  data-testid="link-forgot-password"
                >
                  Esqueci minha senha
                </Link>
              </div>
            </div>

            {/* Botão de Login */}
            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full h-14 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white text-lg font-semibold rounded-xl shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-300 transform hover:scale-[1.02] transition-all group"
              data-testid="button-login"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Entrando...
                </>
              ) : (
                <>
                  Entrar na plataforma
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-gray-50 text-gray-500">ou</span>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-gray-600">
                Não tem uma conta?{' '}
                <Link 
                  href="/registro" 
                  className="text-green-600 hover:text-green-700 font-semibold hover:underline transition-all" 
                  data-testid="link-register"
                >
                  Criar conta gratuita
                </Link>
              </p>
            </div>

            <div className="text-center">
              <Link 
                href="/" 
                className="text-gray-500 hover:text-gray-700 text-sm font-medium inline-flex items-center gap-2 hover:gap-3 transition-all group" 
                data-testid="link-home"
              >
                <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
                Voltar para home
              </Link>
            </div>
          </div>

          {/* Mobile Features */}
          <div className="lg:hidden mt-12 pt-8 border-t border-gray-200">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Shield, text: "100% Legal" },
                { icon: CheckCircle2, text: "ANVISA" },
                { icon: Clock, text: "Suporte" }
              ].map((feature, index) => (
                <div 
                  key={index} 
                  className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-200"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600 font-medium text-center">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
