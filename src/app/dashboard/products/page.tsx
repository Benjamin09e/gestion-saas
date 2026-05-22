"use client";

import { useState, useEffect } from "react";
import { Plus, Package, Trash2, Loader2, Edit2, X, Check, ImageIcon, Tag, Filter } from "lucide-react";
import Image from "next/image";
import toast from "react-hot-toast";

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image?: string;
  category: string;
}

const CATEGORIES = ["Général", "Électronique", "Vêtements", "Alimentation", "Services", "Logiciels"];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState("Toutes");
  const [formData, setFormData] = useState({ 
    name: "", 
    price: "", 
    description: "", 
    image: "", 
    category: "Général" 
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      if (Array.isArray(data)) setProducts(data);
    } catch (error) {
      toast.error("Erreur lors du chargement des produits");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isEditing = !!editingId;
    const method = isEditing ? "PUT" : "POST";
    
    const loadingToast = toast.loading(isEditing ? "Mise à jour..." : "Ajout du produit...");
    
    try {
      const res = await fetch("/api/products", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(isEditing ? { id: editingId } : {}),
          ...formData,
          price: parseFloat(formData.price),
        }),
      });
      
      if (res.ok) {
        toast.success(isEditing ? "Produit mis à jour !" : "Produit ajouté !", { id: loadingToast });
        setFormData({ name: "", price: "", description: "", image: "", category: "Général" });
        setIsAdding(false);
        setEditingId(null);
        fetchProducts();
      } else {
        const errorData = await res.json();
        toast.error("Erreur: " + errorData.error, { id: loadingToast });
      }
    } catch (error) {
      toast.error("Une erreur est survenue", { id: loadingToast });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer ce produit ?")) return;
    
    const loadingToast = toast.loading("Suppression...");
    try {
      const res = await fetch(`/api/products?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Produit supprimé", { id: loadingToast });
        setProducts(products.filter(p => p._id !== id));
      } else {
        toast.error("Erreur lors de la suppression", { id: loadingToast });
      }
    } catch (error) {
      toast.error("Une erreur est survenue", { id: loadingToast });
    }
  };

  const startEdit = (product: Product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      description: product.description || "",
      image: product.image || "",
      category: product.category || "Général",
    });
    setEditingId(product._id);
    setIsAdding(true);
  };

  const cancelAction = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: "", price: "", description: "", image: "", category: "Général" });
  };

  const filteredProducts = filterCategory === "Toutes" 
    ? products 
    : products.filter(p => p.category === filterCategory);

  return (
    <div className="p-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Mes Produits</h2>
          <p className="text-zinc-500 dark:text-zinc-400">Gérez votre inventaire avec catégories et notifications.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
            <select 
              className="pl-9 pr-4 py-2 bg-white border border-zinc-200 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-800"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="Toutes">Toutes les catégories</option>
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          {!isAdding && (
            <button
              onClick={() => setIsAdding(true)}
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <Plus size={20} />
              Ajouter
            </button>
          )}
        </div>
      </header>

      {isAdding && (
        <div className="mb-8 p-6 bg-white border border-blue-200 rounded-xl shadow-sm dark:bg-zinc-900 dark:border-blue-900/30">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-zinc-900 dark:text-white">
              {editingId ? "Modifier le produit" : "Nouveau produit"}
            </h3>
            <button onClick={cancelAction} className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2 mb-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-500">Nom du produit</label>
                <input
                  type="text"
                  placeholder="Ex: iPhone 15 Pro"
                  className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-lg dark:bg-zinc-800 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-500">Prix (€)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Ex: 999.99"
                  className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-lg dark:bg-zinc-800 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-500">Catégorie</label>
                <select
                  className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-lg dark:bg-zinc-800 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-500">URL de l'image</label>
                <input
                  type="text"
                  placeholder="https://exemple.com/image.jpg"
                  className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-lg dark:bg-zinc-800 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-medium text-zinc-500">Description</label>
                <textarea
                  placeholder="Détails du produit..."
                  className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-lg dark:bg-zinc-800 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500 h-20"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <Check size={18} />
                {editingId ? "Mettre à jour" : "Enregistrer"}
              </button>
              <button
                type="button"
                onClick={cancelAction}
                className="px-6 py-2 border border-zinc-200 rounded-lg font-medium hover:bg-zinc-50 transition-colors dark:border-zinc-800 dark:hover:bg-zinc-900"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="animate-spin text-blue-600" size={40} />
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-zinc-200 rounded-2xl dark:border-zinc-800">
          <Package className="mx-auto text-zinc-300 mb-4" size={48} />
          <h3 className="text-lg font-medium text-zinc-900 dark:text-white">Aucun produit trouvé</h3>
          <p className="text-zinc-500">Essayez de changer de catégorie ou d'ajouter un produit.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredProducts.map((product) => (
            <div key={product._id} className="flex items-center justify-between p-4 bg-white border border-zinc-200 rounded-xl hover:shadow-md transition-shadow dark:bg-zinc-900 dark:border-zinc-800">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 relative bg-zinc-100 rounded-lg overflow-hidden flex items-center justify-center dark:bg-zinc-800">
                  {product.image ? (
                    <Image 
                      src={product.image} 
                      alt={product.name} 
                      fill 
                      className="object-cover"
                      unoptimized 
                    />
                  ) : (
                    <ImageIcon size={24} className="text-zinc-400" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-zinc-900 dark:text-white">{product.name}</h4>
                    <span className="px-2 py-0.5 bg-zinc-100 text-zinc-600 text-[10px] font-bold rounded-full dark:bg-zinc-800 dark:text-zinc-400 flex items-center gap-1">
                      <Tag size={10} /> {product.category}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 truncate max-w-xs">{product.description || "Aucune description"}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-lg font-bold text-zinc-900 dark:text-white mr-4">{product.price} €</span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => startEdit(product)}
                    className="p-2 text-zinc-400 hover:text-blue-600 transition-colors"
                    title="Modifier"
                  >
                    <Edit2 size={20} />
                  </button>
                  <button 
                    onClick={() => handleDelete(product._id)}
                    className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
