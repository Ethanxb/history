package com.example.friend.mapper;

import com.example.friend.pojo.Life;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface LifeMapper {
    // 分页查询（按eventYear和sortOrder排序）
    @Select("select * from life order by event_year asc, sort_order asc")
    List<Life> selectAll();

    // 按诗人ID查询（按eventYear和sortOrder排序）
    @Select("select * from life where poet_id = #{poetId} order by event_year asc, sort_order asc")
    List<Life> selectByPoetId(Integer poetId);

    // 按诗人ID查询（仅按eventYear升序，用于重排序）
    @Select("select * from life where poet_id = #{poetId} order by event_year asc")
    List<Life> selectByPoetIdOrderByYear(Integer poetId);

    // 按ID查询
    @Select("select * from life where id = #{id}")
    Life selectById(Integer id);

    // 新增
    @Insert("insert into life(poet_id, event_year, description, sort_order) " +
            "values(#{poetId}, #{eventYear}, #{description}, #{sortOrder})")
    @Options(useGeneratedKeys = true, keyProperty = "id")
    Integer insert(Life life);

    // 更新
    @Update("update life set poet_id = #{poetId}, event_year = #{eventYear}, " +
            "description = #{description}, sort_order = #{sortOrder} where id = #{id}")
    Integer update(Life life);

    // 按ID删除
    @Delete("delete from life where id = #{id}")
    Integer delete(Integer id);

    // 按诗人ID删除所有事件
    @Delete("delete from life where poet_id = #{poetId}")
    Integer deleteByPoetId(Integer poetId);
}