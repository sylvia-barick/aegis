"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useEffect } from "react"

interface GlassModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  className?: string
  size?: "sm" | "md" | "lg" | "xl" | "full"
  variant?: "default" | "neon" | "cyber" | "hologram"
}

export function GlassModal({
  isOpen,
  onClose,
  title,
  children,
  className,
  size = "md",
  variant = "default",
}: GlassModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [isOpen, onClose])

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[95vw] max-h-[95vh]",
  }

  const variantClasses = {
    default: "glass-ultra border border-white/10",
    neon: "glass-ultra border border-[#00f5ff]/30 neon-glow text-[#00f5ff]",
    cyber: "glass-ultra border border-[#ff3b3b]/30 cyber-glow",
    hologram: "hologram-effect border border-white/20",
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={cn(
              "relative w-full rounded-2xl backdrop-blur-xl shadow-2xl",
              sizeClasses[size],
              variantClasses[variant],
              className
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            {title && (
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h2 className="text-xl font-semibold text-white">
                  {title}
                </h2>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Content */}
            <div className={cn("p-6", title ? "pt-0" : "")}>
              {children}
            </div>

            {/* Close button (if no title) */}
            {!title && (
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "default",
}: {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title?: string
  message: string
  confirmText?: string
  cancelText?: string
  variant?: "default" | "danger"
}) {
  const handleConfirm = () => {
    onConfirm()
    onClose()
  }

  return (
    <GlassModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      variant={variant === "danger" ? "neon" : "default"}
    >
      <div className="space-y-6">
        <p className="text-gray-300 leading-relaxed">
          {message}
        </p>
        
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg glass border border-white/10 text-gray-300 hover:text-white hover:bg-white/5 transition-all"
          >
            {cancelText}
          </button>
          <button
            onClick={handleConfirm}
            className={cn(
              "px-4 py-2 rounded-lg font-medium transition-all",
              variant === "danger"
                ? "bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30 neon-glow"
                : "bg-[#00f5ff]/20 border border-[#00f5ff]/30 text-[#00f5ff] hover:bg-[#00f5ff]/30 neon-glow"
            )}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </GlassModal>
  )
}

export function ImageModal({
  isOpen,
  onClose,
  src,
  alt,
  title,
}: {
  isOpen: boolean
  onClose: () => void
  src: string
  alt: string
  title?: string
}) {
  return (
    <GlassModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="full"
      variant="hologram"
    >
      <div className="flex items-center justify-center">
        <img
          src={src}
          alt={alt}
          className="max-w-full max-h-[70vh] object-contain rounded-lg"
        />
      </div>
    </GlassModal>
  )
}