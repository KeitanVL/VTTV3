import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Eye, EyeOff, UserPlus, Shield, Check, X, 
  Lock, Mail, User, Phone, Leaf, CheckCircle2, 
  AlertTriangle, ArrowRight 
} from "lucide-react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";

export default function RegisterPage() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordValue, setPasswordValue] = useState("");
  const [confirmPasswordValue, setConfirmPasswordValue] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const registerSchema = z.object({
    email: z.string().email("E-mail inválido"),
    password: z.string()
      .min(8, "Senha deve ter no mínimo 8 caracteres")
      .regex(/[A-Z]/, "Senha deve conter pelo menos uma letra maiúscula")
      .regex(/[a-z]/, "Senha deve conter pelo menos uma letra minúscula")
      .regex(/[0-9]/, "Senha deve conter pelo menos um número")
      .regex(/[!@#$%*&]/, "Senha deve conter pelo menos um caractere especial (!@#$%*&)"),
    confirmPassword: z.string(),
    fullName: z.string().min(2, "Nome completo deve ter no mínimo 2 caracteres").max(100, "Nome muito longo"),
    phone: z.string().min(1, "Telefone é obrigatório").refine(
      (value) => isValidPhoneNumber(value),
      { message: "Número de telefone inválido para o país selecionado" }
    ),
    role: z.literal("client"),
  }).refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

  type RegisterFormData = z.infer<typeof registerSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    control
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: "client"
    }
  });

  const { register: registerUser } = useAuth();

  const registerMutation = useMutation({
    mutationFn: async (data: RegisterFormData) => {
      try {
        const response = await registerUser(data);
        return { ...response, email: data.email };
      } catch (error: any) {
        console.error('Registration error details:', error);
        throw error;
      }
    },
    onSuccess: (data: any) => {
      // Check if this is an email verification response (no user object)
      if (data.emailSent && !data.user) {
        toast({
          title: "Conta criada com sucesso! 📧",
          description: "Verifique seu email e digite o código de verificação.",
          duration: 6000,
        });
        setLocation(`/verificar-email?email=${encodeURIComponent(data.email)}`);
      } else {
        // Old flow for backwards compatibility
        toast({
          title: "Conta criada com sucesso!",
          description: "Bem-vindo à VittaVerde",
        });
        setLocation("/patologias");
      }
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
      queryClient.invalidateQueries();
    },
    onError: (error: any) => {
      let errorMessage = "Erro ao criar conta";
      if (error.message) {
        if (error.message.includes("User with this email already exists")) {
          errorMessage = "Este e-mail já está cadastrado";
        } else if (error.message.includes("duplicate key")) {
          errorMessage = "Este e-mail já está cadastrado";
        } else {
          errorMessage = error.message;
        }
      }
      toast({
        title: "Erro no cadastro",
        description: errorMessage,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    registerMutation.mutate(data);
  };

  // Password strength calculation
  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%*&]/.test(password)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(passwordValue);
  
  const getStrengthColor = (strength: number) => {
    if (strength <= 2) return "from-red-500 to-red-600";
    if (strength <= 3) return "from-orange-500 to-orange-600";
    if (strength <= 4) return "from-yellow-500 to-yellow-600";
    return "from-green-500 to-green-600";
  };

  const getStrengthText = (strength: number) => {
    if (strength === 0) return "";
    if (strength <= 2) return "Senha Fraca";
    if (strength <= 3) return "Senha Média";
    if (strength <= 4) return "Senha Boa";
    return "Senha Forte";
  };

  // Real-time validation checks
  const passwordChecks = [
    { label: "Mínimo 8 caracteres", valid: passwordValue.length >= 8 },
    { label: "Letra maiúscula", valid: /[A-Z]/.test(passwordValue) },
    { label: "Letra minúscula", valid: /[a-z]/.test(passwordValue) },
    { label: "Número", valid: /[0-9]/.test(passwordValue) },
    { label: "Caractere especial (!@#$%*&)", valid: /[!@#$%*&]/.test(passwordValue) },
  ];

  const passwordsMatch = confirmPasswordValue.length > 0 && passwordValue === confirmPasswordValue;
  const formValues = watch();

  return (
    <div className="min-h-screen flex">
      {/* LEFT SIDE - Marketing/Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 pt-8 pb-16 px-12 pr-8 flex-col justify-start relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 space-y-6">
          {/* Logo */}
          <div>
            <img 
              src="/logo-vittaverde-nova.png" 
              alt="VittaVerde" 
              className="h-48 w-auto brightness-0 invert"
            />
          </div>

          {/* Content */}
          <div>
            <h1 className="text-4xl font-bold text-white mb-3 leading-tight">
              Transforme sua vida com Cannabis Medicinal
            </h1>
            <p className="text-xl text-green-50 leading-relaxed">
              Acesso legal, seguro e regulamentado pela ANVISA para tratamento com CBD no Brasil
            </p>
          </div>

          {/* Benefits */}
          <div className="space-y-4">
            {[
              { icon: Shield, text: "100% Legal e Regulamentado pela ANVISA" },
              { icon: CheckCircle2, text: "Telemedicina com médicos especializados" },
              { icon: Leaf, text: "Intermediação de importação facilitada" },
              { icon: Lock, text: "Seus dados protegidos com segurança máxima" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4 text-white">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <item.icon className="h-6 w-6" />
                </div>
                <span className="text-lg font-medium">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="text-green-50 text-sm pt-6">
            © 2025 VittaVerde. Todos os direitos reservados.
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 pl-8 bg-gray-50">
        <div className="w-full max-w-md space-y-6">
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mb-4 shadow-lg">
              <UserPlus className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Criar sua conta
            </h2>
            <p className="text-gray-600">
              Comece sua jornada para uma vida mais saudável
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <User className="h-4 w-4 text-green-600" />
                Nome Completo
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Digite seu nome completo"
                className="h-12 bg-white border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl transition-all"
                data-testid="input-fullName"
                {...register("fullName")}
              />
              {errors.fullName && (
                <p className="text-sm text-red-600 flex items-center gap-1 font-medium">
                  <AlertTriangle className="h-3 w-3" />
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Mail className="h-4 w-4 text-green-600" />
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                className="h-12 bg-white border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl transition-all"
                data-testid="input-email"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-red-600 flex items-center gap-1 font-medium">
                  <AlertTriangle className="h-3 w-3" />
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Phone (Required) */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Phone className="h-4 w-4 text-green-600" />
                Telefone <span className="text-red-500 font-normal text-xs">*</span>
              </Label>
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <PhoneInput
                    international
                    defaultCountry="BR"
                    value={field.value || ""}
                    onChange={field.onChange}
                    className="phone-input"
                    numberInputProps={{
                      className: "h-12 bg-white border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl transition-all px-4 w-full",
                    }}
                    data-testid="input-phone"
                  />
                )}
              />
              {errors.phone && (
                <p className="text-sm text-red-600 flex items-center gap-1 font-medium">
                  <AlertTriangle className="h-3 w-3" />
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Lock className="h-4 w-4 text-green-600" />
                Senha
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Crie uma senha segura"
                  className="h-12 bg-white border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl transition-all pr-12"
                  data-testid="input-password"
                  {...register("password", {
                    onChange: (e) => setPasswordValue(e.target.value)
                  })}
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                  data-testid="button-toggle-password"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {passwordValue.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-600">Força da senha</span>
                    <span className={`text-xs font-bold bg-gradient-to-r ${getStrengthColor(passwordStrength)} bg-clip-text text-transparent`}>
                      {getStrengthText(passwordStrength)}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div
                        key={level}
                        className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                          level <= passwordStrength 
                            ? `bg-gradient-to-r ${getStrengthColor(passwordStrength)}`
                            : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Password Requirements */}
              {passwordValue.length > 0 && (
                <div className="bg-gray-50 rounded-xl p-4 space-y-2 border border-gray-200">
                  {passwordChecks.map((check, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      {check.valid ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <X className="h-4 w-4 text-gray-300" />
                      )}
                      <span className={check.valid ? "text-green-700 font-medium" : "text-gray-500"}>
                        {check.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {errors.password && (
                <p className="text-sm text-red-600 flex items-center gap-1 font-medium">
                  <AlertTriangle className="h-3 w-3" />
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Lock className="h-4 w-4 text-green-600" />
                Confirmar Senha
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Digite a senha novamente"
                  className="h-12 bg-white border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl transition-all pr-12"
                  data-testid="input-confirm-password"
                  {...register("confirmPassword", {
                    onChange: (e) => setConfirmPasswordValue(e.target.value)
                  })}
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  data-testid="button-toggle-confirm-password"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              {/* Password Match Indicator */}
              {confirmPasswordValue.length > 0 && (
                <div className={`flex items-center gap-2 text-sm p-3 rounded-lg ${
                  passwordsMatch ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}>
                  {passwordsMatch ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span className="font-medium">As senhas coincidem</span>
                    </>
                  ) : (
                    <>
                      <X className="h-4 w-4" />
                      <span className="font-medium">As senhas não coincidem</span>
                    </>
                  )}
                </div>
              )}

              {errors.confirmPassword && (
                <p className="text-sm text-red-600 flex items-center gap-1 font-medium">
                  <AlertTriangle className="h-3 w-3" />
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <input type="hidden" {...register("role")} value="client" />

            {/* Security Note */}
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <Shield className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-blue-900 mb-1">Seus dados estão protegidos</p>
                <p className="text-blue-700">
                  Utilizamos criptografia de ponta a ponta para garantir a segurança das suas informações
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-14 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all group"
              disabled={registerMutation.isPending}
              data-testid="button-register"
            >
              {registerMutation.isPending ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Criando conta...
                </>
              ) : (
                <>
                  Criar minha conta
                  <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="text-center space-y-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Já tem uma conta?{" "}
              <Link 
                href="/login" 
                className="text-green-600 hover:text-green-700 font-semibold hover:underline" 
                data-testid="link-login"
              >
                Fazer login
              </Link>
            </p>
            
            <Link 
              href="/" 
              className="text-gray-500 hover:text-gray-700 text-sm font-medium hover:underline inline-block" 
              data-testid="link-home"
            >
              Voltar para home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
