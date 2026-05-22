import { MongoClient } from "mongodb";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

async function testConn() {
  const uri = process.env.DATABASE_URL;
  if (!uri) {
    console.error("❌ Pas de DATABASE_URL trouvée dans .env.local");
    return;
  }

  console.log("Attempting to connect to MongoDB...");
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("✅ Connexion réussie à MongoDB Atlas !");
    const db = client.db();
    const collections = await db.listCollections().toArray();
    console.log("Collections trouvées :", collections.map(c => c.name));
  } catch (err) {
    console.error("❌ Erreur de connexion MongoDB :");
    console.error(err);
  } finally {
    await client.close();
  }
}

testConn();
