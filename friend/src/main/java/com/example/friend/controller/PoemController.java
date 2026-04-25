package com.example.friend.controller;
import com.example.friend.pojo.PageParam;
import com.example.friend.pojo.PageResult;
import com.example.friend.pojo.Poem;
import com.example.friend.pojo.Result;
import com.example.friend.service.PoemService;
import com.example.friend.service.PoetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/poem")
@CrossOrigin(origins = {"http://localhost:7000", "http://localhost:63342", "null"})
public class PoemController {
    @Autowired
    private PoemService poemService;
    @Autowired
    private PoetService poetService;

    // 1. 分页查询诗作（支持按诗人ID筛选）
    @PostMapping("/list")
    public Result getPoemPage(@RequestBody PageParam pageParam) {
        try {
            Integer poetId = pageParam.getPoetId();
            // 校验诗人ID合法性
            if (poetId != null && poetService.getPoetById(poetId) == null) {
                return Result.error("关联的诗人ID不存在：" + poetId);
            }
            PageResult<Poem> result = poemService.getPoemPage(pageParam, poetId);
            return Result.success(result);
        } catch (Exception e) {
            return Result.error("分页查询诗作失败：" + e.getMessage());
        }
    }

    // 2. 查询所有诗作（无分页）
    @RequestMapping("/getAll")
    public Result getAllPoems() {
        List<Poem> list = poemService.getAllPoem();
        return list.isEmpty() ? Result.error("无诗作信息") : Result.success(list);
    }

    // 3. 根据诗作ID查询详情
    @GetMapping("/{id}")
    public Result getPoemById(@PathVariable Integer id) {
        try {
            Poem poem = poemService.getPoemById(id);
            return poem == null ? Result.error("未找到ID为" + id + "的诗作") : Result.success(poem);
        } catch (Exception e) {
            return Result.error("查询诗作详情失败：" + e.getMessage());
        }
    }

    // 4. 根据诗人ID查询诗作列表（带诗人ID校验）
    @GetMapping("/poet/{poetId}")
    public Result getPoemsByPoetId(@PathVariable Integer poetId) {
        try {
            if (poetService.getPoetById(poetId) == null) {
                return Result.error("关联的诗人ID不存在：" + poetId);
            }
            List<Poem> poems = poemService.findByPoetId(poetId);
            return Result.success(poems);
        } catch (Exception e) {
            return Result.error("查询诗人诗作失败：" + e.getMessage());
        }
    }

    // 5. 新增诗作
    @PostMapping("/add")
    public Result addPoem(
            @RequestParam("title") String title,
            @RequestParam("content") String content,
            @RequestParam("poet_id") Integer poetId, // 前端参数名保持下划线（兼容）
            @RequestParam("creation_year") Integer creationYear) { // 前端参数名保持下划线（兼容）
        try {
            if (poetService.getPoetById(poetId) == null) {
                return Result.error("关联的诗人ID不存在：" + poetId);
            }
            Poem poem = new Poem();
            poem.setTitle(title);
            poem.setContent(content);
            poem.setPoetId(poetId); // 改为驼峰set方法
            poem.setCreationYear(creationYear); // 改为驼峰set方法
            int rows = poemService.addPoem(poem);
            return rows > 0 ? Result.success("新增诗作成功", poem.getId()) : Result.error("新增诗作到数据库失败");
        } catch (Exception e) {
            return Result.error("新增诗作失败：" + e.getMessage());
        }
    }

    // 6. 修改诗作
    @PostMapping("/update")
    public Result updatePoem(
            @RequestParam("id") Integer id,
            @RequestParam("title") String title,
            @RequestParam("content") String content,
            @RequestParam("poet_id") Integer poetId, // 前端参数名保持下划线（兼容）
            @RequestParam("creation_year") Integer creationYear) { // 前端参数名保持下划线（兼容）
        try {
            Poem originalPoem = poemService.getPoemById(id);
            if (originalPoem == null) {
                return Result.error("未找到ID为" + id + "的诗作");
            }
            if (poetService.getPoetById(poetId) == null) {
                return Result.error("关联的诗人ID不存在：" + poetId);
            }
            Poem updatePoem = new Poem();
            updatePoem.setId(id);
            updatePoem.setTitle(title);
            updatePoem.setContent(content);
            updatePoem.setPoetId(poetId); // 改为驼峰set方法
            updatePoem.setCreationYear(creationYear); // 改为驼峰set方法
            int rows = poemService.updatePoem(updatePoem);
            return rows > 0 ? Result.success("更新诗作成功") : Result.error("更新诗作失败");
        } catch (Exception e) {
            return Result.error("更新诗作失败：" + e.getMessage());
        }
    }

    // 7. 删除诗作
    @PostMapping("/delete")
    public Result deletePoem(@RequestParam("id") Integer id) {
        try {
            Poem poem = poemService.getPoemById(id);
            if (poem == null) {
                return Result.error("未找到ID为" + id + "的诗作");
            }
            int rows = poemService.deletePoem(id);
            return rows > 0 ? Result.success("删除诗作成功") : Result.error("删除诗作失败");
        } catch (Exception e) {
            return Result.error("删除诗作失败：" + e.getMessage());
        }
    }
}