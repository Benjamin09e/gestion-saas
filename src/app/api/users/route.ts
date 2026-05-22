import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/dbConnect";
import mongoose from "mongoose";

// Liste des emails autorisés à voir tous les utilisateurs (Admin)
const ADMIN_EMAILS = [
  "votre-email@gmail.com", // REMPLACEZ PAR VOTRE EMAIL
  "ekiabenjamin@gmail.com", // Exemple
];

export async function GET() {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    // Vérification stricte du rôle d'administrateur par l'email
    if (!ADMIN_EMAILS.includes(session.user.email || "")) {
      return NextResponse.json({ error: "Accès réservé aux administrateurs" }, { status: 403 });
    }

    const db = mongoose.connection.db;
    if (!db) throw new Error("Base de données non connectée");
    
    const users = await db.collection("users").find({}).toArray();

    return NextResponse.json(users);
  } catch (error) {
    console.error("Erreur API Users:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
