package com.example.friend.mapper;
import com.example.friend.pojo.Poem;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface PoemMapper {
    // 查询所有诗作（无分页）
    @Select("select * from poem")
    List<Poem> getAllPoem();

    // 根据诗人ID查询诗作（按创作年份排序）
    @Select("select * from poem where poet_id = #{poetId} order by creation_year asc")
    List<Poem> selectByPoetId(Integer poetId);

    // 根据ID查询诗作详情
    @Select("select * from poem where id = #{id}")
    Poem selectById(Integer id);

    // 新增诗作
    @Insert("insert into poem(title, content, poet_id, creation_year) " +
            "values(#{title}, #{content}, #{poetId}, #{creationYear});") // 参数改为驼峰
    Integer insert(Poem poem);

    // 修改诗作
    @Update("update poem set title = #{title}, content = #{content}, " +
            "creation_year = #{creationYear}, poet_id = #{poetId} where id = #{id}") // 参数改为驼峰
    Integer update(Poem poem);

    // 删除诗作
    @Delete("delete from poem where id = #{id}")
    Integer delete(Integer id);

    // 根据诗人ID删除所有关联诗歌
    @Delete("delete from poem where poet_id = #{poetId}")
    Integer deleteByPoetId(Integer poetId);
}