package com.example.friend.pojo;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Data
@Entity
public class Poet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;
    //性别
    private String sex;//性别
    private String shortName; // 唐代诗仙 | 浪漫主义巨匠 | 谪仙人
    private String image; // 人物图片
    //特殊简介
    private String specialIntroduction;//页面中 “盛唐奇才，诗坛谪仙” 内容
    private String introduction; // 生平简介
    private String birthdeath; // 生卒年
    private String birthPlace; // 出生地（修改：原birth_place改为birthPlace）
    private String works; // 代表作品
    private String honorific; // 尊称
    private String worksCount; // 传世数量（修改：原works_count改为worksCount）
}