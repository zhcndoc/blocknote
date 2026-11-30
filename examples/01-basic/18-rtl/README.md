# 从右到左（RTL）

在希伯来语、阿拉伯语和波斯语之间切换，体验本地化界面和示例内容，切换语言会重置已有编辑。使用所选词典和 Mantine 的 `DirectionProvider`，并在 `BlockNoteView` 上设置 `dir="rtl"`，即可本地化界面并镜像布局，同时让代码保持从左到右。`DirectionProvider` 使用 `initialDirection="rtl"` 和 `detectDirection={false}`，让示例独立于外层演练场的方向，始终以 RTL 布局显示。

**试一试！** 编辑嵌套列表、打开区块菜单、编辑链接，或在空段落中输入 `/` 和 `:sm`，体验斜杠菜单和表情符号选择器。

**相关文档**

- [编辑器设置](/docs/getting-started/editor-setup)
- [本地化](/docs/features/localization)
- [Mantine RTL 设置](https://mantine.dev/styles/rtl/)
