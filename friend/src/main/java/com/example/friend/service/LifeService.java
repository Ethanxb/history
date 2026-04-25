package com.example.friend.service;

import com.example.friend.pojo.Life;
import com.example.friend.pojo.PageParam;
import com.example.friend.pojo.PageResult;
import java.util.List;

public interface LifeService {
    // 分页查询（支持诗人ID筛选）
    PageResult<Life> getLifePage(PageParam pageParam, Integer poetId);

    // 查询所有事件
    List<Life> getAllLife();

    // 按诗人ID查询事件
    List<Life> findByPoetId(Integer poetId);

    // 按ID查询事件
    Life getLifeById(Integer id);

    // 新增事件（自动重排序）
    Integer addLife(Life life);

    // 更新事件（自动重排序）
    Integer updateLife(Life life);

    // 按ID删除事件（自动重排序）
    Integer deleteLife(Integer id);

    // 按诗人ID删除所有事件
    Integer deleteByPoetId(Integer poetId);

    // 重新计算某诗人的sortOrder（核心方法）
    void reorderSortOrder(Integer poetId);
}