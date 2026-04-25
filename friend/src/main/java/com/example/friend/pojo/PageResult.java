package com.example.friend.pojo;

import lombok.Data;

import java.util.List;

@Data
public class PageResult<T> {
    private Long total;
    private List<T> list;

    public PageResult(long total, List<T> result) {
        this.total = total;
        this.list = result;
    }
}