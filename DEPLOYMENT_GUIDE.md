# GitHub Pages 部署指南

## 前提条件
- 拥有 GitHub 账号
- 安装了 Git

## 部署步骤

### 1. 初始化 Git 仓库（如果还没有）

在项目根目录打开终端，执行：

```bash
cd d:/AI-Work/H5-system
git init
git add .
git commit -m "Initial commit: Anti-fake H5 project"
```

### 2. 在 GitHub 创建仓库

1. 登录 GitHub：https://github.com
2. 点击右上角的 "+" 号，选择 "New repository"
3. 填写仓库信息：
   - Repository name: `H5-system` 或 `anti-fake-h5`
   - Description: 防伪验证H5页面
   - 选择 Public（公开）
   - **不要**勾选 "Add a README file"
4. 点击 "Create repository"

### 3. 关联远程仓库并推送

复制 GitHub 给出的命令，或执行以下命令（替换 YOUR_USERNAME 为你的 GitHub 用户名）：

```bash
git remote add origin https://github.com/YOUR_USERNAME/H5-system.git
git branch -M main
git push -u origin main
```

### 4. 配置 GitHub Pages

1. 进入你的 GitHub 仓库页面
2. 点击 "Settings"（设置）
3. 在左侧菜单找到 "Pages"
4. 在 "Build and deployment" 部分：
   - Source: 选择 "GitHub Actions"
5. 保存设置

### 5. 等待部署完成

1. 点击仓库顶部的 "Actions" 标签
2. 你会看到一个正在运行的工作流
3. 等待绿色的勾号出现（通常需要 1-3 分钟）
4. 部署成功后，访问地址为：
   ```
   https://YOUR_USERNAME.github.io/anti-fake-h5/
   ```

### 6. 生成二维码

部署成功后：
1. 复制你的 GitHub Pages 地址
2. 访问 https://cli.im/
3. 粘贴地址并生成二维码
4. 下载二维码图片

## 更新项目

以后如果修改了代码，只需要：

```bash
git add .
git commit -m "更新说明"
git push
```

推送后会自动重新部署。

## 常见问题

### Q: 页面显示 404
A: 检查 vite.config.js 中的 base 路径是否与仓库名称一致

### Q: 样式或图片加载失败
A: 确保所有资源路径使用相对路径

### Q: 部署失败
A: 查看 Actions 标签页的错误日志，通常是依赖安装或构建失败

## 注意事项

- GitHub Pages 是免费的，但仓库必须是 Public
- 部署后的网站是公开的，任何人都可以访问
- 每次推送到 main 分支都会自动重新部署
- 首次部署可能需要等待几分钟

## 访问地址

部署成功后，你的 H5 页面地址为：
```
https://YOUR_USERNAME.github.io/anti-fake-h5/
```

将 YOUR_USERNAME 替换为你的 GitHub 用户名。

