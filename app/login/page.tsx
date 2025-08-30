"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const TEAM_ID = "squidtechs04"
const TEAM_PASSWORD = "534250@squid"

export default function TeamLoginPage() {
  const router = useRouter()
  const [teamId, setTeamId] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (teamId === TEAM_ID && password === TEAM_PASSWORD) {
      try {
        if (typeof window !== "undefined") {
          localStorage.setItem("squidtechs.teamLoggedIn", "true")
        }
      } catch {}
      router.push("/congrats")
    } else {
      setError("Invalid team credentials. Please check Team ID or Password.")
    }
  }

  return (
    <main className="min-h-dvh flex items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-balance">International Hackathon Community</CardTitle>
          <CardDescription>Login with your team credentials to continue.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="teamId">Team ID</Label>
              <Input
                id="teamId"
                placeholder="Enter your team ID"
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
            {error ? (
              <p className="text-sm text-red-600" role="alert">
                {error}
              </p>
            ) : null}
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
