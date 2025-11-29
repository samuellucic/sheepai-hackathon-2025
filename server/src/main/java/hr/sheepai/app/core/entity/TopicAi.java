package hr.sheepai.app.core.entity;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class TopicAi {

    @Field(type = FieldType.Text)
    private String name;

    @Field(type = FieldType.Double)
    private Double percentage;
}
