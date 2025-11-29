package hr.sheepai.app.core.entity;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class OverviewAi {

    @Field(type = FieldType.Text)
    private String subtitle;

    @Field(type = FieldType.Text)
    private String text;
}
