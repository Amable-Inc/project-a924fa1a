"use client"

import { useState } from "react"
import { Plus, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type Order = {
  id: string
  cliente: string
  productos: string
  total: number
  estado: "Pendiente" | "Procesando" | "Completado" | "Cancelado"
  fecha: string
}

const initialOrders: Order[] = [
  {
    id: "001",
    cliente: "Juan Pérez",
    productos: "Laptop, Mouse",
    total: 1200,
    estado: "Completado",
    fecha: "2024-03-10"
  },
  {
    id: "002",
    cliente: "María González",
    productos: "Teclado Mecánico",
    total: 150,
    estado: "Procesando",
    fecha: "2024-03-11"
  },
  {
    id: "003",
    cliente: "Carlos Rodríguez",
    productos: "Monitor 27\", Webcam",
    total: 450,
    estado: "Pendiente",
    fecha: "2024-03-12"
  }
]

export default function PedidosPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    cliente: "",
    productos: "",
    total: "",
    estado: "Pendiente" as Order["estado"],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const newOrder: Order = {
      id: String(orders.length + 1).padStart(3, "0"),
      cliente: formData.cliente,
      productos: formData.productos,
      total: parseFloat(formData.total),
      estado: formData.estado,
      fecha: new Date().toISOString().split("T")[0]
    }

    setOrders([newOrder, ...orders])
    setFormData({
      cliente: "",
      productos: "",
      total: "",
      estado: "Pendiente",
    })
    setIsDialogOpen(false)
  }

  const getEstadoColor = (estado: Order["estado"]) => {
    switch (estado) {
      case "Completado":
        return "bg-green-100 text-green-800"
      case "Procesando":
        return "bg-blue-100 text-blue-800"
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800"
      case "Cancelado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-zinc-900 rounded-lg">
              <Package className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-zinc-900">
                Dashboard de Pedidos
              </h1>
              <p className="text-zinc-600 mt-1">
                Gestiona y registra los pedidos de tu ecommerce
              </p>
            </div>
          </div>
          <Button onClick={() => setIsDialogOpen(true)}>
            <Plus className="h-4 w-4" />
            Nuevo Pedido
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-zinc-200">
            <p className="text-sm text-zinc-600 mb-1">Total Pedidos</p>
            <p className="text-2xl font-bold text-zinc-900">{orders.length}</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-zinc-200">
            <p className="text-sm text-zinc-600 mb-1">Pendientes</p>
            <p className="text-2xl font-bold text-yellow-600">
              {orders.filter(o => o.estado === "Pendiente").length}
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-zinc-200">
            <p className="text-sm text-zinc-600 mb-1">Procesando</p>
            <p className="text-2xl font-bold text-blue-600">
              {orders.filter(o => o.estado === "Procesando").length}
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-zinc-200">
            <p className="text-sm text-zinc-600 mb-1">Completados</p>
            <p className="text-2xl font-bold text-green-600">
              {orders.filter(o => o.estado === "Completado").length}
            </p>
          </div>
        </div>

        {/* Tabla de Pedidos */}
        <div className="bg-white rounded-lg shadow-sm border border-zinc-200">
          <div className="p-6 border-b border-zinc-200">
            <h2 className="text-xl font-semibold text-zinc-900">
              Lista de Pedidos
            </h2>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Productos</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Fecha</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">#{order.id}</TableCell>
                  <TableCell>{order.cliente}</TableCell>
                  <TableCell>{order.productos}</TableCell>
                  <TableCell>${order.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getEstadoColor(order.estado)}`}>
                      {order.estado}
                    </span>
                  </TableCell>
                  <TableCell>{order.fecha}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Dialog para Nuevo Pedido */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent onClose={() => setIsDialogOpen(false)}>
            <DialogHeader>
              <DialogTitle>Registrar Nuevo Pedido</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <label htmlFor="cliente" className="text-sm font-medium text-zinc-700">
                  Cliente
                </label>
                <Input
                  id="cliente"
                  placeholder="Nombre del cliente"
                  value={formData.cliente}
                  onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="productos" className="text-sm font-medium text-zinc-700">
                  Productos
                </label>
                <Input
                  id="productos"
                  placeholder="Ej: Laptop, Mouse, Teclado"
                  value={formData.productos}
                  onChange={(e) => setFormData({ ...formData, productos: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="total" className="text-sm font-medium text-zinc-700">
                  Total ($)
                </label>
                <Input
                  id="total"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.total}
                  onChange={(e) => setFormData({ ...formData, total: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="estado" className="text-sm font-medium text-zinc-700">
                  Estado
                </label>
                <select
                  id="estado"
                  className="flex h-10 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2"
                  value={formData.estado}
                  onChange={(e) => setFormData({ ...formData, estado: e.target.value as Order["estado"] })}
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="Procesando">Procesando</option>
                  <option value="Completado">Completado</option>
                  <option value="Cancelado">Cancelado</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  Registrar Pedido
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
