"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { X, Download } from "lucide-react"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"

interface PendingID {
  id: string
  photo: string
  name: string
  idNumber: string
  address: string
}

interface CardPreviewModalProps {
  data: PendingID
  onClose: () => void
}

export function CardPreviewModal({ data, onClose }: CardPreviewModalProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleDownloadPDF = async () => {
    if (!cardRef.current) return

    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        backgroundColor: "#ffffff",
      })

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: [85.6, 53.98], // CR80 card size
      })

      const imgData = canvas.toDataURL("image/png")
      pdf.addImage(imgData, "PNG", 0, 0, 85.6, 53.98)
      pdf.save(`${data.name}-ID-Card.pdf`)
    } catch (error) {
      console.error("Error generating PDF:", error)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-xl bg-card shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-xl font-semibold text-foreground">ID Card Preview</h2>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-muted transition-colors">
            <X className="h-5 w-5 text-foreground" />
          </button>
        </div>

        {/* Card Preview */}
        <div className="flex justify-center px-6 py-8">
          <div
            ref={cardRef}
            className="relative h-64 w-96 rounded-xl bg-gradient-to-br from-primary to-primary/80 p-6 text-primary-foreground shadow-xl"
            style={{
              aspectRatio: "85.6 / 53.98",
            }}
          >
            {/* Card Content */}
            <div className="flex h-full flex-col justify-between">
              {/* Top Section - Photo and Name */}
              <div className="flex gap-4">
                <img
                  src={data.photo || "/placeholder.svg"}
                  alt={data.name}
                  className="h-24 w-24 rounded-lg object-cover border-2 border-primary-foreground/20"
                />
                <div className="flex flex-col justify-center">
                  <p className="text-xs font-semibold opacity-75">EMPLOYEE ID</p>
                  <h3 className="text-lg font-bold">{data.name}</h3>
                </div>
              </div>

              {/* Middle Section - Details */}
              <div className="space-y-1 text-xs">
                <div>
                  <p className="opacity-75">ID Number</p>
                  <p className="font-semibold">{data.idNumber}</p>
                </div>
                <div>
                  <p className="opacity-75">Address</p>
                  <p className="font-semibold text-xs">{data.address}</p>
                </div>
              </div>

              {/* Bottom Section - Barcode/QR */}
              <div className="flex items-end justify-between">
                <div className="text-xs opacity-75">Valid ID</div>
                <div className="h-12 w-12 rounded bg-white/20 flex items-center justify-center">
                  <svg className="h-10 w-10 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="2" y="2" width="3" height="3" />
                    <rect x="6" y="2" width="3" height="3" />
                    <rect x="10" y="2" width="3" height="3" />
                    <rect x="14" y="2" width="3" height="3" />
                    <rect x="18" y="2" width="3" height="3" />
                    <rect x="2" y="6" width="3" height="3" />
                    <rect x="18" y="6" width="3" height="3" />
                    <rect x="2" y="10" width="3" height="3" />
                    <rect x="6" y="10" width="3" height="3" />
                    <rect x="10" y="10" width="3" height="3" />
                    <rect x="14" y="10" width="3" height="3" />
                    <rect x="18" y="10" width="3" height="3" />
                    <rect x="2" y="14" width="3" height="3" />
                    <rect x="18" y="14" width="3" height="3" />
                    <rect x="2" y="18" width="3" height="3" />
                    <rect x="6" y="18" width="3" height="3" />
                    <rect x="10" y="18" width="3" height="3" />
                    <rect x="14" y="18" width="3" height="3" />
                    <rect x="18" y="18" width="3" height="3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 border-t border-border px-6 py-4">
          <Button onClick={handleDownloadPDF} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
            <Download className="mr-2 h-4 w-4" />
            Download as PDF
          </Button>
          <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
