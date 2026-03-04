# Frog Jump MVP（青蛙跳跳）

一个纯前端网页小游戏 MVP。

## 功能

- 青蛙左右移动（←/→ 或 A/D）
- 自动跳跃（踩到平台触发）
- 平台向下滚动并持续生成
- 计分与历史最高分（localStorage）
- 死亡判定（掉出屏幕）
- 按 `R` 重开

## 本地运行

### 方式 1：直接打开
直接双击 `index.html`。

### 方式 2：本地静态服务（推荐）
```bash
python3 -m http.server 8080
```
然后访问：`http://localhost:8080`

## 项目结构

- `index.html`：页面与画布容器
- `game.js`：核心游戏逻辑
- `README.md`：说明文档

## Build

- Build: T-20260304-GAME-008
