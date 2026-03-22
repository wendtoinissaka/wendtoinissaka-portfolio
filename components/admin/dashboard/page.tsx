// app/admin/dashboard/page.tsx
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { signOut } from "@/auth"
import { LogOut, User } from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()
  
  // Protection côté serveur
  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/admin/login")
  }

  // Récupération données (exemple)
  const userCount = await prisma.user.count()

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500" />
            <h1 className="text-xl font-bold">Dashboard Admin</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <User className="w-4 h-4" />
              {session.user.email}
            </div>
            <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300 text-xs uppercase font-medium">
              {session.user.role}
            </span>
            
            <form action={async () => {
              "use server"
              await signOut({ redirectTo: "/admin/login" })
            }}>
              <button 
                type="submit"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-gray-300 hover:text-white hover:bg-white/5 hover:border-white/20 transition-all text-sm"
              >
                <LogOut className="w-4 h-4" />
                Déconnexion
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-gray-400 text-sm uppercase tracking-wider">Utilisateurs</h3>
            <p className="text-3xl font-bold text-white mt-2">{userCount}</p>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-gray-400 text-sm uppercase tracking-wider">Statut</h3>
            <p className="text-3xl font-bold text-green-400 mt-2">Actif</p>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-gray-400 text-sm uppercase tracking-wider">Dernière connexion</h3>
            <p className="text-lg font-medium text-white mt-2">
              {new Date().toLocaleDateString('fr-FR')}
            </p>
          </div>
        </div>

        {/* Content placeholder */}
        <div className="mt-8 bg-white/5 border border-white/10 rounded-xl p-8 text-center text-gray-500">
          <p>Dashboard content here</p>
          <p className="text-sm mt-2">Connecté en tant que {session.user.email}</p>
        </div>
      </main>
    </div>
  )
}