(() => {
  "use strict";

  const projects = {
    coop: {
      index: "01",
      title: "2D 联机射击",
      subtitle: "10 波协作生存 · 单人 / 最多 4 人联机 · Godot 4.7",
      status: "完整原型 · 冒烟测试通过",
      summary:
        "从可复用的战斗组件出发，把单人波次生存补齐为带主菜单、联机房间、同步、断线结算、音频与胜利流程的完整原型。发布版可直接在 Windows 运行。",
      gallery: [
        { src: "assets/images/coop-play.png", alt: "2D 联机射击战斗实机画面" },
      ],
      built: [
        "拆分 Hitbox、Hurtbox、Health、受击闪白、输入同步等战斗组件，让玩家和敌人复用同一套命中协议。",
        "实现 WASD 移动、鼠标瞄准、射击、受击、死亡、波次间复活与全队失败判定。",
        "补齐房主创建房间、客户端按 IP/端口加入、局域地址展示、断线提示与 10 波状态同步。",
        "重构标题菜单与 HUD，接入 12 路音频池，并补齐胜利/失败结算、重新开始和暂停返回菜单。",
        "增加单人冒烟测试并导出 Windows 单文件可执行版本。",
      ],
      verify: [
        "Godot 4.7.2 无界面启动：主场景与脚本无报错。",
        "res://tests/smoke_test.tscn：players=1、round=10、health=4/5、main_smoke_ok=true。",
        "导出的 Windows EXE 使用 --headless --quit-after 5 启动验证，退出码为 0。",
      ],
      tags: ["Godot 4.7", "GDScript", "18 个核心脚本", "1,012 行", "Windows 导出", "ENet / RPC"],
      actions: [
        {
          href: "https://github.com/qw45-qe/qw45-qe.github.io/releases/download/v1.0/2D-Coop-Shooter-Windows.exe",
          label: "下载 Windows 原版",
          download: true,
        },
        { href: "downloads/source/2D联机射击-完整源码.zip", label: "下载完整源码", download: true },
      ],
    },
    rpg: {
      index: "02",
      title: "最后一碗汤",
      subtitle: "动作 RPG 重构版 · 序章、小镇与系统重构 · Godot 4.7",
      status: "重构版 · 自动测试通过",
      summary:
        "围绕“味觉小镇”的世界观，把原本分散的对话、HUD、背包、装备、技能、商店、敌人与地图系统串成可运行流程，并重构开场与小镇入口。",
      gallery: [
        { src: "assets/images/rpg-dialogue.png", alt: "最后一碗汤序章老汤婆婆对话实机画面" },
        { src: "assets/images/rpg-town.png", alt: "最后一碗汤味觉小镇实机画面" },
      ],
      built: [
        "设计并落地玩家、敌人有限状态机，覆盖待机、移动、攻击、巡逻、追击和受击等状态。",
        "实现挥砍、突刺、远程三类武器基类与投射物；接入伤害数字、掉落、技能与 Boss 血条组件。",
        "搭建 EventBus、Inventory、Refs、GameData 等 Autoload，以及 30 格背包、装备槽、技能槽、商店与对话资源。",
        "重构开场：黑场标题、婆婆家对话、玩家锁定与解锁、出口触发、小镇场景过渡和出生点恢复。",
        "把小镇重铺为中央老汤锅、建筑、NPC、商店、森林入口与未开放区域提示组成的完整体验段。",
      ],
      verify: [
        "Godot 4.7.2 启动重构版主场景与旧工程主场景均无脚本错误。",
        "res://tests/rebuild_smoke.tscn：town_houses=14、town_npcs=8、town_portals=6。",
        "开场测试核对 opening_dialogue_visible=true、玩家锁定/解锁和出口启用，rpg_rebuild_smoke_ok=true。",
      ],
      tags: ["Godot 4.7", "动作 RPG", "52 个脚本", "2,543 行", "事件总线", "数据资源"],
      actions: [
        {
          href: "https://github.com/qw45-qe/RPG",
          label: "查看 GitHub 工程",
          external: true,
        },
      ],
    },
    soccer: {
      index: "03",
      title: "像素足球",
      subtitle: "1P / 2P 体育对抗 · 教程工程二次开发 · Godot 4.7",
      status: "持续迭代 · 教程二次开发",
      summary:
        "以公开像素足球教程工程为底架继续开发。贡献边界明确：保留原有角色、球场与基础比赛框架，在此基础上扩展传球、球的垂直运动、多状态射门、控球标识和镜头。",
      gallery: [{ src: "assets/images/soccer.png", alt: "像素足球球场与六名角色实机画面" }],
      built: [
        "新增 player_state_passing，并把传球接入移动、射门、恢复与状态工厂。",
        "为球增加高度、重力、落地速度计算与自由球状态，让传球和射门不再只停留在地面平面。",
        "扩展预射门、射门、凌空、头球、胸停、倒钩、铲抢与恢复等角色动作状态。",
        "加入控球方标识、球员影子、跟随镜头与 1P/2P 输入映射。",
        "用 Git 分三次提交持续记录传球与落地速度计算、影子与控制方标识等迭代。",
      ],
      verify: [
        "Godot 4.7.2 启动主场景无脚本错误。",
        "Git 历史可追溯：初版基础工程 → 传球/重力 → 落地速度与控制方标识。",
        "本页预览为 640×360 原场景真实视口截图；源码包保留原工程目录结构。",
      ],
      tags: ["Godot 4.7", "GDScript", "26 个脚本", "607 行", "1P / 2P", "教程二次开发"],
      actions: [
        { href: "downloads/source/像素足球-源码.zip", label: "下载源码包", download: true },
      ],
    },
    brotato: {
      index: "04",
      title: "土豆兄弟 Like",
      subtitle: "俯视角生存射击 · 波次、武器与构筑循环 · Godot 4.7",
      status: "系统原型 · 实机可运行",
      summary:
        "围绕“短波生存 + 局内构筑”搭建系统原型。重点不是复刻美术，而是跑通波次刷新、自动索敌、武器行为、资源掉落到升级与商店之间的循环。",
      gallery: [{ src: "assets/images/brotato.png", alt: "土豆兄弟 Like 实际游玩画面" }],
      built: [
        "实现 11 类近战/远程武器配置与执行逻辑，包括剑、斧、拳、流星锤、手枪、霰弹枪、左轮、激光枪等。",
        "区分近战武器行为与远程武器行为，接入目标选择、朝向、散布、暴击、击退、吸血和品阶描边。",
        "实现 WaveData / WaveUnitData 数据驱动波次、刷新区域、Boss 波、敌人数统计与计时。",
        "完成金币吸附、掉落、升级卡、商店、重选、漂浮文字与受击/生成特效。",
        "补齐主菜单、暂停、继续、最高波次与通关次数展示，以及全局音效管理。",
      ],
      verify: [
        "Godot 4.7.2 实际进入战斗场景并完成角色/武器选择、移动、敌人刷新与自动攻击。",
        "项目主图是运行中的真实游玩截帧，包含玩家、敌人、血条与波次 HUD；源文件统计为 45 个 GDScript。",
        "当前定位为系统原型，不将其描述为已完整发布的商业游戏。",
      ],
      tags: ["Godot 4.7", "GDScript", "45 个脚本", "2,064 行", "数据驱动", "系统原型"],
      actions: [
        { href: "downloads/source/土豆兄弟Like-源码.zip", label: "下载源码包", download: true },
      ],
    },
    flappy: {
      index: "05",
      title: "Flappy Bird · Cocos",
      subtitle: "2D 街机 · TypeScript · Cocos Creator 3.8.8",
      status: "Cocos 工程 · 实机运行",
      summary:
        "用 Cocos Creator 3.8.8 与 TypeScript 从组件层完成一款完整街机小游戏：状态机驱动 Ready / Gaming / GameOver，输入、物理、碰撞、计分、UI 与音频解耦。",
      gallery: [
        {
          src: "assets/images/flappy.png",
          alt: "Flappy Bird 在 Cocos Creator 中运行时的实际游玩画面",
        },
      ],
      built: [
        "Bird：监听触摸输入、控制刚体速度与俯仰角，通过碰撞标签区分地面、管道和计分区域。",
        "Pipe / Pipe_Spawner：按随机高度生成预制体，统一暂停、恢复、移动和越界销毁。",
        "GameManager：用 Ready、Gaming、GameOver 三态集中控制角色、背景、管道、UI 与音频。",
        "GameDate：维护当前分数与 localStorage 最高分；GameOverUI 根据分数切换奖牌和 NEW 标记。",
        "BG_move 使用双背景循环实现视差；AudioMgr 以常驻单例统一播放音乐与一次性音效。",
      ],
      verify: [
        "使用 Cocos Creator 3.8.8 执行 web-desktop 发布构建并实际启动游玩；主图是 Bird 与管道运行中的真实截帧。",
        "逐文件核对 10 个 TypeScript 脚本的引用与调用链，共约 463 行。",
        "原 Cocos 工程位于 NewProject；源码包包含 assets、package.json、tsconfig.json。",
      ],
      tags: ["Cocos Creator 3.8", "TypeScript", "10 个脚本", "463 行", "组件化", "localStorage"],
      actions: [
        {
          href: "downloads/source/FlappyBird-Cocos-源码.zip",
          label: "下载 Cocos 源码包",
          download: true,
        },
      ],
    },
  };

  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  const modal = document.getElementById("projectModal");
  const modalDialog = modal.querySelector(".modal-dialog");
  const modalClose = document.getElementById("modalClose");
  const modalImage = document.getElementById("modalImage");
  const modalGallery = document.getElementById("modalGallery");
  const toast = document.getElementById("toast");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  let toastTimer = null;
  let lastFocusedElement = null;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  function setNavOpen(open) {
    siteNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "关闭导航" : "打开导航");
  }

  navToggle.addEventListener("click", () => {
    setNavOpen(!siteNav.classList.contains("is-open"));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setNavOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 920) setNavOpen(false);
  });
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  function createActionButton(action) {
    const link = el("a", "btn btn-dark");
    link.href = action.href;
    if (action.download) link.download = "";
    if (action.external) {
      link.target = "_blank";
      link.rel = "noreferrer";
    }
    const icon = action.external
      ? '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
      : '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>';
    link.innerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><span>${action.label}</span>`;
    return link;
  }

  function setGalleryImage(image) {
    modalImage.src = image.src;
    modalImage.alt = image.alt;
  }

  function openProject(projectId) {
    const project = projects[projectId];
    if (!project) return;
    lastFocusedElement = document.activeElement;

    document.getElementById("modalIndex").textContent = project.index;
    document.getElementById("modalStatus").textContent = project.status;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalSubtitle").textContent = project.subtitle;
    document.getElementById("modalSummary").textContent = project.summary;
    document.getElementById("modalBuilt").replaceChildren(...project.built.map((item) => el("li", "", item)));
    document
      .getElementById("modalVerify")
      .replaceChildren(...project.verify.map((item) => el("li", "", item)));
    document
      .getElementById("modalTags")
      .replaceChildren(...project.tags.map((tag) => el("span", "", tag)));
    document
      .getElementById("modalActions")
      .replaceChildren(...project.actions.map(createActionButton));

    modalGallery.replaceChildren();
    project.gallery.forEach((image, index) => {
      const thumb = el("button", `modal-thumb${index === 0 ? " is-active" : ""}`);
      thumb.type = "button";
      thumb.setAttribute("aria-label", `查看第 ${index + 1} 张项目图片`);
      const img = document.createElement("img");
      img.src = image.src;
      img.alt = "";
      thumb.append(img);
      thumb.addEventListener("click", () => {
        setGalleryImage(image);
        modalGallery
          .querySelectorAll(".modal-thumb")
          .forEach((item) => item.classList.toggle("is-active", item === thumb));
      });
      modalGallery.append(thumb);
    });
    modalGallery.hidden = project.gallery.length < 2;
    setGalleryImage(project.gallery[0]);

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalDialog.scrollTop = 0;
    window.setTimeout(() => modalClose.focus(), 20);
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus({ preventScroll: true });
    }
  }

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.project));
  });
  modalClose.addEventListener("click", closeModal);
  modal.querySelector("[data-close-modal]").addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      setNavOpen(false);
    }
    if (event.key === "Tab" && !modal.hidden) {
      const focusable = Array.from(
        modal.querySelectorAll(
          'button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      projectCards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Local file previews can reject the Clipboard API; use the fallback below.
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    area.remove();
    return copied;
  }

  document.getElementById("copyEmail").addEventListener("click", async (event) => {
    const button = event.currentTarget;
    const copied = await copyText(button.dataset.email);
    showToast(copied ? "邮箱已复制：1850275832@qq.com" : "复制失败，请手动选择页面上的邮箱地址");
  });
})();
