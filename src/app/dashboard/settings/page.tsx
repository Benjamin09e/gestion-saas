"use client";

import { useSession } from "next-auth/react";
import Image from "next/image";
import { User, Mail, Shield, Calendar } from "lucide-react";

export default function ProfilePage() {
  const { data: session } = useSession();

  if (!session) return null;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Mon Profil</h2>
        <p className="text-zinc-500 dark:text-zinc-400">Gérez vos informations personnelles.</p>
      </header>

      <div className="bg-white border border-zinc-200 rounded-2xl shadow-sm overflow-hidden dark:bg-zinc-900 dark:border-zinc-800">
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
        <div className="px-8 pb-8">
          <div className="relative -mt-12 mb-6">
            {session.user?.image ? (
              <Image 
                src={session.user.image} 
                alt="Profile" 
                width={96} 
                height={96} 
                className="rounded-2xl border-4 border-white shadow-lg dark:border-zinc-900"
              />
            ) : (
              <div className="w-24 h-24 bg-zinc-200 rounded-2xl border-4 border-white shadow-lg flex items-center justify-center dark:bg-zinc-800 dark:border-zinc-900">
                <User size={40} className="text-zinc-400" />
              </div>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-500 flex items-center gap-2">
                <User size={14} /> Nom complet
              </label>
              <p className="text-lg font-semibold text-zinc-900 dark:text-white">
                {session.user?.name || "Non renseigné"}
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-500 flex items-center gap-2">
                <Mail size={14} /> Adresse email
              </label>
              <p className="text-lg font-semibold text-zinc-900 dark:text-white">
                {session.user?.email}
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-500 flex items-center gap-2">
                <Shield size={14} /> Rôle
              </label>
              <p className="text-lg font-semibold text-zinc-900 dark:text-white">
                Administrateur
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-zinc-500 flex items-center gap-2">
                <Calendar size={14} /> Membre depuis
              </label>
              <p className="text-lg font-semibold text-zinc-900 dark:text-white">
                Mai 2026
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <button className="bg-zinc-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-zinc-800 transition-colors dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
              Modifier les informations
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 p-6 bg-red-50 border border-red-100 rounded-2xl dark:bg-red-900/10 dark:border-red-900/20">
        <h3 className="text-red-900 font-bold mb-2 dark:text-red-400">Zone de danger</h3>
        <p className="text-red-700 text-sm mb-4 dark:text-red-300/80">
          La suppression de votre compte est irréversible. Toutes vos données seront effacées.
        </p>
        <button className="text-red-600 font-medium hover:underline text-sm">
          Supprimer mon compte
        </button>
      </div>
    </div>
  );
}
