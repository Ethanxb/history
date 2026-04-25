package com.example.friend.controller;
import com.example.friend.pojo.Poet;
import com.example.friend.pojo.PageResult;
import com.example.friend.pojo.PageParam;
import com.example.friend.pojo.Result;
import com.example.friend.service.PoetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.util.List;

@RestController
@RequestMapping("/poet")
@CrossOrigin(origins = {"http://localhost:7000", "http://localhost:63342", "null"})
public class PoetController {
    @Autowired
    private PoetService poetService;
    @Value("${upload.dir}")
    private String uploadDir;

    // 分页查询所有诗人
    @PostMapping("/list")
    public Result getAllPoets(@RequestBody PageParam pageParam) {
        try {
            PageResult<Poet> result = poetService.getPoetPage(pageParam);
            return Result.success(result);
        } catch (Exception e) {
            return Result.error("分页查询失败：" + e.getMessage());
        }
    }

    // 查询所有诗人（无分页）
    @RequestMapping("/getAll")
    public Result getAll() {
        List<Poet> list = poetService.getAllPoet();
        return list.isEmpty() ? Result.error("无诗人信息") : Result.success(list);
    }

    // 根据ID查询单个诗人详情
    @GetMapping("/{id}")
    public Result getPoetById(@PathVariable Integer id) {
        try {
            Poet poet = poetService.getPoetById(id);
            return poet == null ? Result.error("未找到ID为" + id + "的诗人") : Result.success(poet);
        } catch (Exception e) {
            return Result.error("查询诗人详情失败：" + e.getMessage());
        }
    }

    // 新增诗人（补充sex和specialIntroduction参数）
    @PostMapping("/add")
    public Result addPoet(
            @RequestParam("imageData") MultipartFile file,
            @RequestParam("name") String name,
            @RequestParam(value = "shortName", required = false) String shortName,
            @RequestParam("introduction") String introduction,
            @RequestParam(value = "birthdeath", required = false) String birthdeath,
            @RequestParam(value = "birth_place", required = false) String birthPlace,
            @RequestParam(value = "works", required = false) String works,
            @RequestParam(value = "honorific", required = false) String honorific,
            @RequestParam(value = "works_count", required = false) String worksCount,
            @RequestParam(value = "sex", required = false) String sex, // 新增性别参数
            @RequestParam(value = "specialIntroduction", required = false) String specialIntroduction) { // 新增特殊简介参数

        Poet poet = new Poet();
        poet.setName(name);
        poet.setShortName(shortName);
        poet.setIntroduction(introduction);
        poet.setBirthdeath(birthdeath);
        poet.setBirthPlace(birthPlace);
        poet.setWorks(works);
        poet.setHonorific(honorific);
        poet.setWorksCount(worksCount);
        poet.setSex(sex); // 设置性别
        poet.setSpecialIntroduction(specialIntroduction); // 设置特殊简介

        try {
            if (file.isEmpty()) {
                return Result.error("图片数据不能为空");
            }
            String originalFilename = file.getOriginalFilename();
            if (originalFilename == null || originalFilename.isEmpty()) {
                return Result.error("无效的文件名");
            }
            String moduleDir = "poet";
            String uploadPath = uploadDir + File.separator + moduleDir;
            File dir = new File(uploadPath);
            if (!dir.exists() && !dir.mkdirs()) {
                return Result.error("创建上传目录失败：" + uploadPath);
            }
            File destFile = new File(uploadPath + File.separator + originalFilename);
            file.transferTo(destFile);
            poet.setImage("/uploads/" + moduleDir + "/" + originalFilename);

            int rows = poetService.addPoet(poet);
            if (rows > 0) {
                return Result.success("新增诗人成功", poet.getId());
            } else {
                if (destFile.exists()) destFile.delete();
                return Result.error("新增诗人到数据库失败");
            }
        } catch (Exception e) {
            return Result.error("新增诗人失败：" + e.getMessage());
        }
    }

    // 修改诗人信息（补充sex和specialIntroduction参数）
    @PostMapping("/update")
    public Result updatePoet(
            @RequestParam("id") Integer id,
            @RequestParam("name") String name,
            @RequestParam(value = "shortName", required = false) String shortName,
            @RequestParam("introduction") String introduction,
            @RequestParam(value = "birthdeath", required = false) String birthdeath,
            @RequestParam(value = "birth_place", required = false) String birthPlace,
            @RequestParam(value = "works", required = false) String works,
            @RequestParam(value = "honorific", required = false) String honorific,
            @RequestParam(value = "works_count", required = false) String worksCount,
            @RequestParam(value = "sex", required = false) String sex, // 新增性别参数
            @RequestParam(value = "specialIntroduction", required = false) String specialIntroduction, // 新增特殊简介参数
            @RequestParam(value = "imageData", required = false) MultipartFile file) {

        try {
            Poet originalPoet = poetService.getPoetById(id);
            if (originalPoet == null) {
                return Result.error("未找到ID为" + id + "的诗人");
            }

            Poet updatePoet = new Poet();
            updatePoet.setId(id);
            updatePoet.setName(name);
            updatePoet.setShortName(shortName);
            updatePoet.setIntroduction(introduction);
            updatePoet.setBirthdeath(birthdeath);
            updatePoet.setBirthPlace(birthPlace);
            updatePoet.setWorks(works);
            updatePoet.setHonorific(honorific);
            updatePoet.setWorksCount(worksCount);
            updatePoet.setSex(sex); // 更新性别
            updatePoet.setSpecialIntroduction(specialIntroduction); // 更新特殊简介

            File oldFile = null;
            if (file != null && !file.isEmpty()) {
                String originalFilename = file.getOriginalFilename();
                if (originalFilename == null || originalFilename.isEmpty()) {
                    return Result.error("无效的文件名");
                }
                String moduleDir = "poet";
                String uploadPath = uploadDir + File.separator + moduleDir;
                File dir = new File(uploadPath);
                if (!dir.exists() && !dir.mkdirs()) {
                    return Result.error("创建上传目录失败：" + uploadPath);
                }
                File destFile = new File(uploadPath + File.separator + originalFilename);
                file.transferTo(destFile);
                updatePoet.setImage("/uploads/" + moduleDir + "/" + originalFilename);

                String oldImagePath = originalPoet.getImage();
                if (oldImagePath != null && !oldImagePath.isEmpty()) {
                    oldFile = new File(uploadDir + oldImagePath.replace("/uploads", ""));
                }
            } else {
                updatePoet.setImage(originalPoet.getImage());
            }

            int rows = poetService.updatePoet(updatePoet);
            if (rows > 0) {
                if (oldFile != null && oldFile.exists()) oldFile.delete();
                return Result.success("更新诗人成功");
            } else {
                if (file != null && !file.isEmpty()) {
                    File newFile = new File(uploadDir + updatePoet.getImage().replace("/uploads", ""));
                    if (newFile.exists()) newFile.delete();
                }
                return Result.error("更新诗人失败");
            }
        } catch (Exception e) {
            return Result.error("更新诗人失败：" + e.getMessage());
        }
    }

    /**
     * 删除诗人（含图片文件清理）
     * POST请求
     */
    @RequestMapping(value = "/delete", method = RequestMethod.POST)
    public Result deletePoet(@RequestParam("id") Integer id) {
        try {
            Poet poet = poetService.getPoetById(id);
            if (poet == null) {
                return Result.error("未找到ID为" + id + "的诗人");
            }
            int rows = poetService.deletePoet(id);
            if (rows == 0) {
                return Result.error("删除诗人失败");
            }
            String imagePath = poet.getImage();
            if (imagePath != null && !imagePath.isEmpty()) {
                String realImagePath = imagePath.replace("/uploads", "");
                File file = new File(uploadDir + realImagePath);
                if (file.exists() && !file.delete()) {
                    return Result.success("诗人删除成功，但关联图片删除失败");
                }
            }
            return Result.success("删除诗人成功");
        } catch (Exception e) {
            return Result.error("删除诗人失败：" + e.getMessage());
        }
    }
}