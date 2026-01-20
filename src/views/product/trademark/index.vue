<template>
  <el-card>
    <el-button
      class="btn-add"
      type="primary"
      icon="plus"
      style="margin-bottom: 10px"
      @click="addTrademark"
      >添加品牌</el-button
    >

    <el-table stripe style="width: 100%" border :data="trademarkArr">
      <el-table-column label="序号" width="80px" align="center" type="index"></el-table-column>
      <el-table-column label="品牌名称" align="center" prop="tmName"> </el-table-column>
      <el-table-column label="品牌logo" align="center">
        <template #="{ row, $index }">
          <img :src="row.logoUrl" alt="" width="100" height="100" />
        </template>
      </el-table-column>
      <el-table-column label="品牌操作">
        <template #="{ row }">
          <el-button
            type="primary"
            size="small"
            icon="Edit"
            @click="editTrademark(row)"
          ></el-button>
          <el-popconfirm
            width="220"
            title="您确定要删除该品牌吗？"
            confirm-button-text="确定"
            cancel-button-text="取消"
            @confirm="deleteTrademark(row)"
          >
            <template #reference>
              <el-button type="primary" size="small" icon="Delete"></el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <div class="demo-pagination-block">
      <el-pagination
        @size-change="getHasTrademark()"
        @current-change="getHasTrademark"
        v-model:current-page="pageNo"
        v-model:page-size="pageSize"
        :page-sizes="[3, 5, 7, 9]"
        :page-count="9"
        :background="true"
        :total="total"
        layout="total, sizes, prev, pager, next, ->, jumper"
        style="margin: 10px"
      />
    </div>
  </el-card>

  <!-- 对话框 -->
  <el-dialog v-model="dialogFormVisible" width="500" :title="title" style="padding: 30px">
    <el-form style="width: 80%" :rules="rules" :model="trademarkForm" ref="formRef">
      <el-form-item label="品牌名称" prop="tmName">
        <el-input v-model="trademarkForm.tmName" />
      </el-form-item>

      <el-form-item label="品牌logo" prop="logoUrl">
        <el-upload
          class="avatar-uploader"
          action="/api/admin/product/fileUpload"
          :show-file-list="false"
          :on-success="handleAvatarSuccess"
          :before-upload="beforeAvatarUpload"
          :headers="{ token: token }"
        >
          <img
            v-if="trademarkForm.logoUrl"
            :src="trademarkForm.logoUrl"
            class="avatar"
            style="width: 100%"
          />
          <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
        </el-upload>
      </el-form-item>

      <div class="text">*文件大小应小于4MB；支持jpg、jpeg、png格式</div>
    </el-form>
    <div class="buttons">
      <el-button @click="dialogFormVisible = false">取消</el-button>
      <el-button type="primary" @click="confirm"> 确认 </el-button>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Records, TradeMarkResponseData, TradeMark } from '@/api/product/trademark/type'
import {
  reqAddOrUpdateTrademark,
  reqHasTrademark,
  reqDeleteTrademark,
} from '@/api/product/trademark'
import { ElMessage, UploadProps, formEmits } from 'element-plus'
import { GET_TOKEN } from '@/utils/token'

let total = ref<number>(0)
let pageNo = ref<number>(1)
let pageSize = ref<number>(3)
// 存储已有品牌的数据
let trademarkArr = ref<Records>([])
// 存储当前编辑的品牌信息
let trademarkForm = ref<TradeMark>({
  tmName: '',
  logoUrl: '',
})
let title = ref('')

let dialogFormVisible = ref(false)
// elform组件实例对象
let formRef = ref()
const token = GET_TOKEN()

// 获取已有品牌数据函数
const getHasTrademark = async (pager = 1) => {
  // 当前页码
  pageNo.value = pager
  let result: TradeMarkResponseData = await reqHasTrademark(pageNo.value, pageSize.value)
  if (result.code == 200) {
    total.value = result.data.total
    trademarkArr.value = result.data.records
  }
}

const validatorTmName = (rule: any, value: any, callback: any) => {
  if (value.trim().length >= 1) {
    callback()
  } else {
    callback(new Error('品牌名称应大于等于一个字符'))
  }
}

const validatorLogoUrl = (rule: any, value: any, callback: any) => {
  if (value && value.trim() !== '') {
    callback()
  } else {
    callback(new Error('请上传品牌logo'))
  }
}

const rules = {
  tmName: [{ required: true, trigger: 'blur', validator: validatorTmName }],
  logoUrl: [{ required: true, trigger: 'blur', validator: validatorLogoUrl }],
}

// 上传图片的限制钩子
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rowFile) => {
  if (
    rowFile.type == 'image/jpeg' ||
    rowFile.type == 'image/png' ||
    rowFile.type == 'image/jpg' ||
    rowFile.type == 'image/gif'
  ) {
    if (rowFile.size / 1024 / 1024 < 4) {
      return true
    } else {
      ElMessage({
        type: 'error',
        message: '上传的图片大小不能超过4MB',
      })
      return false
    }
  } else {
    ElMessage({
      type: 'error',
      message: '上传的图片格式不正确,请上传jpg、jpeg、png、gif格式的图片',
    })
    return false
  }
}

// 点击添加按钮对应的回调钩子
const addTrademark = () => {
  title.value = '添加品牌信息'
  dialogFormVisible.value = true
  // 重置表单
  trademarkForm.value = {
    tmName: '',
    logoUrl: '',
  }
}

const editTrademark = (row: TradeMark) => {
  title.value = '修改品牌信息'
  dialogFormVisible.value = true

  trademarkForm.value = {
    id: trademarkArr.value[0].id,
    tmName: trademarkArr.value[0].tmName,
    logoUrl: trademarkArr.value[0].logoUrl,
  }
}

const deleteTrademark = async (row: TradeMark) => {
  let result: any = await reqDeleteTrademark(row.id)
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: '删除成功！',
    })
    await getHasTrademark(trademarkArr.value.length > 1 ? pageNo.value : pageNo.value - 1)
  } else {
    ElMessage({
      type: 'error',
      message: result.message,
    })
  }
}
const handleAvatarSuccess: UploadProps['onSuccess'] = (response, uploadFile) => {
  trademarkForm.value.logoUrl = response.data
  formRef.value.clearValidate('logoUrl')
}

const confirm = async () => {
  // 表单验证
  await formRef.value.validate()
  let result: any = await reqAddOrUpdateTrademark(trademarkForm.value)
  if (result.code == 200) {
    dialogFormVisible.value = false
    ElMessage({
      type: 'success',
      message: trademarkForm.value.id ? '修改成功' : '添加成功',
    })
    // 重新获取第一页数据
    await getHasTrademark(1)
  } else {
    console.log(result)
    ElMessage({
      type: 'error',
      message: result.message,
    })
  }
  dialogFormVisible.value = false
}

onMounted(() => {
  getHasTrademark()
})
</script>

<style scoped lang="scss">
.btn-add {
  margin-bottom: 10px;
  display: block;
}

.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}

.text {
  // color: #909399;
  color: red;
  font-size: 12px;
  display: flex;
}

.buttons {
  margin-top: 10px;
  display: flex;
  justify-content: flex-end;
}
</style>
