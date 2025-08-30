import { ParticlesConfetti } from "@/components/particles-confetti"
import { MemberCard } from "@/components/member-card"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Code2, CheckCircle2, ShieldCheck, Timer, Trophy } from "lucide-react"
import { TypingText } from "@/components/typing-text"
import { CodeRainBackground } from "@/components/code-rain-background"
import { TechIcons } from "@/components/tech-icons"

export default function CongratsPage() {
  return (
    <main className="relative min-h-dvh bg-background">
      {/* Background effects */}
      <CodeRainBackground />
      <ParticlesConfetti />

      <header className="relative z-10 border-b">
        <div className="mx-auto max-w-6xl px-4 py-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-balance flex items-center gap-2">
            <Code2 className="h-6 w-6 text-emerald-400" aria-hidden="true" />
            International Hackathon Community
          </h1>
          <Badge className="bg-cyan-600 hover:bg-cyan-600 text-white">Total Team Points: 20 Cr.</Badge>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-6xl px-4 py-10 grid gap-8">
        <div className="grid gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight text-pretty">
              <TypingText
                text="Congratulations, Squid Techs!"
                startDelay={200}
                speed={28}
                className="text-foreground"
                ariaLabel="Congratulations, Squid Techs!"
              />
            </h2>
            <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Blue tick verified
            </Badge>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            <TypingText
              text="Winning a hackathon with the cash prize / team points: 3 Cr."
              startDelay={1800}
              speed={24}
              className="text-lg md:text-xl"
              ariaLabel="Winning a hackathon with the cash prize / team points: 3 Cr."
            />
          </p>

          <div className="grid gap-2">
            <p className="text-pretty">
              Squid Techs (team registered to the hackathon community in year 2022) — your team is qualified for the
              Biggest Hackathon organized by Google in February. Hope you all will give your best in that too.
            </p>
            <p className="text-pretty">
              Your performance in this was fabulous — you have won just by <strong>1.5 sec</strong> of submission and
              your time complexity of <strong>O(1)</strong>. All the very best for your future and keep going.
            </p>
          </div>
        </div>

        {/* Tech icons / skills */}
        <div className="grid gap-3">
          <p className="font-mono text-sm text-muted-foreground">Stacks & Skills</p>
          <TechIcons />
        </div>

        {/* Complete Hackathon View */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-cyan-500/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Timer className="h-5 w-5 text-cyan-400" aria-hidden="true" /> Timeline
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm grid gap-2">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Ideation → Team Formation
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Coding Sprint → API Integration
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Submission (won by 1.5 sec)
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Judging → Leaderboard → Award
              </div>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-cyan-400" aria-hidden="true" /> Rules & Sponsors
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <ul className="grid gap-1 list-disc pl-5">
                <li>Original code, clean commits, readme required</li>
                <li>Performance evaluated on time and complexity</li>
                <li>Security-first: no leaked secrets</li>
              </ul>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="border-cyan-500/30">
                  Google
                </Badge>
                <Badge variant="secondary" className="border-cyan-500/30">
                  Community Partners
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-cyan-400" aria-hidden="true" /> Prize Pool
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm grid gap-2">
              <div className="flex items-center justify-between">
                <span>1st Prize</span>
                <span className="font-semibold text-emerald-300">3 Cr.</span>
              </div>
              <div className="flex items-center justify-between">
                <span>2nd Prize</span>
                <span className="font-semibold text-emerald-300">1 Cr.</span>
              </div>
              <div className="flex items-center justify-between">
                <span>3rd Prize</span>
                <span className="font-semibold text-emerald-300">50 Lakh</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Special Awards</span>
                <span className="font-semibold text-emerald-300">Innovation, UI/UX</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Members */}
        <div className="grid gap-1">
          <p className="font-medium">
            Team: "Squid Techs" — official hackathon community team,{" "}
            <span className="text-emerald-400 inline-flex items-center gap-1">
              Blue tick verified <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
          </p>
          <p className="text-sm text-muted-foreground">Click a member card to login and open their dashboard.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <MemberCard
            memberKey="alok-kumar"
            name="Alok Kumar"
            role="Team Head & Main Coder/Programmer"
            skills={[
              "AI Automation",
              "Java Expert",
              "Python Expert",
              "API Developer",
              "Android App Developer",
              "Expert Thinker",
              "Problem Solver",
              "Ethical Hacker",
            ]}
            prizeDisplay="Won 1 Cr."
          />
          <MemberCard
            memberKey="kartik-yadav"
            name="Kartik Yadav"
            role="Team Project Head"
            skills={[
              "C++ Expert",
              "JavaScript Expert",
              "Python Expert",
              "API Developer",
              "Problem Solver",
              "Ethical Hacker",
            ]}
            prizeDisplay="Won 1 Cr."
          />
          <MemberCard
            memberKey="aakriti-verma"
            name="Aakriti Verma"
            role="Team Technical Head"
            skills={[
              "C++ Expert",
              "Java Expert",
              "Python Expert",
              "C# Expert",
              "Game Developer",
              "Ethical Hacker",
              "Problem Solver",
            ]}
            prizeDisplay="Won 1 Cr."
          />
        </div>
      </section>
    </main>
  )
}
