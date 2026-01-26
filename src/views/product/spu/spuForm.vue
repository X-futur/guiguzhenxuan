<template>
  <el-form>
    <el-form-item label="SPU名称">
      <el-input v-model="spuParams.spuName"></el-input>
    </el-form-item>
    <el-form-item label="SPU品牌">
      <el-select style="width: 200px" v-model="spuParams.tmId">
        <el-option
          v-for="item in AllTradeMarks"
          :key="item.id"
          :label="item.tmName"
          :value="item.id"
        ></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="SPU描述">
      <el-input type="textarea" v-model="spuParams.description"></el-input>
    </el-form-item>
    <el-form-item label="SPU图片">
      <el-upload
        v-model:file-list="imgList"
        action="/api/admin/product/fileUpload"
        list-type="picture-card"
        :on-preview="handlePictureCardPreview"
        :on-remove="handleRemove"
      >
        <el-icon><Plus /></el-icon>
      </el-upload>

      <el-dialog v-model="dialogVisible">
        <img w-full :src="dialogImageUrl" alt="Preview Image" />
      </el-dialog>
    </el-form-item>
    <el-form-item label="SPU销售属性">
      <el-select
        style="width: 200px"
        v-model="saleAttrIdAndValueName"
        :placeholder="unSelectSaleAttr.length ? `还需要选择${unSelectSaleAttr.length}个` : `无`"
      >
        <el-option
          v-for="item in unSelectSaleAttr"
          :key="item.id"
          :label="item.name"
          :value="`${item.id}:${item.name}`"
        >
        </el-option>
      </el-select>

      <el-button
        type="primary"
        icon="Plus"
        style="margin: 10px"
        @click="addSaleAttr"
        :disabled="saleAttrIdAndValueName ? false : true"
        >添加属性值</el-button
      >
      <el-table border stripe :data="saleAttr">
        <el-table-column type="index" label="序号" width="80px" align="center"></el-table-column>
        <el-table-column label="销售属性名字" align="center" prop="saleAttrName"></el-table-column>
        <el-table-column label="销售属性值" align="center">
          <template #="{ row }">
            <el-tag
              style="margin: 0px 5px"
              @close="row.spuSaleAttrValueList.splice(index, 1)"
              v-for="(item, index) in row.spuSaleAttrValueList"
              :key="row.id"
              class="mx-1"
              closable
            >
              {{ item.saleAttrValueName }}
            </el-tag>
            <el-input
              @blur="toLook(row)"
              v-model="row.saleAttrValue"
              v-if="row.flag == true"
              placeholder="请你输入属性值"
              size="small"
              style="width: 100px"
            ></el-input>
            <el-button
              @click="toEdit(row)"
              v-else
              type="primary"
              size="small"
              icon="Plus"
            ></el-button>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template #="{ $index }">
            <el-button
              type="primary"
              size="small"
              icon="Delete"
              @click="saleAttr.splice($index, 1)"
            ></el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="confirm">确定</el-button>
      <el-button type="primary" @click="cancel">取消</el-button>
    </el-form-item>
  </el-form>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import type {
  SaleAttrValue,
  HasSaleAttr,
  SaleAttr,
  SpuImg,
  Trademark,
  AllTradeMark,
  SpuHasImg,
  SaleAttrResponseData,
  HasSaleAttrResponseData,
  SpuData,
} from '@/api/product/spu/type'
import {
  reqAllTradeMark,
  reqSpuImageList,
  reqSpuHasSaleAttr,
  reqAllSaleAttr,
  reqAddOrUpdateSpu,
} from '@/api/product/spu'
import { ElMessage } from 'element-plus'
import type { UploadProps } from 'element-plus'
import useCategoryStore from '@/store/modules/category'

let categoryStore = useCategoryStore()

const props = defineProps(['scene'])
const emit = defineEmits(['changeScene'])

let spuParams = ref<SpuData>({
  category3Id: undefined,
  spuName: '',
  tmId: undefined,
  description: '',
  spuImageList: [],
  spuSaleAttrList: [],
})

// 所有品牌信息
let AllTradeMarks = ref<Trademark[]>([])
// 商品图片
let imgList = ref<SpuImg[]>([])
// 已有的SPU销售属性
let saleAttr = ref<SaleAttr[]>([])
// 全部销售属性
let allSaleAttr = ref<HasSaleAttr[]>([])
let dialogImageUrl = ref('')
let dialogVisible = ref<boolean>(false)
//将来收集还未选择的销售属性的ID与属性值的名字
let saleAttrIdAndValueName = ref<string>('')

//计算出当前SPU还未拥有的销售属性
let unSelectSaleAttr = computed(() => {
  //全部销售属性:颜色、版本、尺码
  //已有的销售属性:颜色、版本
  if (!Array.isArray(saleAttr.value)) {
    return allSaleAttr.value
  }
  let unSelectArr = allSaleAttr.value.filter((item) => {
    return saleAttr.value.every((item1) => {
      return item.name != item1.saleAttrName
    })
  })
  return unSelectArr
})

const initHasSpuData = async (spu: SpuData) => {
  spuParams.value = spu
  let result: AllTradeMark = await reqAllTradeMark() // 获取全部品牌
  let result1: SpuHasImg = await reqSpuImageList(spu.id as number) // 获取品牌全部售卖商品的图片
  let result2: SaleAttrResponseData = await reqSpuHasSaleAttr(spu.id as number) // 获取已有的SPU销售属性的数据
  let result3: HasSaleAttrResponseData = await reqAllSaleAttr() // 获取全部的销售属性

  AllTradeMarks.value = result.data
  // map函数用于遍历所有数据
  imgList.value =
    result1.data && result1.data.length > 0
      ? result1.data.map((item) => {
          return {
            name: item.imgName,
            url: item.imgUrl,
          }
        })
      : []

  saleAttr.value = result2.data || []
  allSaleAttr.value = result3.data || []
}

const initAddSpu = async (c3Id: number) => {
  // 清空数据
  Object.assign(spuParams.value, {
    category3Id: c3Id,
    spuName: '',
    tmId: '',
    description: '',
    spuImageList: [],
    spuSaleAttrList: [],
  })
  imgList.value = []
  saleAttr.value = []
  saleAttrIdAndValueName.value = ''

  // 存储当前三级分类的ID
  spuParams.value.category3Id = c3Id

  // 获取全部品牌、属性信息并存储
  let result = await reqAllTradeMark()
  let result1 = await reqAllSaleAttr()
  AllTradeMarks.value = result.data
  allSaleAttr.value = result1.data
}

const addSaleAttr = () => {
  const [baseSaleAttrId, saleAttrName] = saleAttrIdAndValueName.value.split(':')
  let newSaleAttr: SaleAttr = {
    baseSaleAttrId: Number(baseSaleAttrId),
    saleAttrName: String(saleAttrName),
    spuSaleAttrValueList: [],
  }
  saleAttr.value.push(newSaleAttr)
  // 清空收集到的数据
  saleAttrIdAndValueName.value = ''
}

// 上传前的钩子，约束上传文件的大小和类型
// const handlerUpload = (file: any) => {
//   if (
//     file.type == 'image/jpg' ||
//     file.type == 'image/jpeg' ||
//     file.type == 'image/png' ||
//     file.type == 'image/gif'
//   ) {
//     if (file.size / 1024 / 1024 < 3) {
//       return true
//     } else {
//       ElMessage({
//         type: 'error',
//         message: '上传的图片大小不能超过3MB',
//       })
//       return false
//     }
//   } else {
//     ElMessage({
//       type: 'error',
//       message: '上传的文件只能是jpg/jpeg, png, gif等格式',
//     })
//   }
// }

// 上传成功的钩子
// const handleUploadSuccess = (response: any, uploadFile: any) => {
//   if (response.code === 200) {
//     ElMessage({
//       type: 'success',
//       message: '上传成功',
//     })
//     // 更新图片列表
//     imgList.value.push({
//       name: uploadFile.name,
//       url: response.data,
//     })
//   } else {
//     ElMessage({
//       type: 'error',
//       message: '上传失败',
//     })
//   }
// }

const handleRemove: UploadProps['onRemove'] = (uploadFile, uploadFiles) => {
  console.log(uploadFile, uploadFiles)
}

const handlePictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url!
  dialogVisible.value = true
}

const cancel = () => {
  emit('changeScene', { data: 1, params: 'update' })
}

const confirm = async () => {
  //整理参数
  //发请求:添加SPU|更新已有的SPU
  //成功
  //失败
  //1:照片墙的数据
  spuParams.value.spuImageList = imgList.value.map((item: any) => {
    return {
      imgName: item.name, //图片的名字
      imgUrl: (item.response && item.response.data) || item.url,
    }
  })
  //2:整理销售属性的数据
  spuParams.value.spuSaleAttrList = saleAttr.value
  let result = await reqAddOrUpdateSpu(spuParams.value)
  console.log(result)
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: spuParams.value.id ? '更新成功' : '添加成功',
    })
    //通知父组件切换场景为1
    emit('changeScene', { data: 1, params: spuParams.value.id ? 'update' : 'add' })
  } else {
    ElMessage({
      type: 'error',
      message: spuParams.value.id ? '更新失败' : '添加失败',
    })
  }
}

const toLook = (row: SaleAttr) => {
  //整理收集的属性的ID与属性值的名字
  const { baseSaleAttrId, saleAttrValue } = row
  //整理成服务器需要的属性值形式
  let newSaleAttrValue: SaleAttrValue = {
    baseSaleAttrId,
    saleAttrValueName: saleAttrValue as string,
  }

  //非法情况判断
  if ((saleAttrValue as string).trim() == '') {
    ElMessage({
      type: 'error',
      message: '属性值不能为空',
    })
    return
  }
  //判断属性值是否在数组当中存在
  let repeat = row.spuSaleAttrValueList.find((item) => {
    return item.saleAttrValueName == saleAttrValue
  })

  if (repeat) {
    ElMessage({
      type: 'error',
      message: '属性值重复',
    })
    return
  }

  //追加新的属性值对象
  row.spuSaleAttrValueList.push(newSaleAttrValue)
  //切换为查看模式
  row.flag = false
}

const toEdit = (row: SaleAttr) => {
  //点击按钮的时候,input组件不就不出来->编辑模式
  row.flag = true
  row.saleAttrValue = ''
}

onMounted(() => {
  initAddSpu(categoryStore.c3Id as number)
})

defineExpose({ initAddSpu, initHasSpuData })
</script>

<style scoped lang="scss">
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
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
</style>
