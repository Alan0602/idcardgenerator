"use client"

import { useState } from "react"
import { IDTable } from "@/components/id-table"
import { CardPreviewModal } from "@/components/card-preview-modal"

interface PendingID {
  id: string
  photo: string
  name: string
  idNumber: string
  address: string
}

// Mock data - replace with actual data source
const mockData: PendingID[] = [
  {
    id: "1",
    photo: "/professional-headshot.png",
    name: "Sarah Johnson",
    idNumber: "ID-2024-001",
    address: "123 Main St, New York, NY 10001",
  },
  {
    id: "2",
    photo: "/professional-headshot.png",
    name: "Michael Chen",
    idNumber: "ID-2024-002",
    address: "456 Oak Ave, San Francisco, CA 94102",
  },
  {
    id: "3",
    photo: "/professional-headshot.png",
    name: "Emma Rodriguez",
    idNumber: "ID-2024-003",
    address: "789 Pine Rd, Austin, TX 78701",
  },
  {
    id: "4",
    photo: "/professional-headshot.png",
    name: "James Wilson",
    idNumber: "ID-2024-004",
    address: "321 Elm St, Boston, MA 02101",
  },
  {
    id: "5",
    photo: "/professional-headshot.png",
    name: "Lisa Anderson",
    idNumber: "ID-2024-005",
    address: "654 Maple Dr, Seattle, WA 98101",
  },
]

export default function Home() {
  const [selectedID, setSelectedID] = useState<PendingID | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredData = mockData.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.idNumber.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">ID Card Generator</h1>
          <p className="mt-2 text-muted-foreground">Manage and generate professional ID cards for your organization</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by name or ID number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-border bg-card px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Table */}
        <IDTable data={filteredData} onGenerate={setSelectedID} />
      </div>

      {/* Modal */}
      {selectedID && <CardPreviewModal data={selectedID} onClose={() => setSelectedID(null)} />}
    </main>
  )
}
