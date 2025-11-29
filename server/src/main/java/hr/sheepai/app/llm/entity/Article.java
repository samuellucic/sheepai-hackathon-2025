package hr.sheepai.app.llm.entity;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import org.springframework.data.annotation.Id;
import org.springframework.data.elasticsearch.annotations.Document;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;

import java.util.List;

@Document(indexName = "articles")
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString
public class Article {

    @Id
    @Field(type = FieldType.Text)
    private String id;

    @Field(type = FieldType.Text)
    private String source;

    @Field(type = FieldType.Text)
    private String title;

    @Field(type = FieldType.Text)
    private String url;

    @Field(type = FieldType.Text)
    private String summary;

    @Field(type = FieldType.Text)
    private List<String> categories;

    @Field(name = "published_at", type = FieldType.Date)
    private String publishedAt;

    @Field(name = "ingested_at", type = FieldType.Date)
    private String ingestedAt;

    @Field(type = FieldType.Text)
    private String content;

    @Field(name = "image_url", type = FieldType.Text)
    private String imageUrl;

    @Field(name = "topics_ai", type = FieldType.Nested)
    private List<TopicAi> topicsAi;

    @Field(name = "summary_ai", type = FieldType.Text)
    private String summaryAi;

    @Field(type = FieldType.Text)
    private List<String> keywords;

    @Field(type = FieldType.Text)
    private List<String> topics;

    @Field(name = "overview_ai", type = FieldType.Object)
    private OverviewAi overviewAi;
}
