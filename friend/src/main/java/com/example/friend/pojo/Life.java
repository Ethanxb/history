package com.example.friend.pojo;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Data
@Entity
public class Life {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;          // 主键ID
    private Integer poetId;      // 关联诗人ID
    private Integer eventYear;   // 事件年份（数值类型，支持排序）
    private String description;  // 事件描述
    private Integer sortOrder;   // 排序号（同一诗人下按eventYear自动分配）
}