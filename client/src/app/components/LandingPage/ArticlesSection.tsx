"use client";

import { ArticleCard, Article } from "./ArticleCard";

// Mock data - will be replaced with real data later
const MOCK_ARTICLES: Article[] = [
  {
    id: "1",
    title: "Critical Zero-Day Vulnerability Discovered in Popular Web Framework",
    summary: "Security researchers have identified a critical vulnerability affecting millions of websites. Patches are being released urgently.",
    url: "#",
  },
  {
    id: "2",
    title: "New Ransomware Strain Targets Healthcare Organizations",
    summary: "A sophisticated ransomware operation has been targeting hospitals and medical facilities across multiple countries.",
    url: "#",
  },
  {
    id: "3",
    title: "Major Cloud Provider Suffers Data Breach",
    summary: "Customer data potentially exposed in security incident. Company urges users to rotate credentials immediately.",
    url: "#",
  },
  {
    id: "4",
    title: "AI-Powered Phishing Attacks on the Rise",
    summary: "Threat actors leveraging large language models to craft more convincing phishing emails that bypass traditional filters.",
    url: "#",
  },
  {
    id: "5",
    title: "Supply Chain Attack Compromises Popular NPM Package",
    summary: "Malicious code injected into widely-used dependency. Developers advised to audit their package-lock files.",
    url: "#",
  },
  {
    id: "6",
    title: "Government Agencies Warn of State-Sponsored Cyber Campaign",
    summary: "Joint advisory released detailing tactics and indicators of compromise from advanced persistent threat group.",
    url: "#",
  },
];

export function ArticlesSection() {
  return (
    <div className="h-full overflow-y-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_ARTICLES.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
