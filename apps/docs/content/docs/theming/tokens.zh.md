<!-- en: 50b592af -->
Token 是一个有名称的决定：`--os-bg` 就是页面背景，不管它今天是什么颜色。组件和页面使用名称，主题决定数值。

## 名称说明用途

这里没有 `grey-500` 可选。颜色按位置或含义命名：`tile`、`muted`、`border-strong`、`status-review`、`accent`。因此主题可以把页面变成浅色，项目也可以加入一种颜色，而组件无需知道。

| 分组 | 名称 | 用途 |
|---|---|---|
| 颜色 | `bg`, `tile`, `surface`, `text`, `border`, `accent`, `status-…`, `priority-…` | 表面、文字、线条、项目自己的颜色，以及少数信号 |
| 文字 | `font-…`, `size-…`, `tracking-…` | 字体和字号 |
| 尺寸 | `space-…`, `radius`, `radius-…`, `stroke`, `control`, `touch` | 间距、圆角、线条和控件高度 |
| 层级阴影 | `shadow-card`, `shadow-overlay` | 卡片四周，以及在页面之上打开的内容四周的阴影 |
| 图层 | `z-…` | 谁覆盖在谁上面 |
| 动效 | `duration-…`, `ease-…` | 变化持续多久，以及它的曲线 |

[CSS 变量](/docs/theming/css-variables)列出了全部变量及其数值。

## 一个来源文件

`packages/tokens/tokens.json` 包含所有 token，采用 [Design Tokens Community Group](https://www.designtokens.org) 的格式：数值写在 `$value` 中。组件样式、包中的 CSS、本站、`DESIGN.md` 和命令行都读取这个文件。没有任何地方手工重复数值。

主题是第二个文件，只包含不同之处，例如 `packages/tokens/themes/light.json`。

## 随读者变化的数值

有些 token 随设备变化。控件在触摸屏上更高，标题在手机上更小；当用户要求减少动效时，过渡时长为 0。这些都写在 token 里，所以代码只要使用名称就自动具备。

## 外观的规则

该文件还规定外观可以使用什么，例如渐变和不属于 token 的阴影。`88os check` 从中读取限制，所以更换视觉基础时，检查规则会随数值一起改变。

## 目前是暂定的

两个主题在来源文件中都标记为 `temporary`，网站会显示这个标记。视觉基础确定后，数值和标记会改变。名称打算保持不变。
