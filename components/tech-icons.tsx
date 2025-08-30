"use client"

import type React from "react"

import { Badge } from "@/components/ui/badge"
import {
  Code2,
  Terminal,
  Cpu,
  BrainCircuit,
  Database,
  GitBranch,
  Globe,
  ShieldCheck,
  Boxes,
  Rocket,
  Binary,
  Workflow,
} from "lucide-react"

const techs: { label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "Java", Icon: Code2 },
  { label: "Python", Icon: BrainCircuit },
  { label: "C++", Icon: Cpu },
  { label: "JavaScript", Icon: Globe },
  { label: "C#", Icon: Boxes },
  { label: "APIs", Icon: GitBranch },
  { label: "Databases", Icon: Database },
  { label: "Scripting", Icon: Terminal },
  { label: "Security", Icon: ShieldCheck },
  { label: "Algorithms", Icon: Binary },
  { label: "Dev Workflow", Icon: Workflow },
  { label: "Deployment", Icon: Rocket },
]

export function TechIcons() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {techs.map(({ label, Icon }) => (
        <Badge
          key={label}
          variant="outline"
          className="justify-start gap-2 border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10"
        >
          <Icon className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span className="font-mono">{label}</span>
        </Badge>
      ))}
    </div>
  )
}
