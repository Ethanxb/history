package com.example.friend.service.impl;
import com.example.friend.mapper.PoemMapper;
import com.example.friend.pojo.Poem;
import com.example.friend.pojo.PageParam;
import com.example.friend.pojo.PageResult;
import com.example.friend.service.PoemService;
import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PoemServiceImpl implements PoemService {
    @Autowired
    private PoemMapper poemMapper;

    @Override
    public PageResult<Poem> getPoemPage(PageParam pageParam, Integer poetId) {
        // 开启分页
        PageHelper.startPage(pageParam.getPageNum(), pageParam.getPageSize());
        // 按诗人ID筛选或查询所有
        List<Poem> poemList = (poetId == null) ? poemMapper.getAllPoem() : poemMapper.selectByPoetId(poetId);
        // 转换为Page对象获取分页信息
        Page<Poem> page = (Page<Poem>) poemList;
        return new PageResult<>(page.getTotal(), page.getResult());
    }

    @Override
    public List<Poem> getAllPoem() {
        return poemMapper.getAllPoem();
    }

    @Override
    public Poem getPoemById(Integer id) {
        return poemMapper.selectById(id);
    }

    @Override
    public List<Poem> findByPoetId(Integer poetId) {
        return poemMapper.selectByPoetId(poetId);
    }

    @Override
    public Integer addPoem(Poem poem) {
        return poemMapper.insert(poem);
    }

    @Override
    public Integer updatePoem(Poem poem) {
        return poemMapper.update(poem);
    }

    @Override
    public Integer deletePoem(Integer id) {
        return poemMapper.delete(id);
    }

    @Override
    public Integer deleteByPoetId(Integer poetId) {
        return poemMapper.deleteByPoetId(poetId);
    }
}