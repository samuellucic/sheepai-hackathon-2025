"use client";

import { Button } from "@/components/ui/button";
import { ArticleCard, Article } from "./ArticleCard";
import { Filter, Sparkles } from "lucide-react";

const MOCK_ARTICLES: Article[] = [
  {
    id: "1",
    title: "Critical Zero-Day Vulnerability Discovered in Popular Web Framework",
    summary: "Security researchers have identified a critical vulnerability affecting millions of websites. Patches are being released urgently.",
    href: "/article/1",
    topics: [
      { name: "cloud", percentage: 45, color: "#3b82f6" },
      { name: "ai", percentage: 30, color: "#8b5cf6" },
      { name: "javascript", percentage: 25, color: "#eab308" },
    ],
    recommendationScore: 0
  },
  {
    id: "2",
    title: "New Ransomware Strain Targets Healthcare Organizations",
    summary: "A sophisticated ransomware operation has been targeting hospitals and medical facilities across multiple countries.",
    href: "/article/2",
    topics: [
      { name: "ai", percentage: 60, color: "#8b5cf6" },
      { name: "cloud", percentage: 25, color: "#3b82f6" },
      { name: "python", percentage: 15, color: "#10b981" },
    ],
    recommendationScore: 100
  },
  {
    id: "3",
    title: "Major Cloud Provider Suffers Data Breach",
    summary: "Customer data potentially exposed in security incident. Company urges users to rotate credentials immediately.",
    href: "/article/3",
    topics: [
      { name: "javascript", percentage: 50, color: "#eab308" },
      { name: "cloud", percentage: 35, color: "#3b82f6" },
      { name: "ai", percentage: 15, color: "#8b5cf6" },
    ],
    recommendationScore: 67
  },
  {
    id: "4",
    title: "AI-Powered Phishing Attacks on the Rise",
    summary: "Threat actors leveraging large language models to craft more convincing phishing emails that bypass traditional filters.",
    href: "/article/4",
    topics: [],
    recommendationScore: 20
  },
  {
    id: "5",
    title: "Supply Chain Attack Compromises Popular NPM Package",
    summary: "Malicious code injected into widely-used dependency. Developers advised to audit their package-lock files.",
    href: "/article/5",
    topics: [],
    recommendationScore: 0
  },
  {
    id: "6",
    title: "Government Agencies Warn of State-Sponsored Cyber Campaign",
    summary: "Joint advisory released detailing tactics and indicators of compromise from advanced persistent threat group.",
    href: "/article/6",
    topics: [],
    recommendationScore: 53
  },
];

export function ArticlesSection() {
  return (
    <div className="h-full overflow-y-auto py-6">
      <div className="mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="flex items-center justify-end gap-2 mb-4">
          <Button variant="outline" size="sm">
            <Sparkles className="h-4 w-4 mr-2" />
            Personalize
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>

        <div className="flex flex-col gap-4">
          {[...MOCK_ARTICLES]
            .sort((a, b) => b.recommendationScore - a.recommendationScore)
            .map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
        </div>
      </div>
    </div>
  );
}
