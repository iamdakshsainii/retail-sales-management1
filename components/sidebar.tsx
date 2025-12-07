"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronRight, LayoutDashboard, Compass, Inbox, FolderOpen, FileText, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface NavItem {
  label: string
  icon?: React.ReactNode
  href?: string
  children?: { label: string; href?: string }[]
}

const navItems: NavItem[] = [
  { label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { label: "Nexus", icon: <Compass className="h-4 w-4" /> },
  { label: "Intake", icon: <Inbox className="h-4 w-4" /> },
  {
    label: "Services",
    icon: <FolderOpen className="h-4 w-4" />,
    children: [{ label: "Pre-active" }, { label: "Active" }, { label: "Blocked" }, { label: "Closed" }],
  },
  {
    label: "Invoices",
    icon: <FileText className="h-4 w-4" />,
    children: [{ label: "Proforma Invoices" }, { label: "Final Invoices" }],
  },
]

export function Sidebar() {
  const [expandedItems, setExpandedItems] = useState<string[]>(["Services", "Invoices"])
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) => (prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]))
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo/Brand - updated styling for better contrast */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
            <span className="text-sidebar-primary-foreground font-bold text-sm">V</span>
          </div>
          <div>
            <h2 className="font-semibold text-sidebar-foreground">Vault</h2>
            <p className="text-xs text-sidebar-foreground/60">Anurag Yadav</p>
          </div>
          <ChevronDown className="h-4 w-4 text-sidebar-foreground/60 ml-auto" />
        </div>
      </div>

      {/* Navigation - improved hover states and contrast */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <div key={item.label}>
            <button
              onClick={() => item.children && toggleExpand(item.label)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                item.children && expandedItems.includes(item.label) && "bg-sidebar-accent/50",
              )}
            >
              {item.icon}
              <span className="flex-1 text-left">{item.label}</span>
              {item.children &&
                (expandedItems.includes(item.label) ? (
                  <ChevronDown className="h-4 w-4 text-sidebar-foreground/60" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-sidebar-foreground/60" />
                ))}
            </button>
            {item.children && expandedItems.includes(item.label) && (
              <div className="ml-7 mt-1 space-y-1">
                {item.children.map((child) => (
                  <button
                    key={child.label}
                    className="w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
                  >
                    <span>{child.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen w-64 bg-sidebar border-r border-sidebar-border transition-transform lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <SidebarContent />
      </aside>
    </>
  )
}
