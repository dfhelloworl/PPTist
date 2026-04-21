<template>
  <div class="template-preview-dialog">
    <div class="header">
      <div class="title">{{ templateName }}</div>
      <div class="slide-count">共 {{ slides.length }} 张幻灯片</div>
    </div>
    <div class="thumbnail-list">
      <div 
        class="slide-item"
        v-for="(slide, index) in slides" 
        :key="slide.id"
      >
        <div class="slide-number">{{ index + 1 }}</div>
        <ThumbnailSlide class="thumbnail" :slide="slide" :size="200" />
        <div class="slide-type" v-if="slide.type">{{ getSlideTypeLabel(slide.type) }}</div>
      </div>
    </div>
    <div class="btns">
      <Button @click="emit('cancel')" style="margin-right: 10px;">取消</Button>
      <Button type="primary" @click="emit('confirm')">确认应用</Button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useMainStore } from '@/store'
import type { Slide, SlideType } from '@/types/slides'

import ThumbnailSlide from '@/views/components/ThumbnailSlide/index.vue'
import Button from '@/components/Button.vue'

interface Props {
  slides: Slide[]
  templateName: string
}

const props = withDefaults(defineProps<Props>(), {})

const emit = defineEmits<{
  (event: 'cancel'): void
  (event: 'confirm'): void
}>()

const mainStore = useMainStore()

const slideTypeLabels: Record<SlideType, string> = {
  cover: '封面',
  contents: '目录',
  transition: '过渡',
  content: '内容',
  end: '结束',
}

const getSlideTypeLabel = (type: SlideType) => {
  return slideTypeLabels[type] || ''
}

onMounted(() => {
  mainStore.setDisableHotkeysState(true)
})

onUnmounted(() => {
  mainStore.setDisableHotkeysState(false)
})
</script>

<style lang="scss" scoped>
.template-preview-dialog {
  font-size: 13px;
  line-height: 1.675;

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
    padding-bottom: 10px;
    border-bottom: 1px solid $borderColor;

    .title {
      font-size: 16px;
      font-weight: 700;
      color: $themeColor;
    }

    .slide-count {
      font-size: 12px;
      color: #666;
    }
  }

  .thumbnail-list {
    max-height: 380px;
    overflow-y: auto;
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    padding: 5px;

    @include overflow-overlay();

    .slide-item {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      width: calc(25% - 12px);

      .slide-number {
        position: absolute;
        top: -8px;
        left: -8px;
        width: 24px;
        height: 24px;
        display: flex;
        justify-content: center;
        align-items: center;
        background-color: $themeColor;
        color: #fff;
        font-size: 12px;
        border-radius: 50%;
        z-index: 1;
      }

      .thumbnail {
        width: 100%;
        border: 2px solid rgba($color: $themeColor, $alpha: .15);
        border-radius: $borderRadius;
      }

      .slide-type {
        margin-top: 5px;
        font-size: 12px;
        color: #666;
      }
    }
  }

  .btns {
    margin-top: 15px;
    text-align: right;
    padding-top: 10px;
    border-top: 1px solid $borderColor;
  }
}
</style>
