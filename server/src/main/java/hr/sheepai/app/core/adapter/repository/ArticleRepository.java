package hr.sheepai.app.core.adapter.repository;

import hr.sheepai.app.core.entity.Article;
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

    @Query("""
        {
          "sort": [
            { "publishedAt": { "order": "desc" } }
          ]
        }
    """)
    List<Article> findLatest(Pageable pageable);
}
