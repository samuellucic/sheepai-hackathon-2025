package hr.sheepai.app.llm.adapter.repository;

import hr.sheepai.app.llm.entity.Article;
import org.springframework.data.domain.Pageable;
import org.springframework.data.elasticsearch.annotations.Query;
import org.springframework.data.elasticsearch.repository.ElasticsearchRepository;

import java.util.List;

public interface ArticleRepository extends ElasticsearchRepository<Article, String> {

    @Query("""
        {
          "multi_match": {
            "query": "?0",
            "fields": ["title^3", "summary^2", "content"]
          }
        }
    """)
    List<Article> searchByMultiMatch(String query, Pageable pageable);
}
