//package com.example.kuangwu.controller;
//
//
//import com.example.kuangwu.pojo.Result;
//import com.example.kuangwu.service.KuangwuMapService;
//import jakarta.annotation.Resource;
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.validation.annotation.Validated;
//import org.springframework.web.bind.annotation.PostMapping;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RequestParam;
//import org.springframework.web.bind.annotation.RestController;
//import org.springframework.web.multipart.MultipartFile;
//
//import java.io.File;
//import java.io.IOException;
//
//@RestController
//@Validated
//@RequestMapping("/upload")
//public class FileUploadController {
//
//    @Value("${upload.dir}")
//    private String uploadDir;
//
//    @Resource
//    KuangwuMapService kuangwuMapService;
//
//
//    @PostMapping("/file")
//    public Result uploadFile(@RequestParam("file") MultipartFile file,Integer id , String method) {
//
//        //控制台输出uploadDir
//        //System.out.println(uploadDir);
//        try {
//            // 校验文件类型
//            String contentType = file.getContentType();
//            if (contentType == null || !contentType.startsWith("image/")) {
//                return Result.error("只允许上传图片文件");
//            }
//
//            // 创建目录
//            File dir = new File(uploadDir);
//            //System.out.println(dir);
//            if (!dir.exists()) dir.mkdirs();
//
//            // 生成文件名
//            String filename = System.currentTimeMillis() + "_" + file.getOriginalFilename();
//            String filePath = uploadDir + File.separator + filename;
//
//            // 保存文件
//            file.transferTo(new File(filePath));
//            String path = "/uploads/" + filename;
//
//            if (method.equals("mapImg")){
//                Integer i = kuangwuMapService.updateMapImage(id,path);
//                if (i == 0) {
//                    return Result.error("更新失败");
//                }else {
//                    return Result.success();
//                }
//            }else if (method.equals("mapIcon")){
//                Integer i = kuangwuMapService.updateMapIcon(id,path);
//                if (i == 0) {
//                    return Result.error("更新失败");
//                }else {
//                    return Result.success();
//                }
//            }
//
//            return Result.success();
//        } catch (IOException e) {
//            e.printStackTrace();
//            return Result.error("文件上传失败");
//        }
//    }
//}



package com.example.friend.controller;

import com.example.friend.pojo.Result;
import com.example.friend.service.UserService;
import jakarta.annotation.Resource;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.util.Base64;
import java.util.UUID;

@RestController
@Validated
@RequestMapping("/upload")
public class FileUploadController {

    @Value("${upload.dir}")
    private String uploadDir;
    @Resource
    UserService userService;

    @PostMapping("/file")
    public Result uploadBase64Image(
            @RequestParam("file") String imageData,
            @RequestParam Integer id,
            @RequestParam String method,
            @RequestParam(required = false) String order
    ) {

        try {
            // 校验Base64数据格式
            if (imageData == null || imageData.isEmpty()) {
                return Result.error("图片数据不能为空");
            }

            // 分割Base64字符串的元数据和图片数据
            String[] parts = imageData.split(",");
            if (parts.length != 2) {
                return Result.error("无效的Base64格式");
            }

            String mimeTypePart = parts[0];
            String dataPart = parts[1];

            // 解析MIME类型
            String[] mimeTypeSplit = mimeTypePart.split(";")[0].split(":");
            if (mimeTypeSplit.length != 2 || !mimeTypeSplit[0].equals("data")) {
                return Result.error("无效的数据格式");
            }

            String mimeType = mimeTypeSplit[1];
            if (!mimeType.startsWith("image/")) {
                return Result.error("只允许上传图片文件");
            }

            // 确定文件扩展名
            String extension;
            switch (mimeType) {
                case "image/png":
                    extension = "png";
                    break;
                case "image/jpeg":
                    extension = "jpg";
                    break;
                case "image/gif":
                    extension = "gif";
                    break;
                default:
                    return Result.error("不支持的图片格式");
            }

//            // 创建上传目录
//            File dir = new File(uploadDir);
//            if (!dir.exists()) dir.mkdirs();

            // 根据 method 创建子目录（关键修改点）
            String methodUploadDir = uploadDir + File.separator + method;
            File methodDir = new File(methodUploadDir);
            if (!methodDir.exists()) methodDir.mkdirs();

            // 生成唯一文件名
            String filename = String.format("%d_%s.%s",
                    System.currentTimeMillis(),
                    UUID.randomUUID().toString().replace("-", ""),
                    extension
            );


//            String filePath = uploadDir + File.separator + filename;

            // 构建带子目录的文件路径（关键修改点）
            String filePath = methodUploadDir + File.separator + filename;

            // 解码并保存文件
            byte[] imageBytes = Base64.getDecoder().decode(dataPart);
            Files.write(new File(filePath).toPath(), imageBytes);

            // 构造访问路径
//            String path = "/uploads/" + filename;

            // 构造带子目录的访问路径（关键修改点）
            String path = "/uploads/" + method + "/" + filename;

            // 更新数据库
           if ("userAvatar".equals(method)) {
                int result = userService.updateAvatar(id, path);
                return result > 0 ? Result.success() : Result.error("头像更新失败");
            }

            return Result.error("无效的操作类型");
        } catch (ArrayIndexOutOfBoundsException e) {
            return Result.error("Base64格式解析错误");
        } catch (IllegalArgumentException e) {
            return Result.error("Base64数据解码失败");
        } catch (IOException e) {
            return Result.error("文件保存失败: " + e.getMessage());
        } catch (Exception e) {
            e.printStackTrace();
            return Result.error("系统错误: " + e.getMessage());
        }
    }
}