"use client";

import { useState, useEffect } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { Loader2, TrendingUp, Package, DollarSign } from "lucide-react";

interface Product {
  _id: string;
  name: string;
  price: number;
}

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

export default function StatsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setProducts(data);
        setLoading(false);
      });
  }, []);

  const totalValue = products.reduce((acc, curr) => acc + curr.price, 0);
  const averagePrice = products.length > 0 ? totalValue / products.length : 0;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="p-8">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Statistiques</h2>
        <p className="text-zinc-500 dark:text-zinc-400">Analyse de votre inventaire de produits.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <div className="p-6 bg-white border border-zinc-200 rounded-xl dark:bg-zinc-900 dark:border-zinc-800">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg dark:bg-blue-900/20 dark:text-blue-400">
              <Package size={20} />
            </div>
            <span className="text-sm font-medium text-zinc-500">Total Produits</span>
          </div>
          <h3 className="text-2xl font-bold">{products.length}</h3>
        </div>
        <div className="p-6 bg-white border border-zinc-200 rounded-xl dark:bg-zinc-900 dark:border-zinc-800">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-green-50 text-green-600 rounded-lg dark:bg-green-900/20 dark:text-green-400">
              <DollarSign size={20} />
            </div>
            <span className="text-sm font-medium text-zinc-500">Valeur Totale</span>
          </div>
          <h3 className="text-2xl font-bold">{totalValue.toFixed(2)} €</h3>
        </div>
        <div className="p-6 bg-white border border-zinc-200 rounded-xl dark:bg-zinc-900 dark:border-zinc-800">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg dark:bg-purple-900/20 dark:text-purple-400">
              <TrendingUp size={20} />
            </div>
            <span className="text-sm font-medium text-zinc-500">Prix Moyen</span>
          </div>
          <h3 className="text-2xl font-bold">{averagePrice.toFixed(2)} €</h3>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="p-6 bg-white border border-zinc-200 rounded-xl dark:bg-zinc-900 dark:border-zinc-800">
          <h3 className="text-lg font-bold mb-6">Répartition des prix par produit</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={products}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" hide />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  cursor={{ fill: '#f3f4f6' }}
                />
                <Bar dataKey="price" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 bg-white border border-zinc-200 rounded-xl dark:bg-zinc-900 dark:border-zinc-800">
          <h3 className="text-lg font-bold mb-6">Top 5 des produits les plus chers</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={products.sort((a, b) => b.price - a.price).slice(0, 5)}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="price"
                >
                  {products.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
