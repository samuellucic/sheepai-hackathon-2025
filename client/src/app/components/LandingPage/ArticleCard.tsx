"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

export interface Article {
  id: string;
  title: string;
  summary: string;
  href: string;
}

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link href={article.href}>
      <Card className="h-full p-5 hover:bg-accent/5 hover:border-accent transition-all duration-200 group cursor-pointer">
        <div className="flex flex-col h-full">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="text-lg font-semibold leading-tight text-balance group-hover:text-accent transition-colors">
              {article.title}
            </h3>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0" />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
            {article.summary}
          </p>
        </div>
      </Card>
    </Link>
  );
}
