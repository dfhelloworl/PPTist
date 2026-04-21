<template>
  <div class="pptist-editor">
    <EditorHeader class="layout-header" />
    <div class="layout-content">
      <Thumbnails class="layout-content-left" />
      <div class="layout-content-center">
        <CanvasTool class="center-top" />
        <Canvas class="center-body" :style="{ height: `calc(100% - ${isRemarkCollapsed ? 36 : remarkHeight}px)` }" />
        <Remark
          class="center-bottom" 
          v-model:height="remarkHeight" 
          @toggleCollapse="handleToggleCollapse"
          :style="{ height: isRemarkCollapsed ? '36px' : `${remarkHeight}px` }"
        />
      </div>
      <Toolbar class="layout-content-right" />
    </div>
  </div>

  <SelectPanel v-if="showSelectPanel" />
  <SearchPanel v-if="showSearchPanel" />
  <NotesPanel v-if="showNotesPanel" />
  <MarkupPanel v-if="showMarkupPanel" />
  <SymbolPanel v-if="showSymbolPanel" />
  <ImageLibPanel v-if="showImageLibPanel" />

  <Modal
    :visible="!!dialogForExport" 
    :width="680"
    @closed="closeExportDialog()"
  >
    <ExportDialog />
  </Modal>

  <Modal
    :visible="!!showAIPPTDialog" 
    :width="720"
    :closeOnClickMask="false"
    :closeOnEsc="false"
    closeButton
    :wrapStyle="{ opacity: showAIPPTDialog === 'running' ? 0 : 1 }"
    @closed="closeAIPPTDialog()"
  >
    <AIPPTDialog />
  </Modal>

  <Modal
    :visible="showTemplatePreviewDialog" 
    :width="800"
    @closed="closeTemplatePreviewDialog()"
  >
    <TemplatePreviewDialog
      v-if="templatePreviewData"
      :slides="templatePreviewData.slides as any"
      :templateName="templatePreviewData.templateName as string"
      @cancel="closeTemplatePreviewDialog()"
      @confirm="confirmApplyTemplate()"
    />
  </Modal>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useMainStore } from '@/store'
import useGlobalHotkey from '@/hooks/useGlobalHotkey'
import usePasteEvent from '@/hooks/usePasteEvent'

import EditorHeader from './EditorHeader/index.vue'
import Canvas from './Canvas/index.vue'
import CanvasTool from './CanvasTool/index.vue'
import Thumbnails from './Thumbnails/index.vue'
import Toolbar from './Toolbar/index.vue'
import Remark from './Remark/index.vue'
import ExportDialog from './ExportDialog/index.vue'
import SelectPanel from './SelectPanel.vue'
import SearchPanel from './SearchPanel.vue'
import NotesPanel from './NotesPanel.vue'
import SymbolPanel from './SymbolPanel.vue'
import MarkupPanel from './MarkupPanel.vue'
import ImageLibPanel from './ImageLibPanel.vue'
import AIPPTDialog from './AIPPTDialog.vue'
import TemplatePreviewDialog from './TemplatePreviewDialog.vue'
import Modal from '@/components/Modal.vue'

import { useSlidesStore } from '@/store'

const mainStore = useMainStore()
const slidesStore = useSlidesStore()
const {
  dialogForExport,
  showSelectPanel,
  showSearchPanel,
  showNotesPanel,
  showSymbolPanel,
  showMarkupPanel,
  showImageLibPanel,
  showAIPPTDialog,
  showTemplatePreviewDialog,
  templatePreviewData,
} = storeToRefs(mainStore)

const closeExportDialog = () => mainStore.setDialogForExport('')
const closeAIPPTDialog = () => mainStore.setAIPPTDialogState(false)

const closeTemplatePreviewDialog = () => {
  mainStore.setTemplatePreviewDialogState(false)
  mainStore.setTemplatePreviewData(null)
}

const confirmApplyTemplate = () => {
  if (templatePreviewData.value) {
    const { slides, theme } = templatePreviewData.value
    slidesStore.setSlides(slides as any, theme as any)
  }
  closeTemplatePreviewDialog()
}

const remarkHeight = ref(150)
const isRemarkCollapsed = ref(false)

const handleToggleCollapse = (collapsed: boolean) => {
  isRemarkCollapsed.value = collapsed
}

useGlobalHotkey()
usePasteEvent()
</script>

<style lang="scss" scoped>
.pptist-editor {
  height: 100%;
}
.layout-header {
  height: 40px;
}
.layout-content {
  height: calc(100% - 40px);
  display: flex;
}
.layout-content-left {
  width: 160px;
  height: 100%;
  flex-shrink: 0;
}
.layout-content-center {
  width: calc(100% - 160px - 260px);
  display: flex;
  flex-direction: column;

  .center-top {
    height: 40px;
    flex-shrink: 0;
  }
  .center-body {
    flex-shrink: 0;
  }
  .center-bottom {
    flex-shrink: 0;
  }
}
.layout-content-right {
  width: 260px;
  height: 100%;
}
</style>
