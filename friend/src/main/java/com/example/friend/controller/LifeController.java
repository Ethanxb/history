package com.example.friend.controller;

import com.example.friend.pojo.Life;
import com.example.friend.pojo.PageParam;
import com.example.friend.pojo.PageResult;
import com.example.friend.pojo.Result;
import com.example.friend.service.LifeService;
import com.example.friend.service.PoetService; // 假设存在PoetService校验诗人ID
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@RestController
@RequestMapping("/life")
@CrossOrigin(origins = {"http://localhost:7000", "http://localhost:63342", "null"})
public class LifeController {

    @Autowired
    private LifeService lifeService;
    @Autowired
    private PoetService poetService; // 依赖PoetService校验诗人存在性

    // 分页查询
    @PostMapping("/list")
    public Result getLifePage(@RequestBody PageParam pageParam) {
        try {
            Integer poetId = pageParam.getPoetId();
            if (poetId != null && poetService.getPoetById(poetId) == null) {
                return Result.error("关联的诗人ID不存在：" + poetId);
            }
            PageResult<Life> result = lifeService.getLifePage(pageParam, poetId);
            return Result.success(result);
        } catch (Exception e) {
            return Result.error("分页查询失败：" + e.getMessage());
        }
    }

    // 查询所有事件
    @GetMapping("/getAll")
    public Result getAllLives() {
        List<Life> list = lifeService.getAllLife();
        return list.isEmpty() ? Result.error("无事件数据") : Result.success(list);
    }

    // 按诗人ID查询事件
    @GetMapping("/poet/{poetId}")
    public Result getLivesByPoetId(@PathVariable Integer poetId) {
        try {
            if (poetService.getPoetById(poetId) == null) {
                return Result.error("诗人ID不存在：" + poetId);
            }
            List<Life> lives = lifeService.findByPoetId(poetId);
            return Result.success(lives);
        } catch (Exception e) {
            return Result.error("查询失败：" + e.getMessage());
        }
    }

    // 按ID查询事件详情
    @GetMapping("/{id}")
    public Result getLifeById(@PathVariable Integer id) {
        try {
            Life life = lifeService.getLifeById(id);
            return life == null ? Result.error("事件ID不存在：" + id) : Result.success(life);
        } catch (Exception e) {
            return Result.error("查询失败：" + e.getMessage());
        }
    }

    // 新增事件（event_year支持字符串转整数）
    @PostMapping("/add")
    public Result addLife(
            @RequestParam("poet_id") Integer poetId,
            @RequestParam("event_year") String eventYearStr, // 前端传字符串，兼容数字格式
            @RequestParam("description") String description) {
        try {
            if (poetService.getPoetById(poetId) == null) {
                return Result.error("诗人ID不存在：" + poetId);
            }
            // 转换eventYear为整数（处理前端传参）
            Integer eventYear = Integer.parseInt(eventYearStr);

            Life life = new Life();
            life.setPoetId(poetId);
            life.setEventYear(eventYear);
            life.setDescription(description);

            int rows = lifeService.addLife(life);
            return rows > 0 ? Result.success("新增成功", life.getId()) : Result.error("新增失败");
        } catch (NumberFormatException e) {
            return Result.error("event_year格式错误，需为整数：" + e.getMessage());
        } catch (Exception e) {
            return Result.error("新增失败：" + e.getMessage());
        }
    }

    // 更新事件（event_year支持字符串转整数）
    @PostMapping("/update")
    public Result updateLife(
            @RequestParam("id") Integer id,
            @RequestParam("poet_id") Integer poetId,
            @RequestParam("event_year") String eventYearStr,
            @RequestParam("description") String description) {
        try {
            Life original = lifeService.getLifeById(id);
            if (original == null) {
                return Result.error("事件ID不存在：" + id);
            }
            if (poetService.getPoetById(poetId) == null) {
                return Result.error("诗人ID不存在：" + poetId);
            }
            // 转换eventYear为整数
            Integer eventYear = Integer.parseInt(eventYearStr);

            Life updateLife = new Life();
            updateLife.setId(id);
            updateLife.setPoetId(poetId);
            updateLife.setEventYear(eventYear);
            updateLife.setDescription(description);

            int rows = lifeService.updateLife(updateLife);
            return rows > 0 ? Result.success("更新成功") : Result.error("更新失败");
        } catch (NumberFormatException e) {
            return Result.error("event_year格式错误，需为整数：" + e.getMessage());
        } catch (Exception e) {
            return Result.error("更新失败：" + e.getMessage());
        }
    }

    // 删除事件
    @PostMapping("/delete")
    public Result deleteLife(@RequestParam("id") Integer id) {
        try {
            Life life = lifeService.getLifeById(id);
            if (life == null) {
                return Result.error("事件ID不存在：" + id);
            }
            int rows = lifeService.deleteLife(id);
            return rows > 0 ? Result.success("删除成功") : Result.error("删除失败");
        } catch (Exception e) {
            return Result.error("删除失败：" + e.getMessage());
        }
    }
}