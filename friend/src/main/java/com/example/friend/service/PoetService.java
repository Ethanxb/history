package com.example.friend.service;

import com.example.friend.pojo.Poet;
import com.example.friend.pojo.PageParam;
import com.example.friend.pojo.PageResult;

import java.util.List;

public interface PoetService {

    List<Poet> getAllPoet();

    Integer addPoet(Poet poet);

    Integer deletePoet(Integer id);

    Integer updatePoet(Poet poet);

    PageResult<Poet> getPoetPage(PageParam pageParam);
    Poet getPoetById(Integer id);
}
