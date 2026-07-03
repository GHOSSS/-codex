import { useEffect, useRef, useState } from 'react';
import BorderGlow from './components/BorderGlow.jsx';
import TiltedCard from './components/TiltedCard.jsx';

const asset = (file) => encodeURI(file);
const hideMissingAsset = (event) => {
  event.currentTarget.hidden = true;
};

const contact = {
  city: '深圳',
  phone: '13424195569',
  qq: '871199346',
  email: '871199346@qq.com',
};

const heroStoneAssets = {
  base: '/hero-cube/stone-base.png',
  grass: '/hero-cube/stone-grass.png',
};

const projects = [
  { type: 'PORTFOLIO SYSTEM', title: '作品集项目总结 2026', text: '整合品牌、独立站、包装与动态视觉的主作品集版本，呈现完整项目能力。', file: '作品集项目总结2026.pdf', category: '视觉系统', large: true },
  { type: 'INDEPENDENT SITE', title: '独立站首页与详情页', text: '从首屏吸引、信息层级到商品转化，建立更高端、清晰的电商视觉体验。', file: 'Taisoto独立站-首页.pdf', altFile: 'Taisoto独立站-详情产品页.pdf', category: '独立站' },
  { type: 'BRAND IDENTITY', title: 'Logo 与品牌升级', text: 'Logo 系统、品牌识别、视觉资产延展，建立可持续复用的品牌语言。', file: 'XPLORE-LOGO设计.pdf', altFile: 'PETCOOLGO logo升级.pdf', category: '品牌' },
  { type: 'PACKAGING DESIGN', title: '宠物食品包装系统', text: '不同规格与配方下的包装系列化表达，兼顾货架识别、卖点层级与落地执行。', file: 'petcoolgo-32犬粮4磅.pdf', altFile: 'petcoolgo-36犬粮24磅.pdf', category: '包装' },
  { type: 'MOTION / AI VISUAL', title: '三维产品渲染视频', text: '产品材质、镜头语言、动态节奏与品牌调性的整合，用于独立站与传播场景。', file: '三维视频/snker.mp4', category: '动态', video: true, large: true },
  { type: 'PRODUCT MOTION', title: '产品动态视觉短片', text: '围绕产品结构、质感与光影节奏进行动态呈现，适合用于独立站首屏、详情页与品牌传播素材。', file: '三维视频/5e5c17f4fdb49c536e1a047d7d31a2c0_raw.mp4', category: '动态', video: true },
  { type: 'COMMERCIAL MOTION', title: '产品卖点动画展示', text: '用镜头运动、材质特写和节奏化转场强化产品卖点，让静态产品资产具备更强传播张力。', file: '三维视频/e74c6558d8cff170b943416ca2332031_raw.mp4', category: '动态', video: true },
];

const experiences = [
  ['2014.09 - 2016.02', '华强北元器件商城', '平面设计师助理', '日常物料设计、网页内容更新迭代、更新公司形象 VI。'],
  ['2016.04 - 2016.09', '非比广告', '平面设计师', '日常活动物料、协助设计总监进行比稿文件创作、项目前期物料设计。'],
  ['2016.09 - 2017.08', '峰匠设计', '资深平面设计师', '日常物料设计、项目方 VI 设计、活动设计、更新项目方日常必要物料。'],
  ['2017.09 - 2019.04', 'INNOBANK 创意银行', '美术指导', '公众号运营、异业合作活动落地执行、VI 更新、品牌加盟商谈、展会活动设计及执行。'],
  ['2019.06 - 2020.06', '睥魅国际', '设计总监', '商业 BP 设计、对外宣传物料、小程序设计迭代、活动策划。'],
  ['2020.07 - 2022.06', '深圳市博搏科技', '美术指导', '公司网站设计、产品渲染及产品拍摄、包装设计及 VI 更新、日常线上宣传物料。'],
  ['2022.09 - 2024.01', 'TAROUNES 塔鲁恩斯', '美术指导', '活动策划、产品拍摄及包装设计、日常文章内容设计、异业合作商谈。'],
  ['2024.05 - 2026.06', '笑傲（深圳）品牌咨询', '项目视觉总负责人', '网页建站、TVC 拍摄对接、VI 及包装设计、动画设计。'],
];

const advantages = [
  ['01', '先听懂，再设计', '好的视觉不是抢话，而是把真正重要的内容说清楚。'],
  ['02', '会整理，也会取舍', '信息越多，越需要判断。哪些要被看见，哪些应该安静下来。'],
  ['03', '让美感落到真实地方', '网页、包装、物料、视频都有自己的规则。我会让设计在这些规则里成立。'],
  ['04', '工具更新，判断不变', 'AI、三维和动态是新的语言，但核心仍然是理解、选择和表达。'],
];

const skills = [
  ['Adobe Photoshop', 96],
  ['CorelDRAW', 92],
  ['摄影', 86],
  ['Adobe Lightroom', 92],
  ['Midjourney', 90],
  ['Stable Diffusion', 86],
  ['CINEMA 4D', 78],
  ['Adobe Premiere Pro', 82],
  ['Adobe Illustrator', 78],
];

function openAsset(file) {
  window.open(asset(file), '_blank', 'noopener,noreferrer');
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function App() {
  const [activeMotion, setActiveMotion] = useState(null);
  useScrollMotion();
  useHorizontalWheelSections();
  useDragScroll();
  useHeroPointer();

  return (
    <div className="site-shell">
      <Header />
      <main>
        <Hero />
        <Profile onOpenVideo={setActiveMotion} />
        <BrandProjects onOpenMotion={setActiveMotion} />
        <Advantages />
        <Contact />
      </main>
      {activeMotion && <VideoModal src={activeMotion} onClose={() => setActiveMotion(null)} />}
    </div>
  );
}

function useScrollMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const selectors = [
      '.portrait-card',
      '.profile-content',
      '.timeline-wrap',
      '.timeline-item',
      '.section-head',
      '.works-strip',
      '.motion-works',
      '.brand-case-card',
      '.case-media',
      '.project-card',
      '.adv-card',
      '.skill-panel',
      '.skill-item',
      '.contact-inner',
      '.protection-note',
      '.footer-line'
    ].join(',');
    const items = [...document.querySelectorAll(selectors)];

    if (reduceMotion) {
      items.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const markInitialState = (item) => {
      const rect = item.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > window.innerHeight * 0.08;
      item.classList.toggle('is-visible', inView);
      item.classList.toggle('is-above', rect.bottom < window.innerHeight * 0.1);
    };

    items.forEach((item, index) => {
      item.classList.add('motion-item');
      item.style.setProperty('--motion-delay', `${Math.min((index % 6) * 55, 220)}ms`);
      markInitialState(item);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const rect = entry.boundingClientRect;
          const rootHeight = entry.rootBounds?.height ?? window.innerHeight;
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
          entry.target.classList.toggle('is-above', rect.bottom < rootHeight * 0.16);
        });
      },
      {
        root: null,
        rootMargin: '-6% 0px -10% 0px',
        threshold: [0, 0.12, 0.28]
      }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function useHorizontalWheelSections() {
  useEffect(() => {
    const sections = [
      ['.timeline-wrap', '.timeline-list'],
      ['.works-strip', '.project-row'],
    ]
      .map(([wrapSelector, scrollerSelector]) => ({
        wrap: document.querySelector(wrapSelector),
        scroller: document.querySelector(scrollerSelector),
      }))
      .filter(({ wrap, scroller }) => wrap && scroller);

    if (!sections.length) return undefined;

    let pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const isReadyForWheel = (rect) => {
      const navOffset = 92;
      const visibleTop = Math.max(rect.top, navOffset);
      const visibleBottom = Math.min(rect.bottom, window.innerHeight);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const enoughContentVisible = visibleHeight >= Math.min(rect.height * 0.72, window.innerHeight * 0.58);
      return rect.top <= navOffset && enoughContentVisible;
    };

    const getSectionUnderPointer = () => {
      return sections.find(({ wrap, scroller }) => {
        const rect = wrap.getBoundingClientRect();
        const maxScroll = scroller.scrollWidth - scroller.clientWidth;
        return maxScroll > 2
          && pointer.x >= rect.left
          && pointer.x <= rect.right
          && pointer.y >= rect.top
          && pointer.y <= rect.bottom;
      });
    };

    const onWheel = (event) => {
      if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      pointer = { x: event.clientX, y: event.clientY };
      const active = getSectionUnderPointer();
      if (!active) return;

      const { wrap, scroller } = active;
      const rect = wrap.getBoundingClientRect();
      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      const goingForward = event.deltaY > 0;
      const atStart = scroller.scrollLeft <= 2;
      const atEnd = scroller.scrollLeft >= maxScroll - 2;
      const canMoveForward = !atEnd;
      const canMoveBack = !atStart;

      if (!isReadyForWheel(rect)) {
        const navOffset = 92;
        const shouldDockForward = goingForward
          && canMoveForward
          && rect.top > navOffset
          && rect.top < window.innerHeight * 0.48;
        const shouldDockBack = !goingForward
          && canMoveBack
          && rect.top < navOffset
          && rect.bottom > window.innerHeight * 0.38;

        if (shouldDockForward || shouldDockBack) {
          event.preventDefault();
          window.scrollBy({ top: rect.top - navOffset, left: 0, behavior: 'auto' });
        }
        return;
      }

      if ((goingForward && !canMoveForward) || (!goingForward && !canMoveBack)) {
        scroller.classList.remove('is-wheel-scrolling');
        return;
      }

      const nextLeft = Math.min(Math.max(scroller.scrollLeft + event.deltaY * 1.05, 0), maxScroll);
      if (Math.abs(nextLeft - scroller.scrollLeft) < 0.5) return;

      event.preventDefault();
      scroller.classList.add('is-wheel-scrolling');
      scroller.scrollLeft = nextLeft;
      window.clearTimeout(scroller._wheelScrollTimer);
      scroller._wheelScrollTimer = window.setTimeout(() => scroller.classList.remove('is-wheel-scrolling'), 260);
    };

    const onPointerMove = (event) => {
      pointer = { x: event.clientX, y: event.clientY };
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false, capture: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('wheel', onWheel, { capture: true });
    };
  }, []);
}

function useDragScroll() {
  useEffect(() => {
    const scrollers = [...document.querySelectorAll('.drag-scroll')];
    if (!scrollers.length) return undefined;

    const cleanups = scrollers.map((scroller) => {
      let isDown = false;
      let startX = 0;
      let startScrollLeft = 0;

      const onPointerDown = (event) => {
        if (event.target.closest('button, a')) return;
        isDown = true;
        startX = event.clientX;
        startScrollLeft = scroller.scrollLeft;
        scroller.classList.add('is-dragging');
        scroller.setPointerCapture?.(event.pointerId);
      };

      const onPointerMove = (event) => {
        if (!isDown) return;
        event.preventDefault();
        scroller.scrollLeft = startScrollLeft - (event.clientX - startX);
      };

      const stopDrag = (event) => {
        if (!isDown) return;
        isDown = false;
        scroller.classList.remove('is-dragging');
        scroller.releasePointerCapture?.(event.pointerId);
      };

      scroller.addEventListener('pointerdown', onPointerDown);
      scroller.addEventListener('pointermove', onPointerMove);
      scroller.addEventListener('pointerup', stopDrag);
      scroller.addEventListener('pointerleave', stopDrag);

      return () => {
        scroller.removeEventListener('pointerdown', onPointerDown);
        scroller.removeEventListener('pointermove', onPointerMove);
        scroller.removeEventListener('pointerup', stopDrag);
        scroller.removeEventListener('pointerleave', stopDrag);
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);
}

function useHeroPointer() {
  useEffect(() => {
    const hero = document.querySelector('.hero');
    if (!hero) return undefined;

    const onPointerMove = (event) => {
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty('--mx', `${x.toFixed(2)}%`);
      hero.style.setProperty('--my', `${y.toFixed(2)}%`);
    };

    hero.addEventListener('pointermove', onPointerMove);
    return () => hero.removeEventListener('pointermove', onPointerMove);
  }, []);
}

function useLazyInView(rootMargin = '240px') {
  const ref = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || isReady) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsReady(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isReady, rootMargin]);

  return [ref, isReady];
}

function Header() {
  return (
    <header className="topbar">
      <div className="frame nav-frame">
        <a className="brand" href="#hero" aria-label="HUANG ZHIHONG">
          <span>Visual / Brand / AI Designer</span>
          <strong>HUANG ZHIHONG <span className="brand-smile" aria-hidden="true">☺</span></strong>
        </a>
        <nav>
          <a href="#profile">Profile</a>
          <a href="#works">Works</a>
          <a href="#advantage">Advantage</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function DeferredVideo({ className, src }) {
  const [ref, isReady] = useLazyInView('320px');

  if (!isReady) {
    return <span ref={ref} className={`${className} video-skeleton`} aria-hidden="true" />;
  }

  return <video ref={ref} className={className} src={asset(src)} autoPlay muted loop playsInline preload="none" />;
}

function getStageStyle(progress, start, end, y = 34, scale = 0.985) {
  const value = Math.min(Math.max((progress - start) / (end - start), 0), 1);
  const eased = 1 - Math.pow(1 - value, 3);
  return {
    opacity: eased,
    transform: `translate3d(0, ${(1 - eased) * y}px, 0) scale(${scale + (1 - scale) * eased})`,
    filter: `blur(${(1 - eased) * 12}px)`,
    pointerEvents: eased > 0.85 ? 'auto' : 'none',
  };
}

function HeroStoneReveal({ pointer, active }) {
  return (
    <div
      className={`hero-stone ${active ? 'is-revealing' : ''}`}
      aria-hidden="true"
      style={{
        '--stone-x': `${(pointer.x * 100).toFixed(2)}%`,
        '--stone-y': `${(pointer.y * 100).toFixed(2)}%`,
      }}
    >
      <img className="hero-stone-base" src={asset(heroStoneAssets.base)} alt="" draggable="false" onError={hideMissingAsset} />
      <img className="hero-stone-grass" src={asset(heroStoneAssets.grass)} alt="" draggable="false" onError={hideMissingAsset} />
    </div>
  );
}

function Hero() {
  const heroRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });
  const [isStoneRevealActive, setIsStoneRevealActive] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const distance = hero.offsetHeight - window.innerHeight;
      const next = distance > 0 ? Math.min(Math.max(-rect.top / distance, 0), 1) : 0;
      setProgress(next);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1),
      y: Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1),
    });
    setIsStoneRevealActive(true);
  };

  return (
    <section className="hero hero-scroll" id="hero" ref={heroRef}>
      <div
        className="hero-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setIsStoneRevealActive(false)}
        style={{ '--hero-progress': progress, '--hero-x': pointer.x, '--hero-y': pointer.y }}
      >
        <HeroStoneReveal pointer={pointer} active={isStoneRevealActive} />
        <div className="hero-shade" />
        <div className="hero-back-word" style={getStageStyle(progress, 0.05, 0.32, 10, 1)}>
          VISUAL
        </div>
        <div className="frame hero-grid">
          <div className="hero-copy">
            <p className="kicker hero-step" style={getStageStyle(progress, 0.12, 0.24)}>Portfolio 2026</p>
            <h1 className="hero-name">
              <span style={getStageStyle(progress, 0.22, 0.42, 48, 0.96)}>HUANG</span>
              <span style={getStageStyle(progress, 0.34, 0.54, 48, 0.96)}>ZHIHONG</span>
            </h1>
            <p className="cn-name hero-step" style={getStageStyle(progress, 0.50, 0.66)}>黄志鸿 · 视觉设计师 / AI设计师 / 品牌设计师</p>
            <p className="hero-lead hero-step" style={getStageStyle(progress, 0.60, 0.78)}>我做设计，是为了让复杂的事被看见、被理解，也被记住。</p>
            <div className="hero-actions hero-step" style={getStageStyle(progress, 0.72, 0.88, 26)}>
              <button onClick={() => scrollToId('works')}>查看作品集</button>
              <a href="#profile">关于我</a>
              <a href="#contact">联系我</a>
            </div>
            <div className="hero-inline-contact hero-step" aria-label="联系方式" style={getStageStyle(progress, 0.80, 0.96, 20)}>
              <a href={'mailto:' + contact.email}>Mail: {contact.email}</a>
              <a href={'tel:' + contact.phone}>Tel: {contact.phone}</a>
              <span>QQ: {contact.qq}</span>
            </div>
          </div>
        </div>
        <div className="hero-scroll-hint" style={getStageStyle(progress, 0.02, 0.16, 8, 1)}>Scroll to explore my work</div>
      </div>
    </section>
  );
}

function Profile({ onOpenVideo }) {
  const profileVideo = '三维视频/e27480ba6774dbb11b1f28b8911d9e53_raw.mp4';

  return (
    <section className="profile screen-block" id="profile">
      <div className="frame profile-grid">
        <button
          className="portrait-card reveal-up"
          type="button"
          aria-label="展开播放个人视觉视频"
          onClick={() => onOpenVideo(profileVideo)}
        >
          <LazyInlineVideo src={profileVideo} />
        </button>
        <div className="profile-content reveal-up delay-1">
          <p className="kicker cyan">Profile</p>
          <h2>清楚，本身就是一种温度。</h2>
          <p className="body-text">我是黄志鸿，视觉设计师 / AI设计师 / 品牌设计师。十余年的设计工作里，我一直在做一件事：把品牌想说的话，变成别人愿意停下来看的画面。我做过品牌识别、包装设计、独立站页面、电商视觉、宣传物料、三维产品渲染和动态内容。工具越来越多，但我的工作方式一直很简单：先理解，再表达；先把事情讲清楚，再让它好看。我喜欢有来有回的项目。设计不是一个人把答案扔出去，而是和团队一起，把模糊的想法慢慢变清楚。</p>
        </div>
      </div>
      <div className="frame timeline-wrap reveal-up delay-2">
        <div className="timeline-title"><span>Work Experience</span><h3>每一段经历，都让我更理解设计如何落到真实场景里。</h3></div>
        <div className="timeline-list drag-scroll">
          {experiences.map(([date, company, role, text], index) => <TimelineItem key={company} num={String(index + 1).padStart(2, '0')} date={date} title={company} role={role} text={text} />)}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ num, date, title, role, text }) {
  return (
    <BorderGlow className="timeline-item timeline-card glow-tab" borderRadius={30} glowRadius={28}>
      <div className="timeline-card-meta">
        <span className="time-icon" aria-hidden="true" />
        <span>{date}</span>
      </div>
      <div className="timeline-main">
        <h4>{title}</h4>
        <strong>{role}</strong>
      </div>
      <p>{text}</p>
      <b className="timeline-num">{num}</b>
    </BorderGlow>
  );
}

function BrandProjects({ onOpenMotion }) {
  const [expandedCase, setExpandedCase] = useState(null);
  const [activeCase, setActiveCase] = useState(null);
  const brandCases = [
    {
      eyebrow: 'Brand System / Pet Food / Motion',
      title: 'PETCOOLGO 品牌视觉系统',
      desc: '从标识到包装，再到动态物料，我想让它在不同地方都像同一个品牌。统一不是重复，而是让每一次出现都有熟悉感。',
      tags: ['Logo 升级', '包装系列', '品牌物料', '三维循环动画'],
      media: [
        { type: 'pdf', src: 'PETCOOLGO logo升级.pdf', thumb: 'case-thumbs/petcoolgo-logo-upgrade.webp', label: 'Logo Upgrade' },
        { type: 'pdf', src: 'petcoolgo-32犬粮4磅.pdf', thumb: 'case-thumbs/petcoolgo-package-32.webp', label: 'Package 32' },
        { type: 'pdf', src: 'petcoolgo-36犬粮24磅.pdf', thumb: 'case-thumbs/petcoolgo-package-36.webp', label: 'Package 36' },
        { type: 'video', src: '三维视频/petcoolgo网页动态/0905676c50ee41e1bd2acf24d4cd163a.webm', thumb: 'case-thumbs/petcoolgo-loop-motion.webp', label: 'Loop Motion' },
        { type: 'video', src: '三维视频/petcoolgo网页动态/204174f1aa424a6b86ba0025e6f5d784.webm', thumb: 'case-thumbs/petcoolgo-web-motion.webp', label: 'Web Motion' },
      ],
    },
    {
      eyebrow: 'Brand Identity / Independent Site',
      title: 'Taisoto 品牌与独立站系统',
      desc: '这个项目把品牌气质、产品信息和浏览路径放进同一个页面节奏里。页面不只是摆放内容，也是在带着人往下读。',
      tags: ['VI 系统', '包装封套', '首页设计', '详情页'],
      media: [
        { type: 'pdf', src: 'Taisoto-VI系统.pdf', thumb: 'case-thumbs/taisoto-vi-system.webp', label: 'VI System' },
        { type: 'pdf', src: 'Taisoto独立站-首页.pdf', thumb: 'case-thumbs/taisoto-homepage.webp', label: 'Homepage' },
        { type: 'pdf', src: 'Taisoto独立站-详情产品页.pdf', thumb: 'case-thumbs/taisoto-product-page.webp', label: 'Product Page' },
        { type: 'pdf', src: 'Taisoto包装封套设计.pdf', thumb: 'case-thumbs/taisoto-package-sleeve.webp', label: 'Package Sleeve' },
      ],
    },
    {
      eyebrow: 'Web Design / Commercial Page',
      title: 'A2C 独立站页面设计',
      desc: '页面有时候不是做得更满，而是让重要的东西先被看见。这个项目重点处理信息层级、视觉节奏和阅读顺序。',
      tags: ['首页', 'About Us', '合作页面', '页面结构'],
      media: [
        { type: 'pdf', src: 'A2C独立站-首页.pdf', thumb: 'case-thumbs/a2c-homepage.webp', label: 'Homepage' },
        { type: 'pdf', src: 'A2C独立站-About us-9.pdf', thumb: 'case-thumbs/a2c-about-us.webp', label: 'About Us' },
        { type: 'pdf', src: 'A2C独立站-合作页面.pdf', thumb: 'case-thumbs/a2c-cooperation.webp', label: 'Cooperation' },
      ],
    },
    {
      eyebrow: 'Logo / Brand Identity',
      title: 'XPLORE 品牌识别设计',
      desc: '一个标志要好看，也要经得起反复使用。这个项目关注的是图形记忆点、识别度，以及它在不同场景里的稳定性。',
      tags: ['Logo', '品牌符号', '识别系统'],
      media: [
        { type: 'pdf', src: 'XPLORE-LOGO设计.pdf', thumb: 'case-thumbs/xplore-logo-design.webp', label: 'Logo Design' },
      ],
    },
  ];

  const motionCases = [
    { type: 'video', src: '三维视频/snker.mp4', label: 'Product Render' },
    { type: 'video', src: '三维视频/5e5c17f4fdb49c536e1a047d7d31a2c0_raw.mp4', label: 'Product Motion' },
    { type: 'video', src: '三维视频/e74c6558d8cff170b943416ca2332031_raw.mp4', label: 'Commercial Motion' },
  ];

  return (
    <section className="works screen-block" id="works">
      <div className="frame section-head reveal-up">
        <div>
          <p className="kicker">Selected Works</p>
          <h2>项目作品</h2>
        </div>
        <p>这里不是全部作品，而是一些留下来的工作痕迹：品牌如何建立识别，页面如何组织信息，包装如何真正落地，动态如何让产品更有感受。</p>
      </div>
      <div className="frame works-strip reveal-up">
        <div className="work-category-head">
          <p>Brand Case / Read Only Preview</p>
          <h3>按项目类型整合展示</h3>
        </div>
        <div className="project-row brand-case-row drag-scroll" aria-label="品牌项目横向滑动列表">
          {brandCases.map((item, index) => (
            <BrandCaseCard
              key={item.title}
              item={item}
              expanded={expandedCase === index}
              onToggle={() => setExpandedCase(expandedCase === index ? null : index)}
              onPreview={() => setActiveCase(item)}
            />
          ))}
        </div>
      </div>
      <div className="frame motion-works reveal-up">
        <div className="work-category-head">
          <p>3D Motion / Selected Loops</p>
          <h3>三维产品动态补充</h3>
        </div>
        <div className="motion-preview-grid">
          {motionCases.map((item) => (
            <button className="motion-open-card" key={item.src} onClick={() => onOpenMotion(item.src)} aria-label={`展开播放 ${item.label}`}>
              <CaseMedia item={item} className="motion-preview-card" />
              <span className="motion-play-label">展开播放</span>
            </button>
          ))}
        </div>
      </div>
      <p className="frame protection-note reveal-up">页面仅展示部分压缩预览内容，用于呈现项目思路、视觉方向与技能能力，原始文件不提供下载。</p>
      {activeCase && <CaseDetailModal item={activeCase} onClose={() => setActiveCase(null)} />}
    </section>
  );
}

function BrandCaseCard({ item, expanded, onToggle, onPreview }) {
  const previewMedia = item.media.slice(0, 2);
  const expandedMedia = item.media.slice(2);
  const hasPreview = item.media.some((media) => media.type === 'pdf' || media.type === 'video');

  return (
    <TiltedCard className="project-tilt brand-case-tilt">
      <BorderGlow className={expanded ? 'brand-case-card is-expanded reveal-up glow-tab' : 'brand-case-card reveal-up glow-tab'} borderRadius={30} glowRadius={44}>
        <div className="brand-case-media">
          <CaseMedia item={previewMedia[0]} className="case-hero-media" />
          <div className="case-media-strip">
            {previewMedia.slice(1).map((media) => (
              <CaseMedia key={media.src} item={media} />
            ))}
          </div>
          {expanded && (
            <div className="case-expanded-media">
              {expandedMedia.map((media) => (
                <CaseMedia key={media.src} item={media} />
              ))}
            </div>
          )}
        </div>
        <div className="brand-case-info">
          <small>{item.eyebrow}</small>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          <div className="case-tags">
            {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          {hasPreview && (
            <button className="case-toggle" onClick={onPreview}>
              查看案例
            </button>
          )}
        </div>
      </BorderGlow>
    </TiltedCard>
  );
}

function CaseDetailModal({ item, onClose }) {
  const detailMedia = item.media.filter((media) => media.type === 'pdf' || media.type === 'video');
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMedia = detailMedia[activeIndex] || detailMedia[0];

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.classList.add('modal-open');
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  if (!activeMedia) return null;

  return (
    <div className="case-detail-modal" role="dialog" aria-modal="true" aria-label={`${item.title} 案例预览`}>
      <button className="case-detail-backdrop" onClick={onClose} aria-label="关闭案例预览" />
      <div className="case-detail-panel">
        <div className="case-detail-head">
          <div>
            <p>Read Only Case Preview</p>
            <h3>{item.title}</h3>
          </div>
          <button className="case-detail-close" onClick={onClose}>关闭</button>
        </div>
        <div className="case-detail-body">
          <aside className="case-detail-nav" aria-label="案例文件列表">
            {detailMedia.map((media, index) => (
              <button
                key={media.src}
                className={index === activeIndex ? 'is-active' : ''}
                onClick={() => setActiveIndex(index)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <b>{media.label}</b>
                <small>{media.type === 'pdf' ? 'PDF Preview' : 'Motion Preview'}</small>
              </button>
            ))}
          </aside>
          <div className="case-detail-viewer">
            {activeMedia.type === 'video' ? (
              <video key={activeMedia.src} src={asset(activeMedia.src)} controls autoPlay muted playsInline preload="none" />
            ) : (
              <iframe
                key={activeMedia.src}
                loading="lazy"
                src={`${asset(activeMedia.src)}#toolbar=0&navpanes=0&scrollbar=1&view=Fit`}
                title={activeMedia.label}
              />
            )}
          </div>
        </div>
        <p className="case-detail-note">页面仅展示部分压缩预览内容，用于呈现项目思路、视觉方向与技能能力，原始文件不提供下载。</p>
      </div>
    </div>
  );
}

function CaseMedia({ item, className = '' }) {
  const shouldAutoPreview = item.type === 'video' && className.includes('motion-preview-card');

  return (
    <div className={`case-media ${className} case-media-${item.type}`}>
      {shouldAutoPreview ? (
        <LazyInlineVideo src={item.src} />
      ) : item.thumb ? (
        <img className="case-media-thumb" src={asset(item.thumb)} alt={`${item.label} 缩略图`} loading="lazy" decoding="async" />
      ) : (
        <div className="case-media-placeholder" aria-hidden="true">
          <b>{item.type === 'video' ? 'Motion Preview' : 'PDF Preview'}</b>
        </div>
      )}
      <span>{item.label}</span>
    </div>
  );
}

function LazyInlineVideo({ src }) {
  const [ref, isReady] = useLazyInView('420px');

  if (!isReady) {
    return <span ref={ref} className="lazy-video-placeholder" aria-hidden="true" />;
  }

  return <video ref={ref} src={asset(src)} autoPlay muted loop playsInline preload="none" />;
}

function Advantages() {
  return (
    <section className="advantage screen-block" id="advantage">
      <div className="frame section-head reveal-up"><div><p className="kicker cyan">Advantage</p><h2>个人优势</h2></div></div>
      <div className="frame advantage-grid">{advantages.map(([num, title, text]) => <BorderGlow className="adv-card reveal-up glow-tab" key={num} borderRadius={28} glowRadius={34}><span>{num}</span><h3>{title}</h3><p>{text}</p></BorderGlow>)}</div>
      <div className="frame skill-panel reveal-up">
        <div className="skill-head"><p className="kicker">Professional Skills</p><h2>技能能力</h2></div>
        <div className="skill-grid">{skills.map(([name, level]) => <BorderGlow className="skill-item glow-tab" key={name} borderRadius={22} glowRadius={28}><div className="skill-meta"><span>{name}</span><b>{level}%</b></div><div className="charge-track" aria-hidden="true"><i style={{ '--level': level + '%' }} /></div></BorderGlow>)}</div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact screen" id="contact">
      <div className="frame contact-inner reveal-up">
        <p className="kicker">Contact</p>
        <h2>愿意认真聊设计的人，通常也愿意认真做事。</h2>
        <p>我期待加入一个能讨论问题、尊重审美，也重视落地的团队。简历和作品只是开始，真正的了解，应该发生在一次具体的对话里。</p>
        <BorderGlow className="contact-plain glow-tab" borderRadius={28} glowRadius={34}>
          <p><b>Mail</b><a href={'mailto:' + contact.email}>{contact.email}</a></p>
          <p><b>Tel</b><a href={'tel:' + contact.phone}>{contact.phone}</a></p>
          <p><b>QQ</b><span>{contact.qq}</span></p>
        </BorderGlow>
        <div className="contact-actions">
          <button onClick={() => openAsset('简历-3.pdf')}>查看简历</button>
          <button onClick={() => scrollToId('works')}>查看完整作品集</button>
        </div>
      </div>
      <footer className="frame footer-line"><span>© 2026 Huang Zhihong Portfolio.</span><span>Visual / Brand / AI Design.</span></footer>
    </section>
  );
}

function VideoModal({ src, onClose }) {
  return (
    <div className="video-modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="video-modal-inner" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>关闭</button>
        <video key={src} src={asset(src)} controls autoPlay muted playsInline preload="none" />
      </div>
    </div>
  );
}
