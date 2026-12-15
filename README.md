# QW45-QE 游戏开发实习作品集

## 展示原则

这份作品集只展示本机原工程中的真实游戏内容，不包含为作品集另行编写的浏览器小游戏、Canvas 演示或机制复刻。

5 张项目主图全部来自原工程的实际游玩画面：

- 4 个 Godot 项目通过真实运行场景并截取游玩画面。
- Flappy Bird 使用 Cocos Creator 3.8.8 完成 `web-desktop` 构建，启动运行后截取 Bird 与管道的游玩画面。

## 打开方式

- 直接双击 `OPEN_PORTFOLIO.bat`，或双击 `index.html` 在浏览器打开。
- `preview.png` 是当前版本桌面首屏预览图。
- 页面不依赖服务器和外部字体；图片与下载包均使用相对路径。
- 手机或平板访问时，可把整个 `outputs` 目录放到任意静态站点服务。

## 页面内容

- 首屏：求职方向、5 个真实项目、2 个自动冒烟测试、1 个 Windows 可执行版和 10 波联机原型。
- `Selected Works`：5 个项目卡片，可按玩法筛选并打开项目详情，主图全部是实际游玩画面。
- 项目详情：实际游玩截图、当前状态、个人贡献、验证方式、下载或仓库入口。
- `Build Notes`：以《2D 联机射击》为例的战斗组件流程、联机边界与验证说明。
- `Capabilities`：只列出在现有项目中实际落地过的能力。
- `Contact`：邮箱、复制邮箱与 GitHub 入口。

## 项目与贡献边界

| 项目 | 位置与状态 | 说明 |
| --- | --- | --- |
| 2D 联机射击 | 完整原型，冒烟测试通过，附 Windows EXE 与源码包 | 18 个核心脚本、约 1,012 行；含单人、房间、同步、断线结算、UI 与音效。 |
| 最后一碗汤 | 重构版，自动测试通过 | 52 个重构版脚本、约 2,543 行；GitHub 仓库为 `qw45-qe/RPG`。 |
| 像素足球 | 教程工程二次开发，附源码包 | 保留公开教程底架；个人新增/迭代传球、球重力、落地速度、多状态射门、标识与镜头。 |
| 土豆兄弟 Like | 系统原型，实机可运行，附源码包 | 45 个脚本、约 2,064 行；重点为武器、波次、升级、商店与反馈系统。 |
| Flappy Bird · Cocos | Cocos Creator 3.8.8 工程，实机构建运行，附源码包 | 10 个 TypeScript 脚本、约 463 行；主图为运行中的 Bird 与管道画面。 |

## 下载包

- `https://github.com/qw45-qe/qw45-qe.github.io/releases/download/v1.0/2D-Coop-Shooter-Windows.exe`：原项目 Windows 导出包（GitHub Release）。
- `downloads/source/2D联机射击-完整源码.zip`
- `downloads/source/像素足球-源码.zip`
- `downloads/source/土豆兄弟Like-源码.zip`
- `downloads/source/FlappyBird-Cocos-源码.zip`

源码包已排除 `.godot`、`.git` 等缓存目录。

## 已完成的校验

- 桌面与移动端浏览器截图检查。
- 项目筛选、项目详情弹窗、图片切换、移动端导航和本地文件直接打开。
- JavaScript 通过 `node --check`；所有页面图片与下载链接存在。
- 《2D 联机射击》与《最后一碗汤》重构版均通过各自 Godot 自动冒烟测试。
- 《土豆兄弟 Like》实际进入战斗场景并截取玩家、敌人与 HUD 画面。
- 《Flappy Bird》通过 Cocos Creator 发布构建并在浏览器中真实启动游玩。
