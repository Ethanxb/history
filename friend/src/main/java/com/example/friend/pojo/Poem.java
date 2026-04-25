package com.example.friend.pojo;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Data
@Entity
public class Poem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String title; // 诗作标题（如 “静夜思”）
    private String content; // 诗作内容（分行存储，如 “床前明月光，疑是地上霜...”）
    private Integer poetId; // 外键，关联poet表的id（原poet_id改为poetId）
    private Integer creationYear; // 创作年份（原creation_year改为creationYear）
}