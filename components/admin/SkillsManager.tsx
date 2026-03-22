// components/admin/SkillsManager.tsx
"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Plus, 
  Trash2, 
  Edit2, 
  GripVertical, 
  ChevronDown, 
  ChevronUp,
  Save,
  X
} from "lucide-react"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd"

interface Skill {
  id: string
  name: string
  value: number
  description?: string
  iconUrl?: string
  proficiency: string
  order: number
  isActive: boolean
}

interface Category {
  id: string
  title: string
  slug: string
  color: string
  icon?: string
  order: number
  isActive: boolean
  skills: Skill[]
}

export function SkillsManager({ initialCategories }: { initialCategories: Category[] }) {
  const [categories, setCategories] = useState<Category[]>(initialCategories)
  const [editingCategory, setEditingCategory] = useState<string | null>(null)
  const [editingSkill, setEditingSkill] = useState<string | null>(null)
  const [isAddingCategory, setIsAddingCategory] = useState(false)
  const [isAddingSkill, setIsAddingSkill] = useState<string | null>(null)

  // Colors disponibles
  const colorOptions = [
    { name: "blue", class: "bg-blue-500" },
    { name: "emerald", class: "bg-emerald-500" },
    { name: "violet", class: "bg-violet-500" },
    { name: "orange", class: "bg-orange-500" },
    { name: "purple", class: "bg-purple-500" },
    { name: "red", class: "bg-red-500" },
    { name: "cyan", class: "bg-cyan-500" },
    { name: "pink", class: "bg-pink-500" },
  ]

  const handleAddCategory = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const res = await fetch("/api/admin/skills/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: formData.get("title"),
        color: formData.get("color"),
        icon: formData.get("icon"),
      }),
    })

    if (res.ok) {
      const newCategory = await res.json()
      setCategories([...categories, { ...newCategory, skills: [] }])
      setIsAddingCategory(false)
    }
  }

  const handleAddSkill = async (e: React.FormEvent<HTMLFormElement>, categoryId: string) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const res = await fetch("/api/admin/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        value: parseInt(formData.get("value") as string),
        categoryId,
        proficiency: formData.get("proficiency"),
        description: formData.get("description"),
      }),
    })

    if (res.ok) {
      const newSkill = await res.json()
      setCategories(categories.map(cat => 
        cat.id === categoryId 
          ? { ...cat, skills: [...cat.skills, newSkill] }
          : cat
      ))
      setIsAddingSkill(null)
    }
  }

  const handleDeleteCategory = async (id: string) => {
    if (!confirm("Supprimer cette catégorie et toutes ses compétences ?")) return
    
    const res = await fetch("/api/admin/skills/categories", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })

    if (res.ok) {
      setCategories(categories.filter(c => c.id !== id))
    }
  }

  const handleDeleteSkill = async (categoryId: string, skillId: string) => {
    if (!confirm("Supprimer cette compétence ?")) return
    
    const res = await fetch(`/api/admin/skills/${skillId}`, {
      method: "DELETE",
    })

    if (res.ok) {
      setCategories(categories.map(cat => 
        cat.id === categoryId 
          ? { ...cat, skills: cat.skills.filter(s => s.id !== skillId) }
          : cat
      ))
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Gestion des Compétences</h2>
          <p className="text-gray-400 mt-1">Organisez vos skills par catégories</p>
        </div>
        <button
          onClick={() => setIsAddingCategory(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-medium hover:from-purple-500 hover:to-pink-500 transition-all"
        >
          <Plus className="w-4 h-4" />
          Nouvelle catégorie
        </button>
      </div>

      {/* Add Category Form */}
      <AnimatePresence>
        {isAddingCategory && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAddCategory}
            className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Nom</label>
                <input
                  name="title"
                  required
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-purple-500/50 focus:outline-none"
                  placeholder="Ex: Frontend"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Couleur</label>
                <select
                  name="color"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-purple-500/50 focus:outline-none"
                >
                  {colorOptions.map(c => (
                    <option key={c.name} value={c.name} className="bg-gray-900">
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Icône (optionnel)</label>
                <input
                  name="icon"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-purple-500/50 focus:outline-none"
                  placeholder="Code2"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-4 py-2 bg-purple-600 rounded-lg text-white font-medium hover:bg-purple-500 transition-colors"
              >
                Créer
              </button>
              <button
                type="button"
                onClick={() => setIsAddingCategory(false)}
                className="px-4 py-2 border border-white/10 rounded-lg text-gray-300 hover:text-white transition-colors"
              >
                Annuler
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {categories.map((category) => (
          <motion.div
            key={category.id}
            layout
            className="bg-white/5 border border-white/10 rounded-xl overflow-hidden"
          >
            {/* Category Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${colorOptions.find(c => c.name === category.color)?.class || "bg-gray-500"}`} />
                <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                <span className="text-sm text-gray-500">({category.skills.length} skills)</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsAddingSkill(category.id)}
                  className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  title="Ajouter un skill"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteCategory(category.id)}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Skills List */}
            <div className="p-4 space-y-3">
              {category.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
                >
                  <GripVertical className="w-4 h-4 text-gray-600 cursor-move" />
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white font-medium">{skill.name}</span>
                      <span className="text-sm text-cyan-400">{skill.value}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${colorOptions.find(c => c.name === category.color)?.class || "bg-gray-500"}`}
                        style={{ width: `${skill.value}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => setEditingSkill(skill.id)}
                      className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-white/10"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteSkill(category.id, skill.id)}
                      className="p-1.5 rounded text-gray-400 hover:text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Add Skill Form */}
              {isAddingSkill === category.id && (
                <motion.form
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={(e) => handleAddSkill(e, category.id)}
                  className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 space-y-3"
                >
                  <input
                    name="name"
                    required
                    placeholder="Nom de la compétence"
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-purple-500/50 focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      name="value"
                      type="number"
                      min="0"
                      max="100"
                      required
                      placeholder="Niveau %"
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-purple-500/50 focus:outline-none"
                    />
                    <select
                      name="proficiency"
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:border-purple-500/50 focus:outline-none"
                    >
                      <option value="BEGINNER">Débutant</option>
                      <option value="INTERMEDIATE">Intermédiaire</option>
                      <option value="ADVANCED">Avancé</option>
                      <option value="EXPERT">Expert</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-purple-600 rounded-lg text-white text-sm font-medium hover:bg-purple-500 transition-colors"
                    >
                      Ajouter
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAddingSkill(null)}
                      className="px-3 py-2 border border-white/10 rounded-lg text-gray-300 hover:text-white text-sm transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              )}

              {category.skills.length === 0 && (
                <p className="text-center text-gray-500 text-sm py-4">
                  Aucune compétence dans cette catégorie
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}