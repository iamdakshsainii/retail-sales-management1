import { Sidebar } from "@/components/sidebar"
import { SalesDashboard } from "@/components/sales-dashboard"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="lg:pl-64">
        <div className="p-6">
          <SalesDashboard />
        </div>
      </main>
    </div>
  )
}
