"use client"

import { useEffect, useState } from "react"
import LoginPage from "@/components/auth/LoginPage"
import ChatInterface from "@/components/chat/ChatInterface"
import HomePage from "@/components/HomePage"

export default function Home() {
  const [user, setUser] = useState<{ userId: string; username: string; role: string } | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showHome, setShowHome] = useState(true)

  useEffect(() => {
    const savedUser = sessionStorage.getItem("henry-squad-user")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
        setShowHome(false)
      } catch {
        sessionStorage.removeItem("henry-squad-user")
      }
    }
    setIsLoading(false)
  }, [])

  const handleLogin = (userData: { userId: string; username: string; role: string }) => {
    sessionStorage.setItem("henry-squad-user", JSON.stringify(userData))
    setUser(userData)
    setShowHome(false)
  }

  const handleLogout = () => {
    sessionStorage.removeItem("henry-squad-user")
    setUser(null)
    setShowHome(true)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-4xl mx-auto mb-4 animate-bounce">
            🤖
          </div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    )
  }

  if (showHome && !user) {
    return <HomePage onGetStarted={() => setShowHome(false)} />
  }

  return (
    <>
      {user ? (
        <ChatInterface user={user} onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} onBackHome={() => setShowHome(true)} />
      )}
    </>
  )
}
