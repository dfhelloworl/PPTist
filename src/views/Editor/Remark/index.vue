<template>
  <div class="remark">
    <div class="header">
      <div class="header-left">
        <span class="title">演讲者备注</span>
        <span class="slide-info">第 {{ slideIndex + 1 }} / {{ slidesLength }} 页</span>
      </div>
      <div class="header-right">
        <div class="toggle-btn" @click="toggleCollapse">
          <i-icon-park-outline:up class="toggle-icon" v-if="isCollapsed" />
          <i-icon-park-outline:down class="toggle-icon" v-else />
        </div>
      </div>
    </div>
    <div 
      class="content" 
      v-show="!isCollapsed"
      :style="{ height: `${contentHeight}px` }"
    >
      <div 
        class="resize-handler"
        @mousedown="$event => resize($event)"
      ></div>
      <Editor
        :value="remark"
        ref="editorRef"
        @update="value => handleInput(value)"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useSlidesStore } from '@/store'

import Editor from './Editor.vue'

const slidesStore = useSlidesStore()
const { currentSlide, slideIndex, slides } = storeToRefs(slidesStore)

const HEADER_HEIGHT = 36
const MIN_CONTENT_HEIGHT = 80
const MAX_CONTENT_HEIGHT = 360
const DEFAULT_CONTENT_HEIGHT = 150

const isCollapsed = ref(false)
const contentHeight = ref(DEFAULT_CONTENT_HEIGHT)

const editorRef = useTemplateRef<InstanceType<typeof Editor>>('editorRef')

const slidesLength = computed(() => slides.value.length)

watch(() => currentSlide.value.id, () => {
  nextTick(() => {
    editorRef.value!.updateTextContent()
  })
}, {
  immediate: true,
})

const remark = computed(() => currentSlide.value?.remark || '')

const handleInput = (content: string) => {
  slidesStore.updateSlide({ remark: content })
}

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}

const resize = (e: MouseEvent) => {
  let isMouseDown = true
  const startPageY = e.pageY
  const originHeight = contentHeight.value

  document.onmousemove = e => {
    if (!isMouseDown) return

    const currentPageY = e.pageY

    const moveY = currentPageY - startPageY
    let newHeight = -moveY + originHeight

    if (newHeight < MIN_CONTENT_HEIGHT) newHeight = MIN_CONTENT_HEIGHT
    if (newHeight > MAX_CONTENT_HEIGHT) newHeight = MAX_CONTENT_HEIGHT

    contentHeight.value = newHeight
  }

  document.onmouseup = () => {
    isMouseDown = false
    document.onmousemove = null
    document.onmouseup = null
  }
}
</script>

<style lang="scss" scoped>
.remark {
  position: relative;
  border-top: 1px solid $borderColor;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}
.header {
  height: 36px;
  min-height: 36px;
  padding: 0 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f5f5f5;
  border-bottom: 1px solid $borderColor;
  flex-shrink: 0;
  .header-left {
    display: flex;
    align-items: center;
    .title {
      font-size: 14px;
      color: #333;
      margin-right: 12px;
    }
    .slide-info {
      font-size: 12px;
      color: #999;
    }
  }
  .header-right {
    display: flex;
    align-items: center;
  }
}
.toggle-btn {
  width: 24px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  color: #666;
  flex-shrink: 0;
  &:hover {
    color: #333;
    background-color: rgba(0, 0, 0, 0.05);
    border-radius: 4px;
  }
  .toggle-icon {
    font-size: 18px;
  }
}
.content {
  position: relative;
  flex-shrink: 0;
  min-height: 0;
  overflow: hidden;
}
.resize-handler {
  height: 7px;
  position: absolute;
  top: -3px;
  left: 0;
  right: 0;
  cursor: n-resize;
  z-index: 2;
}
</style>
