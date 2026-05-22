"use client";

import Link from "next/link";
import { 
  ArrowRight, 
  CheckCircle2, 
  BarChart3, 
  Shield, 
  Zap, 
  Users, 
  Star,
  ChevronDown
} from "lucide-react";
import { signIn, useSession } from "next-auth/react";
import Image from "next/image";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState } from "react";

export default function Home() {
  const { data: session } = useSession();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const features = [
    {
      title: "Tableau de bord intuitif",
      description: "Visualisez vos données en un clin d'œil avec notre interface propre et moderne.",
      icon: BarChart3,
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-900/20"
    },
    {
      title: "Sécurité maximale",
      description: "Vos données sont protégées par les protocoles de sécurité les plus stricts.",
      icon: Shield,
      color: "text-green-600",
      bg: "bg-green-50 dark:bg-green-900/20"
    },
    {
      title: "Performance éclair",
      description: "Une application ultra-rapide optimisée pour une productivité sans compromis.",
      icon: Zap,
      color: "text-yellow-600",
      bg: "bg-yellow-50 dark:bg-yellow-900/20"
    },
    {
      title: "Collaboration d'équipe",
      description: "Gérez vos utilisateurs et travaillez ensemble sur vos projets SaaS.",
      icon: Users,
      color: "text-purple-600",
      bg: "bg-purple-50 dark:bg-purple-900/20"
    }
  ];

  const pricing = [
    {
      name: "Starter",
      price: "0€",
      description: "Parfait pour tester les fonctionnalités de base.",
      features: ["Jusqu'à 5 produits", "Statistiques de base", "1 utilisateur", "Support par email"],
      cta: "Commencer gratuitement",
      highlight: false
    },
    {
      name: "Pro",
      price: "29€",
      description: "Le choix idéal pour les entreprises en croissance.",
      features: ["Produits illimités", "Statistiques avancées", "5 utilisateurs", "Support prioritaire 24/7"],
      cta: "Essayer Pro",
      highlight: true
    },
    {
      name: "Enterprise",
      price: "99€",
      description: "Pour les grandes structures nécessitant du sur-mesure.",
      features: ["Tout du plan Pro", "API personnalisée", "Utilisateurs illimités", "Account Manager dédié"],
      cta: "Contacter la vente",
      highlight: false
    }
  ];

  const faqs = [
    {
      q: "Est-ce que je peux annuler mon abonnement à tout moment ?",
      a: "Oui, tous nos abonnements sont sans engagement. Vous pouvez annuler en un clic depuis vos paramètres."
    },
    {
      q: "Mes données sont-elles sauvegardées ?",
      a: "Nous effectuons des sauvegardes automatiques de votre base de données MongoDB toutes les heures."
    },
    {
      q: "Offrez-vous une version d'essai ?",
      a: "Oui ! Le plan Starter est gratuit à vie pour vous permettre de découvrir notre plateforme."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950 transition-colors">
      {/* Navbar */}
      <header className="sticky top-0 z-50 px-6 py-4 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">S</div>
          SaaS App
        </h1>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <a href="#features" className="hover:text-blue-600 transition-colors">Fonctionnalités</a>
          <a href="#pricing" className="hover:text-blue-600 transition-colors">Tarifs</a>
          <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
        </nav>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          {session ? (
            <Link 
              href="/dashboard" 
              className="flex items-center gap-2 text-sm font-semibold bg-zinc-900 text-white px-4 py-2 rounded-lg hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 transition-all"
            >
              Dashboard
            </Link>
          ) : (
            <button 
              onClick={() => signIn("google")}
              className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              Connexion
            </button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 dark:opacity-20 pointer-events-none">
          <div className="absolute top-10 left-1/4 w-64 h-64 bg-blue-400 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-10 right-1/4 w-64 h-64 bg-purple-400 rounded-full blur-[120px]"></div>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-8 dark:bg-blue-900/30 dark:text-blue-400">
          ✨ VERSION 2.0 MAINTENANT DISPONIBLE
        </div>
        
        <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-8 max-w-4xl mx-auto leading-[1.1]">
          Propulsez votre business avec notre plateforme <span className="text-blue-600">Tout-en-un</span>
        </h2>
        
        <p className="text-zinc-500 dark:text-zinc-400 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
          Gérez votre inventaire, analysez vos performances et collaborez avec votre équipe sur une interface conçue pour la vitesse.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => session ? window.location.href = "/dashboard" : signIn("google")}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 hover:scale-105 transition-all shadow-lg shadow-blue-500/20"
          >
            {session ? "Aller au Dashboard" : "Démarrer gratuitement"}
            <ArrowRight size={20} />
          </button>
          <button className="flex items-center justify-center gap-2 border border-zinc-200 px-10 py-4 rounded-xl font-bold text-lg hover:bg-zinc-50 transition-all dark:border-zinc-800 dark:hover:bg-zinc-900">
            Voir la démo
          </button>
        </div>

        <div className="mt-20 max-w-5xl mx-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 p-2 bg-white/50 dark:bg-zinc-900/50 backdrop-blur">
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded-xl h-[400px] flex items-center justify-center text-zinc-400 font-medium">
              [ Capture d'écran du Dashboard ]
            </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6 bg-zinc-50 dark:bg-zinc-900/50 transition-colors">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h3 className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-3">Fonctionnalités</h3>
            <h2 className="text-4xl font-bold text-zinc-900 dark:text-white">Tout ce dont vous avez besoin</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="p-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1">
                <div className={`${feature.bg} ${feature.color} w-12 h-12 rounded-xl flex items-center justify-center mb-6`}>
                  <feature.icon size={24} />
                </div>
                <h4 className="text-xl font-bold mb-3 dark:text-white">{feature.title}</h4>
                <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-1 text-yellow-500 mb-8">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
          </div>
          <blockquote className="text-3xl font-medium text-zinc-900 dark:text-zinc-100 italic mb-10 leading-snug">
            "Cette application a totalement changé notre façon de gérer nos produits. L'interface est intuitive et le support est incroyablement réactif. Je ne pourrais plus m'en passer."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">JD</div>
            <div className="text-left">
              <p className="font-bold dark:text-white">Jean Dupont</p>
              <p className="text-sm text-zinc-500">CEO @ TechFlow</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4">Des tarifs transparents</h2>
            <p className="text-zinc-500">Choisissez le plan qui correspond à vos besoins.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, i) => (
              <div key={i} className={`relative p-8 rounded-3xl border ${plan.highlight ? 'border-blue-600 bg-white dark:bg-zinc-900 shadow-2xl scale-105 z-10' : 'border-zinc-200 bg-white/50 dark:bg-zinc-900/50 dark:border-zinc-800'}`}>
                {plan.highlight && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Recommandé</span>}
                <h4 className="text-xl font-bold mb-2 dark:text-white">{plan.name}</h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-extrabold dark:text-white">{plan.price}</span>
                  <span className="text-zinc-500 text-sm">/mois</span>
                </div>
                <p className="text-sm text-zinc-500 mb-8">{plan.description}</p>
                <ul className="space-y-4 mb-10">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm dark:text-zinc-300">
                      <CheckCircle2 size={18} className="text-blue-600 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.highlight ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700'}`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 dark:text-white">Questions fréquentes</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left font-bold hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors dark:text-white"
                >
                  {faq.q}
                  <ChevronDown className={`transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === i && (
                  <div className="p-6 pt-0 text-zinc-500 dark:text-zinc-400 leading-relaxed border-t border-zinc-100 dark:border-zinc-800">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">S</div>
              SaaS App
            </h2>
            <p className="text-sm text-zinc-500 leading-relaxed">
              La plateforme de gestion nouvelle génération pour les entrepreneurs ambitieux.
            </p>
          </div>
          <div>
            <h5 className="font-bold mb-6 dark:text-white">Produit</h5>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Fonctionnalités</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Tarifs</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Démo</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 dark:text-white">Légal</h5>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Conditions</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Cookies</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 dark:text-white">Réseaux</h5>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">GitHub</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center pt-8 border-t border-zinc-100 dark:border-zinc-900 text-sm text-zinc-400">
          © 2026 SaaS App. Développé avec passion pour votre succès.
        </div>
      </footer>
    </div>
  );
}
