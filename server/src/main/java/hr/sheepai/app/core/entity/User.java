package hr.sheepai.app.core.entity;

import hr.sheepai.app.llm.entity.enumeration.FrequencyType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.elasticsearch.annotations.Document;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;
import org.springframework.lang.Nullable;

import java.time.Instant;
import java.util.List;

@Document(indexName = "users")
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class User {

    @Id
    @Field(type = FieldType.Text)
    private String username;

    @Field(type = FieldType.Text)
    private String role;

    @Field(type = FieldType.Text)
    private List<String> interests;

    @Field(type = FieldType.Text)
    private String experience;

    @Field(type = FieldType.Text, name = "content_depth")
    private String contentDepth;

    @Field(type = FieldType.Text, name = "primary_goal")
    private String primaryGoal;

    @Field(type = FieldType.Keyword, storeNullValue = true)
    private FrequencyType frequency;

    @Field(type = FieldType.Date, storeNullValue = true)
    @Nullable
    private Instant lastNotifiedAt;

    @Field(type = FieldType.Text, name = "article_ids")
    private List<String> articleIds;
}
