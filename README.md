# 博哥的 AI 个人站

个人首页展示博哥的 AI 实践、X 和联络方式。独立充值页支持 ChatGPT、Claude 和 Gemini 的开通与续费咨询，可复制咨询内容到微信，也可通过本地邮件客户端发送。

## 运行

- npm install 安装依赖
- npm run dev 启动开发服务器
- npm run build 生成部署文件
- npm run preview 预览构建结果

## 内容维护

- src/App.tsx 维护首页与 AI 实践
- src/site.ts 维护 X、邮箱、微信二维码路径和充值咨询工具
- src/Recharge.tsx 维护充值咨询流程
- src/index.css 维护全站样式

首页使用 /，充值页使用 /recharge/。两页由 Vite 独立构建，可直接访问。报价和办理通过微信或邮件确认，咨询表单在访客浏览器生成咨询文字。
