<template>
  <div>
    <el-card style="margin: 10px 0">
      <el-form class="category-form">
        <el-form-item label="一级分类" class="form-item-third">
          <el-select
            :disabled="scene == 1 ? false : true"
            placeholder="请选择"
            v-model="categoryStore.c1Id"
            @change="handler"
          >
            <el-option
              v-for="c1 in categoryStore.c1Arr"
              :key="c1.id"
              :label="c1.name"
              :value="c1.id"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="二级分类" class="form-item-third">
          <el-select
            :disabled="scene == 1 ? false : true"
            placeholder="请选择"
            v-model="categoryStore.c2Id"
            @change="handler1"
          >
            <el-option
              v-for="c2 in categoryStore.c2Arr"
              :key="c2.id"
              :label="c2.name"
              :value="c2.id"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="三级分类" class="form-item-third">
          <el-select
            :disabled="scene == 1 ? false : true"
            placeholder="请选择"
            v-model="categoryStore.c3Id"
          >
            <el-option
              v-for="c3 in categoryStore.c3Arr"
              :key="c3.id"
              :label="c3.name"
              :value="c3.id"
            />
          </el-select>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import Index from '@/layout/index.vue'
import useCategoryStore from '@/store/modules/category'
import { onMounted, ref } from 'vue'

defineProps(['scene'])

const categoryStore = useCategoryStore()

onMounted(async () => {
  await categoryStore.getC1()
})

const handler = async () => {
  categoryStore.c2Arr = []
  categoryStore.c2Id = ''
  categoryStore.c3Arr = []
  categoryStore.c3Id = ''
  await categoryStore.getC2()
}

const handler1 = async () => {
  categoryStore.c3Arr = []
  categoryStore.c3Id = ''
  await categoryStore.getC3()
}
</script>

<style scoped lang="scss">
.category-form {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  .form-item-third {
    margin-bottom: 0;
  }
}
</style>
