package hr.sheepai.app.core.service.web.port;

import hr.sheepai.app.api.ArticleSummaryRecommendationApiDelegate;
import hr.sheepai.app.api.model.ArticleSummaryRecommendationRequestDto;
import hr.sheepai.app.api.model.ArticleSummaryRecommendationResponseInnerDto;
import hr.sheepai.app.common.stereotype.Port;
import hr.sheepai.app.core.service.ArticleRecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Optional;

@Port
@RequiredArgsConstructor
public class ArticleSummaryRecommendationDelegateImpl implements ArticleSummaryRecommendationApiDelegate {

    private final ArticleRecommendationService articleRecommendationService;

    @Override
    public ResponseEntity<List<ArticleSummaryRecommendationResponseInnerDto>> getArticleSummary(
            ArticleSummaryRecommendationRequestDto articleSummaryRecommendationRequestDto
    ) {
        return ResponseEntity.of(Optional.of(articleRecommendationService.recommendArticles(articleSummaryRecommendationRequestDto)));
    }
}
