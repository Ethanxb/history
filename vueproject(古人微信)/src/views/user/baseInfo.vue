

  <script setup>
  import { ref, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import { Edit, Plus } from '@element-plus/icons-vue'
  import { getUserInfo, loginOut, resetPasswordService, updateUserInfo, uploadfileService } from '@/api/user'

  // 用户数据
  const userInfo = ref({
    id: null,
    username: '',
    nickname:'',
    email: '',
    userPic: '',
  })
  const passwordForm = ref({
    password: '',
    newPassword: '',
    confirmpassword: '',
  })

  const getUser = async () => {
    //获取所有分类
    let resultC = await getUserInfo();
    userInfo.value = resultC.data
}
getUser()



  // 编辑相关状态
  const dialogVisible = ref(false)
  const dialogPassword = ref(false)
  const isEditMode = ref(true)
  const previewuserPic = ref('')
  const uploadFile = ref(null)  // 用于存储待上传的头像文件

  // 编辑表单数据
  const editForm = ref({
    username: '',
    nickname:'',
    email: '',
    userPic: ''
  })

  // 处理头像文件选择
  const handleuserPicChange = (uploadImage) => {
    const file = uploadImage.raw
    if (!file) return
    // 生成预览图
    const reader = new FileReader()
    reader.onload = (e) => {
      previewuserPic.value = e.target.result
    }
    reader.readAsDataURL(file)
    // 存储待上传文件
    uploadImage.value = file
  }


  const validateConfirmPassword = (rule, value, callback) => {
  if (value !== passwordForm.value.newPassword) {
    callback(new Error('两次输入的密码不一致'));
  } else {
    callback();
  }
}


  // 表单验证规则
  const formRules = {
    username: [
      { required: true, message: '请输入用户名', trigger: 'blur' },
      { min: 3, max: 16, message: '长度3-16个字符', trigger: 'blur' }
    ],
    email: [
      { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }
    ]
  }
  const passFormRules ={
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      { min: 6, max: 16, message: '长度6-16个字符', trigger: 'blur' }
    ],
    newPassword: [
      { required: true, message: '请输入新密码', trigger: 'blur' },
      { min: 6, max: 16, message: '长度6-16个字符', trigger: 'blur' }
    ],
    confirmpassword: [
      { required: true, message: '请再次输入新密码', trigger: 'blur' },
      { min: 6, max: 16, message: '长度6-16个字符', trigger: 'blur' },
      { validator: validateConfirmPassword, trigger: 'blur' }
    ]
  }


  // 生命周期
  onMounted(async () => {
    await getUser()
    Object.assign(editForm.value, userInfo.value)
  })

  // 显示编辑弹窗
  const showEditDialog = () => {
    previewuserPic.value = userInfo.value.userPic
    dialogVisible.value = true
  }

  // 显示密码弹窗
  const showPasswordDialog = () => {
    dialogPassword.value = true
  }



//编辑分类
const handleSave = async () => {
  //调用接口
  let result = await updateUserInfo(editForm.value);
  if (previewuserPic.value != userInfo.value.userPic) {
    await uploadfileService(editForm.value.id,previewuserPic.value,"userAvatar");
  }
  ElMessage.success(result.code ? '修改失败' : '修改成功')
  //调用获取所有分类的函数
  await getUser();
  //隐藏弹窗
  dialogVisible.value = false;
}


const resetPassword = async () => {
  //调用接口
  let result = await resetPasswordService(passwordForm.value);
  console.log(result);
  if (result.code) {
    ElMessage.error(result.message);
    return
  }else{
    ElMessage.success('修改成功')
    dialogPassword.value = false;
    loginOut();
  }
}





  // // 时间格式化
  // const formatTime = (timestamp) => {
  //   return new Date(timestamp).toLocaleString()
  // }
  </script>

  <template>
    <el-card class="page-container">
      <template #header>
        <div class="header">
          <span>用户详细信息</span>
          <div class="extra">
            <el-button
              type="primary"
              :icon="Edit"
              @click="showEditDialog"
            >编辑信息</el-button>
            <el-button
              type="primary"
              :icon="Edit"
              @click="showPasswordDialog"
            >修改密码</el-button>
          </div>
        </div>
      </template>

      <!-- 用户信息展示 -->
      <div class="user-profile">
        <el-image
          :src="userInfo.userPic"
          fit="cover"
          class="user-userPic"
          :preview-src-list="[userInfo.userPic]"
        />

        <el-descriptions :column="1" border>
          <el-descriptions-item label="用户ID">
            {{ userInfo.id }}
          </el-descriptions-item>
          <el-descriptions-item label="用户名">
            {{ userInfo.username }}
          </el-descriptions-item>
          <el-descriptions-item label="昵称">
            {{ userInfo.nickname }}
          </el-descriptions-item>
          <el-descriptions-item label="电子邮箱">
            {{ userInfo.email }}
          </el-descriptions-item>
          <el-descriptions-item label="个人简介">
            {{ userInfo.bio || '暂无简介' }}
          </el-descriptions-item>
        </el-descriptions>
      </div>

      <!-- 编辑弹窗 -->
      <el-dialog
        v-model="dialogVisible"
        :title="isEditMode ? '编辑用户信息' : '查看用户信息'"
        width="35%"
      >
        <el-form :model="editForm" :rules="formRules" label-width="80px">
          <el-form-item label="头像">
            <el-upload
              class="userPic-uploader"
              :auto-upload="false"
              :show-file-list="false"
              :on-change="handleuserPicChange"
            >
              <el-image
                v-if="previewuserPic"
                :src="previewuserPic"
                class="userPic-preview"
              />
              <el-icon v-else class="userPic-uploader-icon">
                <Plus />
              </el-icon>
            </el-upload>
          </el-form-item>

          <el-form-item label="用户名" prop="username">
            <el-input v-model="editForm.username" />
          </el-form-item>

          <el-form-item label="昵称" prop="nickname">
            <el-input v-model="editForm.nickname" />
          </el-form-item>

          <el-form-item label="邮箱" prop="email">
            <el-input v-model="editForm.email" />
          </el-form-item>

          <el-form-item label="简介">
            <el-input
              v-model="editForm.bio"
              type="textarea"
              :rows="4"
              maxlength="200"
              show-word-limit
            />
          </el-form-item>
        </el-form>

        <template #footer>
          <span class="dialog-footer">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button
              type="primary"
              @click="handleSave"
            >保存修改</el-button>
          </span>
        </template>
      </el-dialog>


            <!-- 密码弹窗 -->
      <el-dialog
        v-model="dialogPassword"
        :title="'修改密码'"
        width="35%"
      >
        <el-form :model="passwordForm" :rules="passFormRules" label-width="80px">
          <el-form-item label="原密码" prop="password">
            <el-input v-model="passwordForm.password" />
          </el-form-item>

          <el-form-item label="新密码" prop="newPassword">
            <el-input v-model="passwordForm.newPassword" />
          </el-form-item>

          <el-form-item label="确认密码" prop="confirmpassword">
            <el-input v-model="passwordForm.confirmpassword" placeholder="请再次输入新密码." />
          </el-form-item>
        </el-form>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="dialogPassword = false">取消</el-button>
            <el-button
              type="primary"
              @click="resetPassword"
            >保存修改</el-button>
          </span>
        </template>
      </el-dialog>
    </el-card>
  </template>



  <style lang="scss" scoped>
  .page-container {
    max-width: 800px;
    margin: 20px auto;

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }

  .user-profile {
    display: flex;
    gap: 40px;
    padding: 20px;

    .user-userPic {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      box-shadow: 0 2px 12px rgba(0,0,0,0.1);
    }


  }

  .userPic-uploader {
    :deep(.userPic-preview) {
      width: 120px;
      height: 120px;
      border-radius: 6px;
      cursor: pointer;
      transition: opacity 0.3s;

      &:hover {
        opacity: 0.8;
      }
    }

    .userPic-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 120px;
      height: 120px;
      line-height: 120px;
      text-align: center;
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
    }
  }
  </style>