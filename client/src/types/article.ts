export interface ArticleTopic {
  perc: string;
  name: string;
}

export interface ArticleOverviewItem {
  subtitle: string;
  text: string;
}

export interface Article {
  id: string;
  title: string;
  url: string;
  imageUrl?: string;
  summaryAi: string;
  overviewAi: {
    items: ArticleOverviewItem[];
  };
  topicsAi: {
    topics_ai: ArticleTopic[];
  };
}
