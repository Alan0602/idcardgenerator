"use client"
import { Download } from "lucide-react"
import Image from "next/image"

interface PendingID {
  id: string
  photo: string
  name: string
  idNumber: string
  address: string
}

interface IDTableProps {
  data: PendingID[]
  onGenerate: (id: PendingID) => void
}

export function IDTable({ data, onGenerate }: IDTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border bg-muted/50">
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Photo</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">ID Number</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Address</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={item.id}
              className={`border-b border-border transition-colors hover:bg-muted/30 ${
                index % 2 === 0 ? "bg-background" : "bg-muted/10"
              }`}
            >
              <td className="px-6 py-4">
                <Image
                  src={item.photo || "/placeholder.svg"}
                  alt={item.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-lg object-cover"
                />
              </td>
              <td className="px-6 py-4 text-sm font-medium text-foreground">{item.name}</td>
              <td className="px-6 py-4 text-sm text-muted-foreground">{item.idNumber}</td>
              <td className="px-6 py-4 text-sm text-muted-foreground">{item.address}</td>
              <td className="px-6 py-4">
                <button
                  onClick={() => onGenerate(item)}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:shadow-lg hover:scale-105 active:scale-95"
                >
                  <Download className="h-4 w-4" />
                  Generate
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {data.length === 0 && (
        <div className="px-6 py-12 text-center">
          <p className="text-muted-foreground">No pending IDs found</p>
        </div>
      )}
    </div>
  )
}
