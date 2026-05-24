# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## 项目简介

`E:\claude-study` 是一个IT培训机构"百战程序员"的官方网站项目，包含前端展示页面和相关的学习资源。

## 技术栈

- 前端: HTML5, CSS3, JavaScript (ES6+)
- 框架: 无(纯原生开发)
- 构建工具: 暂未使用
- 响应式设计: 支持移动端适配

## 项目结构

建议的完整项目结构:

```
baizhan/
├── index.html           # 主页面(当前baizhan.html)
├── README.md            # 项目说明
├── assets/              # 静态资源
│   ├── css/             # 样式文件
│   ├── js/              # JavaScript文件
│   ├── images/          # 图片资源
│   └── fonts/           # 字体文件
├── courses/             # 课程相关页面
│   ├── java.html        # Java课程详情
│   ├── python.html      # Python课程详情
│   └── ...
└── contact.html         # 联系页面
```

## 开发建议

1. 将现有样式从HTML分离到单独的CSS文件
2. 添加交互功能的JavaScript文件
3. 创建课程详情等子页面
4. 考虑使用静态站点生成器或前端框架增强项目
