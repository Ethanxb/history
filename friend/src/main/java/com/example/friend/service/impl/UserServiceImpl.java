// UserServiceImpl.java
package com.example.friend.service.impl;

import com.example.friend.mapper.UserMapper;
import com.example.friend.pojo.Result;
import com.example.friend.pojo.User;
import com.example.friend.service.UserService;
import com.example.friend.util.JwtUtil;
import jakarta.annotation.Resource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {
    @Resource
    private UserMapper userMapper;
    @Resource
    private PasswordEncoder passwordEncoder;
    @Resource
    private JwtUtil jwtUtil;

    @Override
    public Result register(User user) {
        User existingUser = userMapper.findByUsername(user.getUsername());
        if (existingUser != null) {
            return Result.error("用户名已存在");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userMapper.insert(user);
        return Result.success();
    }

    @Override
    public Result login(String username, String password) {
        User user = userMapper.findByUsername(username);
        if (user == null || !passwordEncoder.matches(password, user.getPassword())) {
            return Result.error("用户名或密码错误");
        }

        String token = jwtUtil.generateToken(user.getId(), user.getUsername(), user.getGroup());
        return Result.success(token);
    }

    @Override
    public Result logout(String token) {
        // 实际项目中可以在这里实现token黑名单机制
        return Result.success("注销成功");
    }

    @Override
    public Result getUserInfo(String token) {
       String username = jwtUtil.parseToken(token).getSubject();
        User user = userMapper.findByUsername(username);
        if (user != null) {
            user.setPassword(null);
            return Result.success(user);
        }
        return Result.error("用户不存在，请先登录");
    }

    @Override
    public Result updateUserInfo(User user) {
        return userMapper.updateUserInfo(user) > 0 ? Result.success() : Result.error("更新失败");
    }

    @Override
    public int updateAvatar(Integer id, String path) {
        return userMapper.updateAvatar(id, path);
    }

    @Override
    public Result resetPassword(String token,String password, String newPassword) {
        String username = jwtUtil.parseToken(token).getSubject();
        User user = userMapper.findByUsername(username);
        if (user == null || !passwordEncoder.matches(password, user.getPassword())) {
            return Result.error("密码错误");
        }
        String encoderPassword = passwordEncoder.encode(newPassword);

        return userMapper.updatePassword(user.getId(),encoderPassword) > 0 ? Result.success("修改密码成功！") : Result.error("修改密码失败！");
    }

    @Override
    public Result parseToken(String token) {
        if (jwtUtil.validateToken(token)) {
            return Result.success(jwtUtil.parseToken(token));
        }
        return Result.error("token无效");
    }
}