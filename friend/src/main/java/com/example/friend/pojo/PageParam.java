package com.example.friend.pojo;

import lombok.Data;

@Data
public class PageParam {
    private Integer pageNum = 1;
    private Integer pageSize = 10;
    private Integer poetId;
}