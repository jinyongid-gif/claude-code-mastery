/**
 * 개발자 웹 이력서 동작 스크립트
 * - 다크 모드 토글 (localStorage 저장)
 * - 모바일 메뉴 토글
 * - 현재 섹션 내비게이션 하이라이트
 * - 스크롤 시 섹션 페이드인
 * - 이메일 복사 버튼
 */
(function () {
  'use strict';

  var html = document.documentElement;

  /* ---------- 다크 모드 ---------- */
  var themeToggle = document.getElementById('theme-toggle');

  function setTheme(isDark) {
    html.classList.toggle('dark', isDark);
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', isDark ? '#09090b' : '#fafafa');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (e) {
      /* 저장소 접근이 막혀 있어도 화면 전환은 동작 */
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      setTheme(!html.classList.contains('dark'));
    });
  }

  /* ---------- 모바일 메뉴 ---------- */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  function setMenu(open) {
    mobileMenu.classList.toggle('hidden', !open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      setMenu(mobileMenu.classList.contains('hidden'));
    });

    /* 메뉴 링크를 누르면 메뉴 닫기 */
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });
  }

  /* ---------- 현재 섹션 내비게이션 하이라이트 ---------- */
  var navLinks = document.querySelectorAll('.nav-link');
  var sections = document.querySelectorAll('main section[id]');

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------- 스크롤 페이드인 ---------- */
  var revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    /* 옵저버를 지원하지 않는 환경에서는 바로 표시 */
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  /* ---------- 이메일 복사 ---------- */
  var copyButton = document.getElementById('copy-email');
  var copyStatus = document.getElementById('copy-status');
  var EMAIL = 'hong@example.com';

  function showStatus(message) {
    if (!copyStatus) return;
    copyStatus.textContent = message;
    setTimeout(function () {
      copyStatus.textContent = '';
    }, 2000);
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(
          function () { showStatus('이메일 주소가 복사되었습니다.'); },
          function () { showStatus('복사에 실패했습니다. 직접 복사해 주세요.'); }
        );
      } else {
        showStatus('이 브라우저에서는 복사를 지원하지 않습니다.');
      }
    });
  }
})();
