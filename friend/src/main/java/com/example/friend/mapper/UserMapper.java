package com.example.friend.mapper;

import com.example.friend.pojo.User;
import org.apache.ibatis.annotations.*;

@Mapper
public interface UserMapper {
    @Insert("INSERT INTO user (username, password, `group`, user_pic) VALUES (#{username}, #{password}, #{group}, #{userPic})")
    @Options(useGeneratedKeys = true, keyProperty = "id")
    void insert(User user);

    @Select("SELECT * FROM user WHERE username = #{username}")
    User findByUsername(String username);

    @Update("UPDATE user SET username = #{username}, user_pic = #{userPic},nickname=#{nickname},email=#{email},bio=#{bio} WHERE id = #{id}")
    Integer updateUserInfo(User user);

    @Update("UPDATE user SET user_pic = #{path} WHERE id = #{id}")
    Integer updateAvatar(Integer id, String path);

    @Update("UPDATE user SET password = #{encoderPassword} WHERE id = #{id}")
    Integer updatePassword(Integer id, String encoderPassword);
}