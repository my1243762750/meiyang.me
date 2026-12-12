# meiyang.me

Meiyang 的中英文个人作品集与技术博客。

## 技术栈

Next.js、React、TypeScript、Tailwind CSS、next-intl。界面遵循 mei-ui-system。

## 本地启动

```sh
npm ci
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

## 环境变量

默认无需环境变量。子路径部署时，在构建阶段设置 `NEXT_PUBLIC_BASE_PATH`，如 `/portfolio`。独立部署包可设置 `NEXT_OUTPUT=standalone`。

## 部署

导入 Vercel 后使用默认的 Next.js 构建设置。自托管运行 `npm run build` 和 `npm run start`。

独立部署时，将 `public`、`content` 和 `.next/static` 复制到 `.next/standalone` 的相应位置，在产物目录运行 `node server.js`。
