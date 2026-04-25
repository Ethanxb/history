package com.example.friend.mapper;
import com.example.friend.pojo.Poet;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface PoetMapper {
    @Select("select * from poet")
    List<Poet> getAllPoet();

    // 新增：添加sex和special_introduction字段
    @Insert("insert into poet(name, short_name, image, introduction, birthdeath, birth_place, works, honorific, works_count, sex, special_introduction) " +
            "values(#{name}, #{shortName}, #{image}, #{introduction}, #{birthdeath}, #{birthPlace}, #{works}, #{honorific}, #{worksCount}, #{sex}, #{specialIntroduction});")
    @Options(useGeneratedKeys = true, keyProperty = "id")
    Integer addPoet(Poet poet);

    @Delete("delete from poet where id = #{id}")
    Integer deletePoet(Integer id);

    // 新增：添加sex和special_introduction字段的更新
    @Update("update poet set name = #{name}, short_name = #{shortName}, image = #{image}, introduction = #{introduction}, " +
            "birthdeath = #{birthdeath}, birth_place = #{birthPlace}, works = #{works}, honorific = #{honorific}, " +
            "works_count = #{worksCount}, sex = #{sex}, special_introduction = #{specialIntroduction} where id = #{id}")
    Integer updatePoet(Poet poet);

    @Select("select * from poet where id = #{id}")
    Poet selectById(Integer id);
}