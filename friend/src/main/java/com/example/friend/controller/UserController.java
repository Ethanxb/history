package com.example.friend.controller;

import com.example.friend.pojo.Result;
import com.example.friend.pojo.User;
import com.example.friend.service.UserService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user")
public class UserController {
    @Resource
    private UserService userService;

    @PostMapping("/signup")
    public Result register(@RequestBody User user) {
        user.setGroup("user");
        user.setUserPic("/uploads/userAvatar/xiangrikui.png");
        return userService.register(user);
    }

    @PostMapping("/login")
    public Result login(@RequestBody User loginUser) {
        return userService.login(loginUser.getUsername(), loginUser.getPassword());
    }

    @PostMapping("/logout")
    public Result logout(@RequestHeader("Authorization") String token) {
        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        return userService.logout(token);
    }
    @PostMapping("/getUserInfo")
    public Result getUserInfo(@RequestHeader("Authorization") String token) {
        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        return userService.getUserInfo(token);
    }
    @PostMapping("/updateUserInfo")
    public Result updateUserInfo(@RequestBody User user) {
        System.out.println(user);
        return userService.updateUserInfo(user);

    }
    @PostMapping("/resetPassword")
    public Result resetPassword(@RequestHeader("Authorization") String token,String password,String newPassword) {
        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        return userService.resetPassword(token,password,newPassword);
    }
    //解析token的接口
    @PostMapping("/parseToken")
    public Result parseToken(@RequestHeader("Authorization") String token) {
        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        return userService.parseToken(token);
    }
}