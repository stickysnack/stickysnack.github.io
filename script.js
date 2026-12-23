const bar = document.querySelector('#progress');
const nav = document.querySelector('#navbar');
const topButton = document.querySelector('#back-to-top');
function updateScroll() {
  bar.style.top = `${nav.offsetHeight}px`;
  bar.max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  bar.value = scrollY;
  topButton.hidden = scrollY < 100;
}
new ResizeObserver(updateScroll).observe(document.body);
window.addEventListener('scroll', updateScroll, {passive:true});
window.addEventListener('resize', updateScroll);
topButton.onclick = () => window.scrollTo({top:0,behavior:'smooth'});
const menu = document.querySelector('#navbarNav');
const trigger = document.querySelector('.navbar-toggler');
function setMenu(open) {
  menu.classList.toggle('show',open);
  trigger.classList.toggle('collapsed',!open);
  trigger.setAttribute('aria-expanded',String(open));
  updateScroll();
}
trigger.onclick = () => setMenu(!menu.classList.contains('show'));
menu.addEventListener('click', event => { if(event.target.closest('a')) setMenu(false); });
document.querySelectorAll('[data-preview]').forEach(link => {
  link.onclick = event => {
    event.preventDefault();
    link.closest('li,article').querySelector('video').click();
  };
});
updateScroll();
const hardware = document.querySelector('#hardware');
function highlightLastSection() {
  if (scrollY + innerHeight < document.documentElement.scrollHeight - 2) return;
  document.querySelectorAll('[data-home-section-nav]').forEach(item => {
    const active = item.dataset.homeSectionNav === hardware.id;
    item.classList.toggle('active', active);
    item.firstElementChild.setAttribute('aria-current', active ? 'page' : 'false');
  });
}
window.addEventListener('scroll', highlightLastSection, {passive:true});

// Keep the original English markup so switching languages never reloads the videos.
const languageButton = document.querySelector('#language');
const translations = [];
function translate(selector, chinese, attribute) {
  const element = document.querySelector(selector);
  const english = attribute ? element.getAttribute(attribute) : element.innerHTML;
  translations.push(isChinese => {
    const value = isChinese ? chinese : english;
    if (attribute) element.setAttribute(attribute, value);
    else element.innerHTML = value;
  });
}
translate('title', 'Wuji Zhang · 机器人与嵌入式系统');
translate('[href="#about"].nav-link', '关于我');
translate('[href="#projects"].nav-link', '项目');
translate('[href="#hardware"].nav-link', '硬件');
translate('#about', '关于我');
translate('#projects', '项目');
translate('#hardware', '硬件');
translate('.home-sidebar-line', '吉林大学<br><span>本科生 · EE/CS</span>');
translate('.clearfix p:first-child', '我让机器动起来。我的工作位于<strong>机器人、具身智能和嵌入式硬件</strong>的交汇处，从实验台上的电路，到仿真中的全身控制器。');
translate('.clearfix p:nth-child(2)', '我关注那些让动作变得真实的细节：接触、平衡、时序，以及控制回路中不易被看见的决策。我通过人形机器人运动、学习策略和实体实验来研究它们。');
translate('.clearfix p:nth-child(3)', '我也在构建连接人、传感器和机器人的接口——从自研肌电穿戴，到 Quest 遥操作和灵巧手。目标很简单：让复杂的机器变得可感知、可操控。');
translate('.overview-card:first-child strong', '双臂遥操作');
translate('.overview-card:first-child small', 'Quest 3 · LeRobot · AmazingHand');
translate('.overview-card:first-child img', '双臂机械臂与灵巧手', 'alt');
translate('.overview-card:last-child strong', '肌电穿戴接口');
translate('.overview-card:last-child small', '自研电极 · 手势解算');
translate('.overview-card:last-child img', '肌电手环与自研电极', 'alt');
translate('.feature-banner span', '全身动作跟踪 · 22 自由度 · MuJoCo Warp');
translate('.feature-banner img', 'SuperMimic K1 动作演示', 'alt');
translate('[for="projects-filter-selected"]', '精选');
translate('[for="projects-filter-all"]', '全部');
translate('#quest-teleop h3', 'LeRobot 双臂遥操作');
translate('#quest-teleop p', '我用 Unity 开发了 Quest 3 遥操作应用，让两台 LeRobot 机械臂跟随我的手腕移动。Jetson 上的 ROS 节点根据四根手指的指尖位置，计算 AmazingHand 灵巧手的八个电机角度。');
translate('#quest-teleop a', '源码与配置说明 ↗');
translate('#quest-teleop img', '双臂实验平台、AmazingHand 灵巧手和 RViz 模型', 'alt');
translate('#emg-armband h3', '肌电手环');
translate('#emg-armband p', '我设计了一套可穿戴表面肌电手环，迭代电极与采集硬件，并训练手势解算模型，用于实时控制。');
translate('#emg-armband img', '肌电手环、电极上手效果与电极迭代', 'alt');
translate('#wearables', '除了机器人仿真，我也做可穿戴设备。下面两个项目分别探索如何把感知和计算能力融入随身设备。');
translate('#motion-studies a', '<i class="fa-brands fa-github"></i> 训练与评估 ↗');
translate('#k1-telemetry a', '<i class="fa-brands fa-github"></i> 部署代码 ↗');
translate('#light-toggle', '切换主题', 'title');
translate('.navbar-toggler', '展开或收起导航', 'aria-label');
translate('.navbar-toggler .sr-only', '展开或收起导航');
translate('.home-sidebar', '个人资料', 'aria-label');
translate('.home-sidebar-avatar', 'Wuji Zhang 的头像', 'alt');
translate('.content-filter-controls', '筛选项目', 'aria-label');
translate('#back-to-top', '返回顶部', 'aria-label');
translate('.video-viewer', '视频播放器', 'aria-label');
translate('.video-viewer-close', '关闭视频', 'aria-label');
function project(selector, kind, title, description) {
  translate(`${selector} .kind`, kind);
  translate(`${selector} .project-title > *`, title);
  translate(`${selector} .project-content p`, description);
  if (document.querySelector(`${selector} video`)) {
    translate(`${selector} video`, `放大播放：${title}`, 'aria-label');
    translate(`${selector} video`, '点击放大，可拖动播放进度', 'title');
  }
}
project('#k1-ice-skating', 'Booster K1 · 滑冰', 'K1 冰上滑行', '我通过控制冰刀压刃和重心转移，让 K1 在冰面上滑行。回放并排展示八字蹬冰和三次蹬冰后滑行的区别，可以同时观察身体姿态和冰刀角度。');
project('#k1-bicycle', 'Booster K1 · 骑行', 'K1 骑单车', 'K1 骑着单车高速通过连续 S 弯。控制器在跟踪路线的同时，协调身体姿态、脚踏曲柄和车把转向。');
project('#motion-studies', 'Booster K1 · MuJoCo Warp', 'SuperMimic-K1', '我将 SuperMimic 适配到有 22 个驱动关节的 K1 上，用于全身动作跟踪。在仿真测试中，400k 策略完整跟踪了 2,600 段动作中的 <strong>2,595 段（99.81%）</strong>。视频中的三段舞蹈由同一套策略完成。');
project('#k1-telemetry', 'Booster K1 · ROS 2', 'SuperMimic K1 部署', '部署程序以 50 Hz 运行策略，支持 MuJoCo 回放和 K1 真机只读检查。视频将参考舞蹈与早期真机实验的重建姿态并排展示，重建数据来自关节角和惯性测量单元（IMU）记录。');
project('#k1-skiing', 'K1 · 滑雪', 'K1 双板滑雪', '我在 MuJoCo 中搭建了可调坡道，研究双板滑雪时的平衡控制。实验分别改变雪面接触参数、传感器噪声和执行器延迟，观察它们对稳定性的影响。');
project('#tracking', '动作跟踪', '跟随参考动作', '将参考动作和仿真机器人的动作同步回放，借助地面网格，可以看清迈步时双脚的位置偏差。');
project('#balance', 'A38 · 平衡', '站立平衡', '机器人站立时有多稳？回放同步显示全身动作和骨盆倾角，便于观察机器人为保持平衡做出的细微调整。');
project('#drift', '动作跟踪', '轨迹从哪里开始偏离？', '第二组跟踪实验展示了两条轨迹开始分离的时刻。暂停回放，可以对比落脚位置和躯干倾角。');
function setLanguage(zh) {
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  languageButton.lang = zh ? 'en' : 'zh-CN';
  languageButton.textContent = zh ? 'English' : '中文';
  translations.forEach(apply => apply(zh));
  updateScroll();
}
setLanguage(localStorage.getItem('language') === 'zh-CN');
languageButton.onclick = () => {
  setMenu(false);
  const sections = [...document.querySelectorAll('.home-main > h2, .project-item')];
  const anchor = sections.find(el => el.getBoundingClientRect().bottom > nav.offsetHeight);
  const offset = anchor?.getBoundingClientRect().top;
  const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  setLanguage(document.documentElement.lang === 'en');
  localStorage.setItem('language', document.documentElement.lang);
  if (end || anchor) window.scrollTo({top: end ? document.documentElement.scrollHeight : scrollY + anchor.getBoundingClientRect().top - offset, behavior: 'instant'});
  highlightLastSection();
};
