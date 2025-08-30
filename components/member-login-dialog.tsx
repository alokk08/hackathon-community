"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type MemberKey = "alok-kumar" | "kartik-yadav" | "aakriti-verma"

const strictCreds = {
  "alok-kumar": { id: "alokkumar@squidtechs", password: "534250@alok" },
} as const

export function MemberLoginDialog({
  memberKey,
  memberName,
  trigger,
}: {
  memberKey: MemberKey
  memberName: string
  trigger: React.ReactNode
}) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [userId, setUserId] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)

  const isStrict = memberKey in strictCreds

  const onLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (isStrict) {
      if (userId === strictCreds["alok-kumar"].id && password === strictCreds["alok-kumar"].password) {
        setOpen(false)
        router.push(`/members/${memberKey}/dashboard`)
      } else {
        setError("Invalid credentials.")
      }
    } else {
      if (userId.trim().length > 0 && password.trim().length > 0) {
        setOpen(false)
        router.push(`/members/${memberKey}/dashboard`)
      } else {
        setError("Please enter your credentials.")
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Login {memberName}</DialogTitle>
          <DialogDescription>Authentication with the International Hackathon Community</DialogDescription>
        </DialogHeader>
        <form onSubmit={onLogin} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="uid">ID</Label>
            <Input
              id="uid"
              placeholder="Enter your ID"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="pw">Password</Label>
            <Input
              id="pw"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          {error ? (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit">Login</Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
