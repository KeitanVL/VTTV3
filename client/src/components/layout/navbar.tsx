import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Logo from "@/components/ui/logo";
import { Menu, X, LogOut, User, Heart, Shield, Calendar, Stethoscope, FileText, Search, Home, GraduationCap, MessageSquare, Package, ShoppingCart } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { user, isLoggedIn, logout } = useAuth();
  const { itemCount } = useCart();

  // Different navigation based on user type
  const getNavItems = () => {
    if (!isLoggedIn) {
      return [
        { href: "/como-funciona", label: "Como Funciona", icon: Heart },
        { href: "/anvisa", label: "Autorização ANVISA", icon: Shield },
      ];
    }

    // Role-specific navigation
    switch (user?.role) {
      case "admin":
        return [
          { href: "/", label: "Início", icon: Home },
          { href: "/admin/usuarios", label: "Usuários", icon: User },
          { href: "/produtos", label: "Produtos", icon: Heart },
          { href: "/admin/pedidos", label: "Pedidos", icon: Package },
          { href: "/comercial/crm", label: "CRM", icon: FileText },
          { href: "/admin/configuracoes", label: "Configurações", icon: MessageSquare },
        ];
      case "doctor":
        return [
          { href: "/medico/centro-medico", label: "Centro Médico", icon: Stethoscope },
          { href: "/medico/universidade", label: "Universidade", icon: GraduationCap },
        ];
      case "consultant":
        return [
          { href: "/comercial/crm", label: "CRM", icon: FileText },
          { href: "/comercial/universidade", label: "Universidade", icon: GraduationCap },
          { href: "/como-funciona", label: "Como Funciona", icon: Heart },
          { href: "/anvisa", label: "ANVISA", icon: Shield },
        ];
      case "vendor":
        return [
          { href: "/vendedor", label: "Início", icon: Home },
          { href: "/produtos", label: "Loja", icon: Package },
          { href: "/vendedor/relatorios", label: "Relatórios", icon: FileText },
          { href: "/vendedor/universidade", label: "Universidade", icon: GraduationCap },
          { href: "/como-funciona", label: "Como Funciona", icon: Heart },
          { href: "/anvisa", label: "ANVISA", icon: Shield },
        ];
      case "patient":
      case "client":
        return [
          { href: "/", label: "Início", icon: Home },
          { href: "/produtos", label: "Cannabis Lifestyle", icon: Heart },
          { href: "/paciente/pedidos", label: "Meus Pedidos", icon: FileText },
          { href: "/paciente/universidade", label: "Universidade", icon: GraduationCap },
          { href: "/anvisa", label: "ANVISA", icon: Shield },
        ];
      default:
        return [
          { href: "/como-funciona", label: "Como Funciona", icon: Heart },
          { href: "/anvisa", label: "Autorização ANVISA", icon: Shield },
        ];
    }
  };

  const navItems = getNavItems();

  const getDashboardLink = () => {
    if (!user) return "/";
    
    switch (user.role) {
      case "admin":
        return "/admin";
      case "doctor":
        return "/medico";
      case "consultant":
        return "/comercial";
      case "vendor":
        return "/vendedor";
      case "patient":
      case "client":
        return "/paciente/consulta";
      default:
        return "/";
    }
  };

  const handleNavClick = (href: string, isAnchor?: boolean) => {
    setIsOpen(false);
    if (isAnchor) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-none sm:backdrop-blur-lg border-b border-gray-200 shadow-sm" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 sm:h-20 md:h-22 lg:h-24">
          
          {/* Logo - Grande no Mobile sem aumentar header */}
          <Link href="/" className="flex items-center hover:scale-105 transition-transform duration-200 -my-2" data-testid="link-home">
            <img 
              src="/logo-vittaverde-nova.png" 
              alt="VittaVerde" 
              className="h-32 sm:h-22 md:h-24 lg:h-28 xl:h-32 w-auto object-contain transform scale-125 origin-left"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = location === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive 
                      ? "bg-green-100 text-green-700" 
                      : "text-gray-600 hover:text-green-600 hover:bg-green-50"
                  }`}
                  data-testid={`nav-${item.href.replace('/', '')}`}
                >
                  <IconComponent className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Cart Button + Auth Section */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Cart Badge - Only show when logged in AND not a vendor */}
            {isLoggedIn && user?.role !== 'vendor' && (
              <Link href="/carrinho" data-testid="button-cart">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="relative hover:bg-green-50 transition-colors"
                >
                  <ShoppingCart className="h-5 w-5 text-gray-700" />
                  {itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-in zoom-in duration-200">
                      {itemCount}
                    </span>
                  )}
                </Button>
              </Link>
            )}

            {!isLoggedIn && (
              <>
                <Link 
                  href="/login"
                  className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors"
                  data-testid="button-login"
                >
                  Entrar
                </Link>
                
                <Link 
                  href="/registro"
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  data-testid="button-start-treatment"
                >
                  Iniciar Minha Jornada
                </Link>
              </>
            )}

            {/* Logout Button - When logged in */}
            {isLoggedIn && (
              <Button
                onClick={logout}
                variant="ghost"
                size="sm"
                className="flex items-center space-x-2 text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4" />
                <span className="text-sm font-medium">Sair</span>
              </Button>
            )}
          </div>

          {/* Mobile - Cart + Menu */}
          <div className="lg:hidden flex items-center gap-2">
            {/* Cart Badge - Mobile - Only show when logged in */}
            {isLoggedIn && (
              <Link href="/carrinho" data-testid="button-cart-mobile">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="relative hover:bg-green-50 transition-colors"
                >
                  <ShoppingCart className="h-5 w-5 text-gray-700" />
                  {itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-in zoom-in duration-200">
                      {itemCount}
                    </span>
                  )}
                </Button>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="hover:bg-green-50 transition-all duration-200" 
                  data-testid="button-menu"
                >
                  {isOpen ? <X className="h-6 w-6 text-gray-700" /> : <Menu className="h-6 w-6 text-gray-700" />}
                </Button>
              </SheetTrigger>
            <SheetContent side="right" className="w-[320px] sm:w-[380px] p-0 bg-gradient-to-br from-white to-green-50/30">
              <div className="flex flex-col h-full">
                {/* Header com Logo */}
                <div className="px-6 py-8 border-b border-green-100/50 flex items-center justify-center">
                  <img 
                    src="/logo-vittaverde-nova.png" 
                    alt="VittaVerde" 
                    className="h-28 sm:h-32 w-auto object-contain"
                  />
                </div>

                {/* Navigation Menu */}
                <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
                  {navItems.map((item) => {
                    const IconComponent = item.icon;
                    const isActive = location === item.href;
                    
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => handleNavClick(item.href)}
                        className={`group flex items-center space-x-4 px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-200 ${
                          isActive 
                            ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30 scale-[1.02]" 
                            : "text-gray-700 hover:bg-white hover:shadow-md active:scale-95"
                        }`}
                        data-testid={`nav-mobile-${item.href.replace('/', '')}`}
                      >
                        <div className={`flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-200 ${
                          isActive 
                            ? "bg-white/20" 
                            : "bg-green-100 group-hover:bg-green-500 group-hover:scale-110"
                        }`}>
                          <IconComponent className={`h-5 w-5 ${
                            isActive ? "text-white" : "text-green-600 group-hover:text-white"
                          }`} />
                        </div>
                        <span className={isActive ? "font-semibold" : ""}>{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>

                {/* Footer com Botões de Ação */}
                <div className="px-6 py-6 bg-gradient-to-br from-gray-50 to-white border-t border-green-100/50 space-y-3">
                  {!isLoggedIn && (
                    <>
                      <Link 
                        href="/login"
                        onClick={() => handleNavClick("/login")}
                        className="flex items-center justify-center space-x-3 w-full px-5 py-3.5 bg-white hover:bg-gray-50 text-gray-700 rounded-xl font-medium transition-all duration-200 shadow-sm hover:shadow-md border border-gray-200 active:scale-95"
                        data-testid="button-mobile-login"
                      >
                        <User className="h-5 w-5" />
                        <span>Entrar</span>
                      </Link>
                      
                      <Link 
                        href="/registro"
                        onClick={() => handleNavClick("/registro")}
                        className="flex items-center justify-center space-x-3 w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-5 py-3.5 rounded-xl font-semibold transition-all duration-200 shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 active:scale-95"
                        data-testid="button-mobile-start-treatment"
                      >
                        <Calendar className="h-5 w-5" />
                        <span>Iniciar Minha Jornada</span>
                      </Link>
                    </>
                  )}

                  {isLoggedIn && (
                    <Button
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      variant="ghost"
                      className="w-full flex items-center justify-center space-x-3 px-5 py-3.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl font-medium transition-all duration-200 border border-red-200 hover:border-red-300 active:scale-95"
                      data-testid="button-mobile-logout"
                    >
                      <LogOut className="h-5 w-5" />
                      <span>Sair</span>
                    </Button>
                  )}
                </div>
              </div>
            </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
