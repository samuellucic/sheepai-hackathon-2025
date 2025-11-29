package hr.sheepai.app.llm.entity;

import hr.sheepai.app.llm.entity.enumeration.FrequencyType;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString
public class Preferences {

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

    @Field(type = FieldType.Keyword)
    private FrequencyType frequency;
}
