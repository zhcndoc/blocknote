# 表格排序的视觉提示

拖动时，BlockNote 会高亮显示正在移动的行或列，标出放置位置的边缘，并显示预览。此示例采用受 Microsoft Loop 启发的配色方案，为浅色和深色模式下的表格和视觉提示设置样式。

> **试一试！**将鼠标悬停在单元格上，拖动其中一个控制柄，重新排列项目计划。

`.bn-table-drag-preview` 容器中包含快照。其中的表格沿用编辑器的配色方案。设置 `--bn-table-drag-source-color` 和 `--bn-table-drag-source-outline` 可调整拖动源的高亮样式，设置 `--bn-table-drop-cursor-color` 可调整放置标记的样式。

**相关文档：**

- [表格](/docs/features/blocks/tables)
- [覆盖 CSS](/docs/react/styling-theming/overriding-css)
