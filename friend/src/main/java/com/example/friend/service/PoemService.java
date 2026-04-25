package com.example.friend.service;
import com.example.friend.pojo.Poem;
import com.example.friend.pojo.PageParam;
import com.example.friend.pojo.PageResult;
import java.util.List;

public interface PoemService {
    // 分页查询（支持诗人ID筛选）
    PageResult<Poem> getPoemPage(PageParam pageParam, Integer poetId);

    // 查询所有诗作（无分页）
    List<Poem> getAllPoem();

    // 根据ID查询诗作
    Poem getPoemById(Integer id);

    // 根据诗人ID查询诗作
    List<Poem> findByPoetId(Integer poetId);

    // 新增诗作
    Integer addPoem(Poem poem);

    // 修改诗作
    Integer updatePoem(Poem poem);

    // 删除诗作
    Integer deletePoem(Integer id);

    // 新增：根据诗人ID删除所有关联诗歌
    Integer deleteByPoetId(Integer poetId);
}