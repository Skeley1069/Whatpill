"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AuthModal } from "@/components/auth/auth-modal"
import { UserMenu } from "@/components/auth/user-menu"
import type { User } from "@/lib/auth"

interface ClientWrapperProps {
  user: User | null
  children: React.ReactNode
}

export function ClientWrapper({ user, children }: ClientWrapperProps) {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const handleAuthSuccess = () => {
    // Refresh the page to get the updated user state
    window.location.reload()
  }

  return (
    <>
      <div className="flex items-center gap-4">
        {user ? <UserMenu user={user} /> : <Button onClick={() => setIsAuthModalOpen(true)}>Sign In</Button>}
      </div>

      {children}

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} onSuccess={handleAuthSuccess} />
    </>
  )
}
