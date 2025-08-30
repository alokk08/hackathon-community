import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound } from "next/navigation"
import { Code2, TerminalSquare, Trophy, Target } from "lucide-react"
import { CountUp } from "@/components/count-up"
import { PlusOneBurst } from "@/components/plus-one-burst"

type Params = { params: Promise<{ member: string }> }

const MEMBERS = {
  "alok-kumar": {
    name: "Alok Kumar",
    role: "Team Head & Main Coder/Programmer",
    skills: [
      "AI Automation",
      "Java Expert",
      "Python Expert",
      "API Developer",
      "Android App Developer",
      "Expert Thinker",
      "Problem Solver",
      "Ethical Hacker",
    ],
    avatar: "/images/alok-kumar-avatar.png",
  },
  "kartik-yadav": {
    name: "Kartik Yadav",
    role: "Team Project Head",
    skills: ["C++ Expert", "JavaScript Expert", "Python Expert", "API Developer", "Problem Solver", "Ethical Hacker"],
    avatar: "/images/kartik-yadav-avatar.png",
  },
  "aakriti-verma": {
    name: "Aakriti Verma",
    role: "Team Technical Head",
    skills: [
      "C++ Expert",
      "Java Expert",
      "Python Expert",
      "C# Expert",
      "Game Developer",
      "Ethical Hacker",
      "Problem Solver",
    ],
    avatar: "/images/aakriti-verma-avatar.png",
  },
} as const

export default async function MemberDashboardPage({ params }: Params) {
  const { member: memberSlug } = await params
  const member = MEMBERS[memberSlug as keyof typeof MEMBERS]
  if (!member) return notFound()
  const isAlok = memberSlug === "alok-kumar"

  return (
    <main className="min-h-dvh bg-background">
      <header className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src={member.avatar || "/placeholder.svg"}
              alt={`${member.name} profile picture`}
              width={56}
              height={56}
              className="rounded-full"
            />
            <div>
              <h1 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                <Code2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                {member.name}
              </h1>
              {isAlok ? (
                <p className="text-xs text-emerald-400/90">S/O S.I. Ram Bhawan Prajapati</p>
              ) : (
                <p className="text-sm text-muted-foreground">{member.role}</p>
              )}
              {isAlok ? <p className="text-sm text-muted-foreground">{member.role}</p> : null}
            </div>
          </div>
          <Badge className="bg-cyan-100 hover:bg-cyan-100 text-white">Total Team Points: 4 Cr.</Badge>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-8 grid gap-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-cyan-500/30">
            <CardHeader>
              <CardTitle>Total Hackathons</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-bold">
              <CountUp from={0} to={93} duration={1400} />
            </CardContent>
          </Card>
          <Card className="border-cyan-500/30">
            <CardHeader>
              <CardTitle>Upcoming Hackathon</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-1">
              <p className="font-medium">International Google Champ Hackathon</p>
              <p className="text-sm text-muted-foreground">by Google</p>
            </CardContent>
          </Card>
          <Card className="border-cyan-500/30">
            <CardHeader>
              <CardTitle>Spending Overview</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-1">
              <p className="flex items-baseline gap-2">
                <span className="font-semibold">Earned:</span>
                <span className="relative inline-flex items-center">
                  <CountUp
                    from={3}
                    to={4}
                    suffix=" Cr."
                    duration={1300}
                    startDelay={600}
                    className="text-emerald-400 font-bold"
                  />
                  {isAlok ? <PlusOneBurst className="z-20" delayMs={1100} /> : null}
                </span>
              </p>
              <p>
                <span className="font-semibold">Spend:</span> 1.34 Cr.
              </p>
            </CardContent>
          </Card>
        </div>

        {isAlok ? (
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-cyan-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                  Current Hackathon (Given)
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-1">
                <p className="font-medium">No Hackathon Given Now !!</p>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                  Current Hackathon Won
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-1">
                <p className="font-medium">Open AI Global Build Hackathon</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-sm text-muted-foreground">Cash Prize:</span>
                  <span className="text-xl font-bold text-emerald-400">3 Cr.</span>
                </div>
                <p className="text-sm text-muted-foreground">Recognition: Blue-tick Verified Winners</p>
              </CardContent>
            </Card>
          </div>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="border-cyan-500/30">
            <CardHeader>
              <CardTitle>Skills in Queue</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {member.skills.map((s) => (
                <Badge key={s} variant="outline" className="border-emerald-500/30 text-emerald-300">
                  {s}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30">
            <CardHeader>
              <CardTitle>Hackathon Results Summary</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              <p>
                1st Rank:{" "}
                <span className="font-semibold">
                  <CountUp from={0} to={43} duration={1100} />
                </span>{" "}
                hackathons
              </p>
              <p>
                2nd Rank:{" "}
                <span className="font-semibold">
                  <CountUp from={0} to={31} duration={1100} startDelay={150} />
                </span>{" "}
                hackathons
              </p>
              <p>
                3rd Rank:{" "}
                <span className="font-semibold">
                  <CountUp from={0} to={16} duration={1100} startDelay={300} />
                </span>{" "}
                hackathons
              </p>
              <p>
                Lost:{" "}
                <span className="font-semibold">
                  <CountUp from={0} to={3} duration={900} startDelay={450} />
                </span>{" "}
                hackathons
              </p>
              <p className="text-xs text-muted-foreground">Distribution based on historical participation.</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-cyan-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TerminalSquare className="h-5 w-5 text-cyan-400" aria-hidden="true" />
              Live Activity Log
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md bg-black/70 text-emerald-300 font-mono p-4 text-sm overflow-hidden">
              <p className="animate-pulse">{">"} initializing profile... ok</p>
              <p>[auth] scope: team:squid-techs member: {member.name.toLowerCase().replaceAll(" ", "_")}</p>
              <p>[stats] solved=1342, prs=293, reviews=874, uptime=99.99%</p>
              <p>[build] pipeline #227 passed in 34s</p>
              <p className="opacity-80">[security] 0 vulnerabilities found</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
