"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface Article {
  id: string;
  title: string;
  summary: string;
  url: string;
}

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <a href={article.url} target="_blank" rel="noopener noreferrer">
      <Card className="h-full hover:bg-muted/50 transition-colors cursor-pointer">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium line-clamp-2">
            {article.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {article.summary}
          </p>
        </CardContent>
      </Card>
    </a>
  );
}
