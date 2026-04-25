package com.example.friend.service.impl;
import com.example.friend.mapper.PoetMapper;
import com.example.friend.pojo.Poet;
import com.example.friend.pojo.PageParam;
import com.example.friend.pojo.PageResult;
import com.example.friend.service.LifeService;
import com.example.friend.service.PoetService;
import com.example.friend.service.PoemService;
import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class PoetServiceImpl implements PoetService {
    @Autowired
    private PoetMapper poetMapper;
    @Autowired
    private PoemService poemService;
    // 新增：注入生平服务
    @Autowired
    private LifeService lifeService;

    // 已有的方法...
    @Override
    public List<Poet> getAllPoet() {
        return poetMapper.getAllPoet();
    }

    @Override
    public Integer addPoet(Poet poet) {
        return poetMapper.addPoet(poet);
    }

    // 事务注解保证所有删除操作的原子性（要么全成功，要么全失败）
    @Transactional
    @Override
    public Integer deletePoet(Integer id) {
        // 1. 先删除该诗人关联的所有生平事件
        lifeService.deleteByPoetId(id);
        // 2. 再删除该诗人关联的所有诗歌（如果有）
        poemService.deleteByPoetId(id);
        // 3. 最后删除诗人本身
        return poetMapper.deletePoet(id);
    }

    @Override
    public Integer updatePoet(Poet poet) {
        return poetMapper.updatePoet(poet);
    }

    @Override
    public PageResult<Poet> getPoetPage(PageParam pageParam) {
        PageHelper.startPage(pageParam.getPageNum(), pageParam.getPageSize());
        List<Poet> poetList = poetMapper.getAllPoet();
        Page<Poet> page = (Page<Poet>) poetList;
        return new PageResult<>(page.getTotal(), page.getResult());
    }

    @Override
    public Poet getPoetById(Integer id) {
        return poetMapper.selectById(id);
    }
}