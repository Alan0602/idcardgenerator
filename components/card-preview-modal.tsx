"use client"

import { useRef } from "react"
import Image from "next/image"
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
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready
      }

      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        useCORS: true,
        imageTimeout: 0,
        backgroundColor: "#ffffff",
        onclone: (doc) => {
          const el = doc.getElementById("card-capture") as HTMLElement | null
          if (el) {
            el.style.boxShadow = "none"
            el.style.filter = "none"
            el.style.backgroundColor = "#ffffff"

            const img = el.querySelector("img") as HTMLElement | null
            if (img) {
              img.style.borderColor = "rgba(0,0,0,0.2)"
            }
          }
        },
      })

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: [85.6, 53.98],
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
            id="card-capture"
            ref={cardRef}
            className="relative h-64 w-96 rounded-xl bg-white p-6 text-black shadow-xl overflow-hidden border border-black"
            style={{
              aspectRatio: "85.6 / 53.98",
            }}
          >
            {/* Card Content */}
            <div className="flex h-full flex-col justify-between">
              {/* Top Section - Photo and Name */}
              <div className="flex gap-4">
                <Image
                  src={data.photo || "/placeholder.svg"}
                  alt={data.name}
                  width={96}
                  height={96}
                  className="h-24 w-24 rounded-lg object-cover border-2 border-black/20"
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
                <div className="h-12 w-24 rounded bg-white flex items-center justify-center">
                  <svg className="h-10 w-20 text-black" viewBox="0 0 100 40" fill="currentColor">
                    <rect x="0" y="0" width="4" height="40" />
                    <rect x="6" y="0" width="2" height="40" />
                    <rect x="10" y="0" width="6" height="40" />
                    <rect x="18" y="0" width="2" height="40" />
                    <rect x="22" y="0" width="4" height="40" />
                    <rect x="28" y="0" width="2" height="40" />
                    <rect x="32" y="0" width="6" height="40" />
                    <rect x="40" y="0" width="2" height="40" />
                    <rect x="44" y="0" width="4" height="40" />
                    <rect x="50" y="0" width="2" height="40" />
                    <rect x="54" y="0" width="6" height="40" />
                    <rect x="62" y="0" width="2" height="40" />
                    <rect x="66" y="0" width="4" height="40" />
                    <rect x="72" y="0" width="2" height="40" />
                    <rect x="76" y="0" width="6" height="40" />
                    <rect x="84" y="0" width="2" height="40" />
                    <rect x="88" y="0" width="4" height="40" />
                    <rect x="94" y="0" width="2" height="40" />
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
