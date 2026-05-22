"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  BarChart3, 
  Package, 
  ChevronRight,
  LogOut
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Utilisateurs", href: "/dashboard/users", icon: Users },
  { name: "Statistiques", href: "/dashboard/stats", icon: BarChart3 },
  { name: "Produits", href: "/dashboard/products", icon: Package },
  { name: "Paramètres", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <div className="flex flex-col h-screen w-64 bg-zinc-50 border-r border-zinc-200 dark:bg-zinc-950 dark:border-zinc-800">
      <div className="p-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            S
          </div>
          SaaS App
        </h1>
        <ThemeToggle />
      </div>
      
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive 
                  ? "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400" 
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} />
                {item.name}
              </div>
              {isActive && <ChevronRight size={14} />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 space-y-4">
        {session?.user && (
          <div className="flex items-center gap-3 px-3 py-2">
            {session.user.image && (
              <Image 
                src={session.user.image} 
                alt="Profile" 
                width={32} 
                height={32} 
                className="rounded-full border border-zinc-200 dark:border-zinc-700"
              />
            )}
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-zinc-900 dark:text-white truncate">
                {session.user.name}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                {session.user.email}
              </p>
            </div>
          </div>
        )}
        <button 
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 rounded-lg transition-colors dark:text-zinc-400 dark:hover:bg-zinc-900"
        >
          <LogOut size={18} />
          Déconnexion
        </button>
      </div>
    </div>
  );
}
