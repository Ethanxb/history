package com.example.friend.service.impl;

import com.example.friend.mapper.LifeMapper;
import com.example.friend.pojo.Life;
import com.example.friend.pojo.PageParam;
import com.example.friend.pojo.PageResult;
import com.example.friend.service.LifeService;
import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional // 事务保证重排序的原子性
public class LifeServiceImpl implements LifeService {

    @Autowired
    private LifeMapper lifeMapper;

    @Override
    public PageResult<Life> getLifePage(PageParam pageParam, Integer poetId) {
        PageHelper.startPage(pageParam.getPageNum(), pageParam.getPageSize());
        List<Life> lifeList = (poetId == null) ? lifeMapper.selectAll() : lifeMapper.selectByPoetId(poetId);
        Page<Life> page = (Page<Life>) lifeList;
        return new PageResult<>(page.getTotal(), page.getResult());
    }

    @Override
    public List<Life> getAllLife() {
        return lifeMapper.selectAll();
    }

    @Override
    public List<Life> findByPoetId(Integer poetId) {
        return lifeMapper.selectByPoetId(poetId);
    }

    @Override
    public Life getLifeById(Integer id) {
        return lifeMapper.selectById(id);
    }

    @Override
    public Integer addLife(Life life) {
        int rows = lifeMapper.insert(life);
        if (rows > 0) {
            reorderSortOrder(life.getPoetId()); // 新增后重排序
        }
        return rows;
    }

    @Override
    public Integer updateLife(Life life) {
        Life original = lifeMapper.selectById(life.getId());
        if (original == null) return 0;

        int rows = lifeMapper.update(life);
        if (rows > 0) {
            // 处理原诗人的排序
            if (!original.getPoetId().equals(life.getPoetId())) {
                reorderSortOrder(original.getPoetId());
            }
            // 处理新诗人的排序
            reorderSortOrder(life.getPoetId());
        }
        return rows;
    }

    @Override
    public Integer deleteLife(Integer id) {
        Life life = lifeMapper.selectById(id);
        if (life == null) return 0;

        int rows = lifeMapper.delete(id);
        if (rows > 0) {
            reorderSortOrder(life.getPoetId()); // 删除后重排序
        }
        return rows;
    }

    @Override
    public Integer deleteByPoetId(Integer poetId) {
        return lifeMapper.deleteByPoetId(poetId);
    }

    @Override
    public void reorderSortOrder(Integer poetId) {
        // 1. 查询该诗人的所有事件（按eventYear升序）
        List<Life> lives = lifeMapper.selectByPoetIdOrderByYear(poetId);
        // 2. 遍历分配sortOrder（索引+1）
        for (int i = 0; i < lives.size(); i++) {
            Life life = lives.get(i);
            life.setSortOrder(i + 1);
            lifeMapper.update(life); // 逐个更新（可优化为批量更新）
        }
    }
}