<template>
  <div class="poet-container">
    <!-- 顶部操作区域 -->
    <div class="header">
      <h2 class="title">诗人管理</h2>
      <div class="btn-group">
        <el-button type="primary" @click="openAddDialog">
          <el-icon><Plus /></el-icon> 添加诗人
        </el-button>
        <el-button type="info" @click="fetchAllPoets">
          <el-icon><Grid /></el-icon> 查看全部
        </el-button>
      </div>
    </div>

    <!-- 诗人表格（新增性别、特殊简介列） -->
    <el-table
        :data="poetList"
        border
        stripe
        style="width: 100%"
        class="poet-table"
        header-cell-class-name="table-header"
    >
      <el-table-column label="序号" prop="id" width="50" align="center" />
      <el-table-column label="姓名" prop="name" width="70" align="center" />
      <el-table-column label="简称" prop="shortName" width="80" align="center" />
      <!-- 新增性别列 -->
      <el-table-column label="性别" prop="sex" width="50" align="center" />
      <!-- 新增特殊简介列 -->
      <el-table-column label="特殊简介" prop="specialIntroduction" width="95" align="center" />
      <el-table-column label="生卒年" prop="birthdeath" width="100" align="center" />
      <el-table-column label="出生地" prop="birth_place" width="120" align="center" />
      <el-table-column label="传世数量" prop="works_count" width="100" align="center" />
      <el-table-column label="简介" prop="introduction" width="200" align="center" />
      <el-table-column label="尊称" prop="honorific" width="50" align="center" />
      <el-table-column label="代表作品" prop="works" width="200" align="center" />
      <el-table-column label="图片" align="center" width="120">
        <template #default="scope">
          <el-image
              v-if="scope.row.image"
              :src="getImageUrl(scope.row.image)"
              style="width: 80px; height: 80px"
              fit="cover"
          />
          <span v-else>暂无图片</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="120" align="center">
        <template #default="scope">
          <el-button
              icon="Edit"
              circle
              size="small"
              @click="openEditDialog(scope.row)"
              type="primary"
          >
            <el-icon><Edit /></el-icon>
          </el-button>
          <el-button
              icon="Delete"
              circle
              size="small"
              @click="handleDelete(scope.row)"
              type="danger"
              style="margin-left: 8px"
          >
            <el-icon><Delete /></el-icon>
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <div class="pagination-wrap">
      <el-pagination
          v-model:current-page="pageNum"
          :page-size="pageSize"
          :total="total"
          @current-change="fetchPoetList"
          @size-change="handleSizeChange"
          layout="total, sizes, prev, pager, next, jumper"
          :page-sizes="[10, 20, 50, 100]"
      />
    </div>

    <!-- 新增/编辑弹窗（补充性别、特殊简介表单） -->
    <el-dialog
        :title="isEdit ? '编辑诗人' : '添加诗人'"
        v-model="showDialog"
        width="600px"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <!-- 姓名 -->
        <el-form-item label="诗人姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入诗人姓名" />
        </el-form-item>

        <!-- 简称 -->
        <el-form-item label="简称" prop="shortName">
          <el-input v-model="form.shortName" placeholder="例如：诗仙" />
        </el-form-item>

        <!-- 性别（新增） -->
        <el-form-item label="性别" prop="sex">
          <el-input v-model="form.sex" placeholder="请输入性别（如：男/女）" />
        </el-form-item>

        <!-- 特殊简介（新增） -->
        <el-form-item label="特殊简介" prop="specialIntroduction">
          <el-input
              v-model="form.specialIntroduction"
              type="textarea"
              :rows="3"
              placeholder="请输入特殊简介（如：盛唐奇才，诗坛谪仙）"
          />
        </el-form-item>

        <!-- 尊称 -->
        <el-form-item label="尊称" prop="honorific">
          <el-input v-model="form.honorific" placeholder="例如：谪仙人" />
        </el-form-item>

        <!-- 生卒年 -->
        <el-form-item label="生卒年" prop="birthdeath">
          <el-input v-model="form.birthdeath" placeholder="例如：701-762" />
        </el-form-item>

        <!-- 出生地 -->
        <el-form-item label="出生地" prop="birth_place">
          <el-input v-model="form.birth_place" placeholder="请输入出生地" />
        </el-form-item>

        <!-- 代表作品 -->
        <el-form-item label="代表作品" prop="works">
          <el-input v-model="form.works" placeholder="请输入代表作品" />
        </el-form-item>

        <!-- 传世数量 -->
        <el-form-item label="传世数量" prop="works_count">
          <el-input v-model="form.works_count" placeholder="例如：900余首" />
        </el-form-item>

        <!-- 简介 -->
        <el-form-item label="诗人简介" prop="introduction">
          <el-input
              v-model="form.introduction"
              type="textarea"
              :rows="4"
              placeholder="请输入诗人简介"
          />
        </el-form-item>

        <!-- 图片上传 -->
        <el-form-item label="诗人图片" prop="image">
          <el-upload
              :auto-upload="false"
              :show-file-list="false"
              :on-change="handleImageChange"
              class="image-upload"
          >
            <div class="upload-area">
              <template v-if="previewImage">
                <img :src="previewImage" class="preview-img" />
                <div class="overlay">新选择的图片</div>
              </template>
              <template v-else-if="form.image && isEdit">
                <img :src="getImageUrl(form.image)" class="preview-img" />
                <div class="overlay">当前图片</div>
              </template>
              <template v-else>
                <div class="upload-placeholder">
                  <el-icon class="upload-icon"><Plus /></el-icon>
                  <div class="upload-tip">点击上传图片</div>
                </div>
              </template>
            </div>
          </el-upload>
          <div class="tip" v-if="isEdit">编辑模式：点击可替换图片</div>
          <div class="tip" v-if="isEdit && uploadFile">
            <el-button size="small" link @click="clearFile">清除新选文件</el-button>
          </div>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="showDialog = false">取消</el-button>
        <el-button
            type="primary"
            @click="handleSave"
            :loading="submitting"
        >
          {{ isEdit ? '保存' : '确认' }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { Edit, Delete, Plus, Grid } from '@element-plus/icons-vue'
import {
  getPoetPage,
  addPoet,
  updatePoet,
  deletePoet,
  getAllPoets
} from '@/api/poet'
import { ElMessageBox, ElMessage } from 'element-plus'

// 响应式数据
const poetList = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const submitting = ref(false)
const previewImage = ref('')
const uploadFile = ref(null)

// 字段映射函数（兼容新旧字段名，确保出生地、传世数量等原有字段不受影响）
const mapFields = (item) => {
  return {
    ...item,
    // 原有字段映射
    birth_place: item.birth_place || item.birthPlace || item.birthplace || '',
    works_count: item.works_count || item.worksCount || item.workscount || '',
    // 新增字段映射（处理后端可能的 snake_case 或 camelCase）
    sex: item.sex || '',
    specialIntroduction: item.special_introduction || item.specialIntroduction || ''
  }
}

// 弹窗相关
const showDialog = ref(false)
const isEdit = ref(false)
const formRef = ref()
const form = reactive({
  id: null,
  name: '',
  shortName: '',
  image: '',
  introduction: '',
  birthdeath: '',
  birth_place: '',
  works: '',
  honorific: '',
  works_count: '',
  sex: '', // 新增性别字段
  specialIntroduction: '' // 新增特殊简介字段
})

// 表单验证规则（仅保留必填项，新字段非必填）
const rules = {
  name: [
    { required: true, message: '请输入诗人姓名', trigger: 'blur' }
  ],
  introduction: [
    { required: true, message: '请输入诗人简介', trigger: 'blur' }
  ]
}

// 初始化加载
onMounted(() => {
  fetchPoetList()
})

// 获取分页列表
const fetchPoetList = async (page = pageNum.value) => {
  const res = await getPoetPage({ pageNum: page, pageSize: pageSize.value })
  if (res.code === 0) {
    // 映射数据（确保新老字段兼容）
    const mappedList = (res.data.list || []).map(mapFields)
    poetList.value = mappedList
    total.value = res.data.total || 0
    pageNum.value = page
  }
}

// 每页条数改变
const handleSizeChange = (size) => {
  pageSize.value = size
  fetchPoetList(1)
}

// 图片上传处理
const handleImageChange = (file) => {
  const rawFile = file.raw
  if (!rawFile) return
  uploadFile.value = rawFile
  previewImage.value = URL.createObjectURL(rawFile)
  if (isEdit.value) {
    form.image = ''
    ElMessage.info('已选择新图片，保存后将替换原有图片')
  }
}

// 打开新增弹窗
const openAddDialog = () => {
  isEdit.value = false
  // 重置表单（包含新字段）
  Object.keys(form).forEach(key => form[key] = '')
  previewImage.value = ''
  uploadFile.value = null
  showDialog.value = true
}

// 打开编辑弹窗
const openEditDialog = (row) => {
  isEdit.value = true
  // 映射数据后赋值（确保新老字段兼容）
  const mappedRow = mapFields(row)
  Object.assign(form, mappedRow)
  previewImage.value = ''
  uploadFile.value = null
  showDialog.value = true
}

// 保存逻辑
const handleSave = async () => {
  // 表单校验
  try {
    await formRef.value.validate()
  } catch (error) {
    return
  }
  submitting.value = true

  try {
    if (isEdit.value) {
      await handleUpdate()
    } else {
      await handleAdd()
    }
  } catch (error) {
    console.error('操作失败:', error)
    ElMessage.error('操作失败，请重试')
  } finally {
    submitting.value = false
  }
}

// 新增诗人（自动包含新字段）
const handleAdd = async () => {
  const formData = new FormData()
  // 遍历所有字段（除 id，新增时由后端生成）
  Object.keys(form).forEach(key => {
    if (key !== 'id') {
      formData.append(key, form[key] || '')
    }
  })
  // 附加图片文件
  if (uploadFile.value) {
    formData.append('imageData', uploadFile.value)
  }
  const res = await addPoet(formData)
  if (res.code === 0) {
    ElMessage.success('添加成功')
    showDialog.value = false
    fetchPoetList()
  } else {
    ElMessage.error(res.message || '添加失败')
  }
}

// 更新诗人（自动包含新字段）
const handleUpdate = async () => {
  const formData = new FormData()
  formData.append('id', form.id)
  // 遍历其他字段（除 image，避免覆盖旧图片路径）
  Object.keys(form).forEach(key => {
    if (key !== 'id' && key !== 'image') {
      formData.append(key, form[key] || '')
    }
  })
  // 附加图片文件（若有新图）
  if (uploadFile.value) {
    formData.append('imageData', uploadFile.value)
  }
  const res = await updatePoet(formData)
  if (res.code === 0) {
    ElMessage.success('更新成功')
    showDialog.value = false
    fetchPoetList()
  } else {
    ElMessage.error(res.message || '更新失败')
  }
}

// 清除上传文件
const clearFile = () => {
  uploadFile.value = null
  previewImage.value = ''
  if (isEdit.value && form.image) {
    ElMessage.info('已恢复显示原有图片')
  }
}

// 删除诗人
const handleDelete = (row) => {
  ElMessageBox.confirm(
      '确定要删除该诗人吗？',
      '提示',
      { type: 'warning' }
  ).then(async () => {
    const res = await deletePoet(row.id)
    if (res.code === 0) {
      ElMessage.success('删除成功')
      fetchPoetList()
    } else {
      ElMessage.error(res.message || '删除失败')
    }
  }).catch(() => {
    // 取消删除
  })
}

// 图片URL处理
const getImageUrl = (url) => {
  if (!url) return ''
  return url.startsWith('http') ? url : url
}

// 查看全部诗人
const fetchAllPoets = async () => {
  try {
    const res = await getAllPoets()
    if (res.code === 0) {
      // 映射数据（确保新老字段兼容）
      const mappedList = (res.data || []).map(mapFields)
      poetList.value = mappedList
      total.value = poetList.value.length
      pageNum.value = 1
    } else {
      ElMessage.error(res.message || '获取全部诗人失败')
    }
  } catch (error) {
    console.error('获取失败:', error)
    ElMessage.error('获取失败，请重试')
  }
}
</script>

<style scoped>
.poet-container {
  width: 95%;
  margin: 20px auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0 20px;
  border-bottom: 1px solid #eee;
}

.title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.btn-group {
  display: flex;
  gap: 10px;
}

.poet-table {
  margin: 20px 0;
}

.table-header {
  background-color: #f8f9fa !important;
  font-weight: 600;
  color: #666;
}

.pagination-wrap {
  padding: 10px 0;
  border-top: 1px solid #eee;
  margin-left: auto;
  width: fit-content;
}

.upload-area {
  width: 100%;
  min-height: 200px;
  border: 2px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: border-color 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-area:hover {
  border-color: #409eff;
}

.preview-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

.overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  text-align: center;
  padding: 8px 0;
  font-size: 14px;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8c939d;
}

.upload-icon {
  font-size: 28px;
  margin-bottom: 8px;
}

.upload-tip {
  font-size: 14px;
}

.tip {
  margin-top: 8px;
  font-size: 12px;
  color: #999;
}
</style>