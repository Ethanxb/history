// UserService.java
package com.example.friend.service;


import com.example.friend.pojo.Result;
import com.example.friend.pojo.User;

public interface UserService {
    Result register(User user);
    Result login(String username, String password);
    Result logout(String token);

    Result getUserInfo(String token);

    Result updateUserInfo(User user);

    int updateAvatar(Integer id, String path);

    Result resetPassword(String token,String password, String newPassword);

    Result parseToken(String token);
}