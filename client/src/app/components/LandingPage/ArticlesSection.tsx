"use client";

import { ArticleCard, Article } from "./ArticleCard";

const MOCK_ARTICLES: Article[] = [
  {
    id: "1",
    title: "Critical Zero-Day Vulnerability Discovered in Popular Web Framework",
    summary:
      "Security researchers have identified a critical vulnerability affecting millions of websites. Patches are being released urgently.",
    href: "/article/1",
  },
  {
    id: "2",
    title: "New Ransomware Strain Targets Healthcare Organizations",
    summary:
      "A sophisticated ransomware operation has been targeting hospitals and medical facilities across multiple countries.",
    href: "/article/2",
  },
  {
    id: "3",
    title: "Major Cloud Provider Suffers Data Breach",
    summary:
      "Customer data potentially exposed in security incident. Company urges users to rotate credentials immediately.",
    href: "/article/3",
  },
  {
    id: "4",
    title: "AI-Powered Phishing Attacks on the Rise",
    summary:
      "Threat actors leveraging large language models to craft more convincing phishing emails that bypass traditional filters.",
    href: "/article/4",
  },
  {
    id: "5",
    title: "Supply Chain Attack Compromises Popular NPM Package",
    summary:
      "Malicious code injected into widely-used dependency. Developers advised to audit their package-lock files.",
    href: "/article/5",
  },
  {
    id: "6",
    title: "Government Agencies Warn of State-Sponsored Cyber Campaign",
    summary:
      "Joint advisory released detailing tactics and indicators of compromise from advanced persistent threat group.",
    href: "/article/6",
  },
];

export function ArticlesSection() {
  return (
    <div className="h-full overflow-y-auto py-6">
      <div className="mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="flex flex-col gap-4">
          {MOCK_ARTICLES.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}
