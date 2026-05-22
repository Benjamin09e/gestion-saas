import { 
  Users, 
  DollarSign, 
  ShoppingCart, 
  ArrowUpRight, 
  ArrowDownRight 
} from "lucide-react";

const stats = [
  {
    name: "Revenu Total",
    value: "45,231.89 €",
    change: "+20.1%",
    trend: "up",
    icon: DollarSign,
  },
  {
    name: "Nouveaux Clients",
    value: "+2350",
    change: "+180.1%",
    trend: "up",
    icon: Users,
  },
  {
    name: "Ventes",
    value: "+12,234",
    change: "+19%",
    trend: "up",
    icon: ShoppingCart,
  },
  {
    name: "Taux de Rebond",
    value: "42.5%",
    change: "-4.3%",
    trend: "down",
    icon: ArrowDownRight,
  },
];

export default function DashboardPage() {
  return (
    <div className="p-8">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Tableau de bord</h2>
        <p className="text-zinc-500 dark:text-zinc-400">Voici un aperçu de votre activité actuelle.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="p-6 bg-white border border-zinc-200 rounded-xl shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg dark:bg-blue-900/20 dark:text-blue-400">
                <stat.icon size={20} />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                stat.trend === "up" 
                  ? "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400" 
                  : "bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400"
              }`}>
                {stat.change}
              </span>
            </div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.name}</p>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="p-6 bg-white border border-zinc-200 rounded-xl shadow-sm dark:bg-zinc-900 dark:border-zinc-800 min-h-[300px] flex items-center justify-center text-zinc-400">
          Espace pour un graphique de ventes
        </div>
        <div className="p-6 bg-white border border-zinc-200 rounded-xl shadow-sm dark:bg-zinc-900 dark:border-zinc-800 min-h-[300px] flex items-center justify-center text-zinc-400">
          Dernières transactions
        </div>
      </div>
    </div>
  );
}
