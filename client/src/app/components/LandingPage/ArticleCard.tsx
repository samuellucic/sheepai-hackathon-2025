import Link from "next/link"
import { Card } from "@/components/ui/card"
import { ArrowUpRight } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

interface Topic {
  name: string
  percentage: number
  color: string
}

export interface Article {
  id: string
  title: string
  summary: string
  href: string
  topics: Topic[]
  recommendationScore: number
}

function valueToColor(value: number) {
  const r = Math.round(255 * (1 - value / 100))
  const g = Math.round(255 * (value / 100))
  return `rgb(${r}, ${g}, 0)`
}


interface ArticleCardProps {
  article: Article
}

export function ArticleCard({ article }: ArticleCardProps) {
  const chartData = [
    { name: "Score", value: article.recommendationScore },
    { name: "Remaining", value: 100 - article.recommendationScore },
  ]

  return (
    <Link href={article.href}>
      <Card className="h-full p-5 hover:bg-accent/5 hover:border-accent transition-all duration-200 group cursor-pointer">
        <div className="flex gap-4">
          <div className="flex-1 flex flex-col">
            <div className="flex items-start justify-between gap-2 mb-3">
              <h3 className="text-lg font-semibold leading-tight text-balance group-hover:text-accent transition-colors">
                {article.title}
              </h3>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed text-pretty mb-4">{article.summary}</p>

            <div className="flex flex-wrap gap-2 mt-auto">
              {article.topics.map((topic) => (
                <div
                  key={topic.name}
                  className="relative flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border overflow-hidden"
                  style={{
                    borderColor: topic.color,
                    color: topic.color,
                  }}
                >
                  {/* Background bar showing percentage */}
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      background: `linear-gradient(to right, ${topic.color} ${topic.percentage}%, transparent ${topic.percentage}%)`,
                    }}
                  />
                  <span className="relative z-10">{topic.name}</span>
                  <span className="relative z-10 text-[10px] opacity-70">{topic.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-1 flex-shrink-0">
            <div className="w-16 h-16 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={20}
                    outerRadius={30}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                  >
                    <Cell fill={valueToColor(article.recommendationScore)} />
                    <Cell fill="hsl(var(--muted))" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-semibold">{article.recommendationScore}%</span>
              </div>
            </div>
            <span className="text-[10px] text-muted-foreground text-center">Match</span>
          </div>
        </div>
      </Card>
    </Link>
  )
}
