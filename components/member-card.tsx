"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MemberLoginDialog } from "./member-login-dialog"

export function MemberCard({
  memberKey,
  name,
  role,
  skills,
  prizeDisplay,
}: {
  memberKey: "alok-kumar" | "kartik-yadav" | "aakriti-verma"
  name: string
  role: string
  skills: string[]
  prizeDisplay: string
}) {
  return (
    <MemberLoginDialog
      memberKey={memberKey}
      memberName={name}
      trigger={
        <button className="text-left w-full">
          <Card className="h-full transition-colors hover:border-blue-600">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{name}</span>
                <Badge variant="secondary">{prizeDisplay}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <p className="text-sm text-muted-foreground">{role}</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <Badge key={s} variant="outline">
                    {s}
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-blue-700">Click to login & view dashboard</p>
            </CardContent>
          </Card>
        </button>
      }
    />
  )
}
