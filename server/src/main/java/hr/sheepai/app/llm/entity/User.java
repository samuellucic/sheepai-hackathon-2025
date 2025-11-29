package hr.sheepai.app.llm.entity;

import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.elasticsearch.annotations.Document;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;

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

    @Field(type = FieldType.Object)
    private Preferences preferences;

    @Field(type = FieldType.Text, name = "article_ids")
    private List<String> articleIds;
}
