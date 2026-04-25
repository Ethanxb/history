package com.example.friend.pojo;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String username;
    private String password;
    @Column(name = "`group`")  // 处理MySQL关键字问题
    private String group;
    private String userPic;
    private String nickname;
    private String email;
    private String bio;

}
