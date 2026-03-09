import Link from "next/link"
import { Package } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg border border-zinc-200">
        <div className="flex items-center justify-center mb-8">
          <div className="p-4 bg-zinc-900 rounded-full">
            <Package className="h-12 w-12 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-center text-zinc-900 mb-2">
          Ecommerce Admin
        </h1>
        <p className="text-center text-zinc-600 mb-8">
          Sistema de gestión de pedidos
        </p>
        <Link
          href="/pedidos"
          className="flex items-center justify-center gap-2 w-full h-12 bg-zinc-900 text-white rounded-lg font-medium hover:bg-zinc-800 transition-colors"
        >
          <Package className="h-5 w-5" />
          Ir al Dashboard de Pedidos
        </Link>
      </div>
    </div>
  )
}
