# 蔡源博个人作品站

一个面向本地预览与后续部署的个人作品集站点，定位为“体育门店运营管理 + AI 运营工具实践”。

## 结构

- `src/data/content.ts`：站点内容的唯一数据源
- `src/components/`：页面展示组件
- `src/styles/global.css`：主题、布局、响应式与动效
- `public/`：静态资源

## 运行

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 维护建议

优先修改 `src/data/content.ts` 更新文案和项目数据。新增板块时，再添加对应组件并在 `src/App.tsx` 中装配。
