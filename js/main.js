// GitHub 사용자 이름만 본인의 계정으로 변경하세요.
const GITHUB_USERNAME = "yoga9137";
const REPO_LIMIT = 6;

/*
  JavaScript에서 querySelector는 CSS 선택자와 일치하는 첫 번째 HTML 요소 하나만 찾아오고,
  querySelectorAll은 일치하는 모든 HTML 요소를 찾아 목록(NodeList)으로 가져오는 역할을 합니다.
*/

// const: 고정된 값이나 DOM 요소 선택 시 주로 사용.
const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const header = document.querySelector(".site-header");
const backToTop = document.querySelector("#back-to-top");
const projectsGrid = document.querySelector("#projects-grid");
const projectsStatus = document.querySelector("#projects-status");
const languageFilter = document.querySelector("#language-filter");
const projectCount = document.querySelector("#project-count");

// let: 상태나 횟수처럼 변하는 값을 저장할 때 사용.
let repositories = [];
let selectedLanguage = "all";

/* 사용자 기기(OS/브라우저)가 다크 모드일 때 자동 적용 (보너스문제) */
// 테마: 저장된 값이 없으면 시스템 설정을 따릅니다.
const savedTheme = localStorage.getItem("portfolio-theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (systemPrefersDark ? "dark" : "light"));

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", theme === "dark" ? "라이트 모드 전환" : "다크 모드 전환");
}

/*
  // 1. 기존 일반 함수 방식
  button.addEventListener("click", function() {
    console.log("클릭됨");
  });

  // 2. 화살표 함수 방식 (function 키워드 생략하고 () => 사용함)
  button.addEventListener("click", () => {
    console.log("클릭됨");
  });
*/

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
});

menuToggle.addEventListener("click", () => {
  /*
    classList.toggle('active')의 작동 원리.(2026.12.18).
    toggle은 전등 스위치처럼 클래스가 없으면 추가하고, 이미 있으면 제거하는 자바스크립트 기능입니다.
    • 첫 번째 클릭: <ul id="nav-menu" class="nav-menu">에 active가 없으므로 추가합니다 → <ul id="nav-menu" class="nav-menu active"> (메뉴 열림)
    • 두 번째 클릭: 이미 active가 붙어 있으므로 제거합니다 → <ul id="nav-menu" class="nav-menu"> (메뉴 닫힘)
  */
  const isOpen = navMenu.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// 모바일 메뉴를 닫고 햄버거 버튼 상태를 처음으로 되돌림.
function closeMenu() {
  navMenu.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "메뉴 열기");
  menuToggle.textContent = "☰";
}

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// 화면이 768px 이상(태블릿/데스크톱)으로 넓어지면 열려 있던 모바일 메뉴 상태를 초기화.
window.matchMedia("(min-width: 768px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

// 스크롤 60px에서 헤더 스타일, 300px에서 맨 위 버튼 표시
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 60);
  backToTop.classList.toggle("visible", window.scrollY > 300);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 스크롤 애니메이션: 요소가 20% 보이면 표시
const observer = new IntersectionObserver((entries, currentObserver) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) {
      target.classList.add("visible");
      currentObserver.unobserve(target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

function renderProjects(items) {
  projectsGrid.innerHTML = items.map((repo) => `
    <article class="project-card">
      <div class="project-card-top"><span>⌘</span><span>↗</span></div>
      <h3>${escapeHTML(repo.name)}</h3>
      <p>${escapeHTML(repo.description || "프로젝트 설명이 등록되지 않았습니다.")}</p>
      <div class="project-meta">
        <span>● ${escapeHTML(repo.language || "기타")}</span>
        <span>★ ${repo.stargazers_count}</span>
        <span>⑂ ${repo.forks_count}</span>
      </div>
      <a class="project-link" href="${repo.html_url}" target="_blank" rel="noreferrer">저장소 보기 ↗</a>
    </article>
  `).join("");
  projectCount.textContent = `${items.length} PROJECT${items.length === 1 ? "" : "S"}`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function renderFilteredProjects() {
  const filtered = selectedLanguage === "all"
    ? repositories
    : repositories.filter(({ language }) => language === selectedLanguage);

    if (filtered.length === 0) {
    projectsGrid.innerHTML = "";
    projectsStatus.hidden = false;
    projectsStatus.textContent = "선택한 언어의 프로젝트가 없습니다.";
    projectCount.textContent = "0 PROJECTS";
    return;
  }
  projectsStatus.hidden = true;
  renderProjects(filtered);
}

function renderError(message) {
  projectsGrid.innerHTML = "";
  projectsStatus.hidden = false;
  projectsStatus.innerHTML = `${escapeHTML(message)} <button class="retry-button" id="retry-projects" type="button">다시 시도</button>`;
  document.querySelector("#retry-projects").addEventListener("click", loadProjects);
}

/*
  자바스크립트의 대표적인 배열 메서드 3가지.(2026.12.17)
  map	 : 배열의 각 요소를 다른 형태로 변환.
  filter : 조건에 맞는 요소만 걸러내기.
  forEach : 배열을 하나씩 돌며 동작만 실행.
*/

// GitHub API에서 특정 사용자의 저장소(Repository) 목록을 비동기로 가져와 필터링하고
// 화면에 표시하는 JavaScript 코드 함수.
async function loadProjects() {
  if (!GITHUB_USERNAME || GITHUB_USERNAME === "YOUR_GITHUB_USERNAME") {
    renderError("js/main.js에서 GITHUB_USERNAME을 본인의 GitHub 아이디로 설정하세요.");
    return;
  }

  projectsStatus.hidden = false;
  projectsStatus.innerHTML = '<span class="spinner"></span> GitHub 프로젝트를 불러오는 중...';
  projectsGrid.innerHTML = "";

  // GitHub API 비동기 호출 및 예외 처리.(엔드포인트:https://api.github.com/users/{본인아이디}/repos).
  try {    
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=100`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!response.ok) {
      if (response.status === 403) throw new Error("GitHub API 요청 한도에 도달했습니다. 잠시 후 다시 시도해 주세요.");
      if (response.status === 404) throw new Error("GitHub 사용자를 찾을 수 없습니다. 아이디를 확인하세요.");
      throw new Error(`프로젝트를 불러올 수 없습니다. (HTTP ${response.status})`);
    }

    const data = await response.json();
    repositories = data
      .filter(({ fork, name }) => !fork && name)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, REPO_LIMIT);

    // 테스트용: 로딩 확인용.(2026.12.17)
    // F12 -> Network 탭 -> No throttling -> Slow 4G 확인 가능.

    // 테스트용: 에러 확인용.(2026.12.17)
    // F12 -> Network 탭 -> 하단 목록 ->
    // https://api.github.com/users/yoga9137/repos?sort=updated&per_page=100 에서 마우스 오른쪽 클릭 ->
    // Block request URL 선택 후 새로고침하면 에러 발생 확인 가능.

    // 테스트용: 빈 상태 강제 확인용.(2026.12.17)
    //repositories = [];

    if (repositories.length === 0) {
      projectsStatus.hidden = false;
      projectsStatus.textContent = "표시할 프로젝트가 없습니다.";
      projectCount.textContent = "0 PROJECTS";
      return;
    }

    // repositories: 프로젝트 이름, 설명, 날짜, 언어 등 온갖 정보가 다 들어있는 객체들의 배열.
    // JavaScript의 내장 메서드 map 함수를 사용해서 배열의 각 요소 중에 language 속성을 하나씩 꺼내서,
    // 원하는 형태로 변환한 뒤, '새로운 배열'을 만듦.
    const languages = [...new Set(repositories.map(({ language }) => language).filter(Boolean))].sort();
    languageFilter.innerHTML = '<option value="all">모든 언어</option>' +
      languages.map((language) => `<option value="${escapeHTML(language)}">${escapeHTML(language)}</option>`).join("");
    selectedLanguage = "all";
    languageFilter.value = "all";
    renderFilteredProjects();
  }
  catch (error) 
  {
    // 네트워크 오류나 API 에러가 발생하면 예외 처리.
    renderError("프로젝트를 불러올 수 없습니다.");
  }
}

languageFilter.addEventListener("change", (event) => {
  selectedLanguage = event.target.value;
  renderFilteredProjects();
});

// 폼 검증 및 Formspree 실제 이메일 전송
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const submitBtn = document.querySelector("#submit-btn");
const fields = {
  name: document.querySelector("#name"),
  email: document.querySelector("#email"),
  message: document.querySelector("#message")
};

function showFieldError(fieldName, message) {
  const field = fields[fieldName];
  document.querySelector(`#${fieldName}-error`).textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

/* event.preventDefault() 함수는 사용자의 행동(클릭, 폼 제출, 스크롤, 글자 입력)을 감지해 원하는 코드를 실행하고,
  브라우저가 원래 자동으로 수행하던 기본 작동(페이지 새로고침 등)을 멈추게 한다는 뜻입니다. */
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formFeedback.textContent = "";

  const { name, email, message } = Object.fromEntries(new FormData(contactForm));
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const errors = {
    name: name.trim() ? "" : "이름을 입력해 주세요.",
    email: !email.trim() ? "이메일을 입력해 주세요." : (!emailPattern.test(email) ? "올바른 이메일 형식이 아닙니다." : ""),
    message: message.trim() ? "" : "메시지를 입력해 주세요."
  };

  Object.entries(errors).forEach(([field, error]) => showFieldError(field, error));
  const isValid = Object.values(errors).every((error) => error === "");

  // 유효성 검사를 통과하지 못하면 전송 중단
  if (!isValid) return;

  // 1. 유효성 검사 통과 후 Formspree (무료 메일전송 플랫폼) 로 전송 (폼 초기화 전에 데이터 먼저 추출)
  const formData = new FormData(contactForm);
  const originalBtnHTML = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.textContent = "전송 중...";

  try {
    const response = await fetch(contactForm.action, {
      method: contactForm.method,
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      formFeedback.style.color = "#16a34a";
      formFeedback.textContent = "메시지가 성공적으로 전송되었습니다! 감사합니다.";
      contactForm.reset(); // 전송 성공 후에 폼 초기화
      Object.keys(fields).forEach((field) => showFieldError(field, ""));
    } else {
      const result = await response.json();
      formFeedback.style.color = "#dc2626";
      formFeedback.textContent = result.errors
        ? result.errors.map((err) => err.message).join(", ")
        : "전송에 실패했습니다. 다시 시도해 주세요.";
    }
  } catch (error) {
    formFeedback.style.color = "#dc2626";
    formFeedback.textContent = "네트워크 오류가 발생했습니다. 인터넷 연결을 확인해 주세요.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalBtnHTML;
  }
});

Object.entries(fields).forEach(([fieldName, field]) => {
  field.addEventListener("input", () => {
    if (field.value.trim()) showFieldError(fieldName, "");
  });
});

// 프로필 링크도 설정한 GitHub 계정으로 연결
if (GITHUB_USERNAME !== "YOUR_GITHUB_USERNAME") {
  const profileURL = `https://github.com/${encodeURIComponent(GITHUB_USERNAME)}`;
  document.querySelector("#github-profile-link").href = profileURL;
  document.querySelector("#footer-github").href = profileURL;
}

document.querySelector("#year").textContent = new Date().getFullYear();
loadProjects();

// 타이핑 애니메이션 구현.(2026.12.17)
document.addEventListener("DOMContentLoaded", () => {
  const target = document.getElementById("typing-title");
  const line1 = "기술을 배우고,\n";
  const line2 = "현실 문제를 해결합니다.";

  let index1 = 0;
  let index2 = 0;
  let spanElement = null;

  function typeWriter() {
    // 1단계: 첫 번째 줄 타이핑
    if (index1 < line1.length) {
      target.append(line1.charAt(index1));
      index1++;
      setTimeout(typeWriter, getRandomSpeed());
    } 
    // 2단계: gradient-text span 생성 후 두 번째 줄 타이핑
    else if (index2 < line2.length) {
      if (!spanElement) {
        spanElement = document.createElement("span");
        spanElement.className = "gradient-text";
        target.appendChild(spanElement);
      }
      spanElement.textContent += line2.charAt(index2);
      index2++;
      setTimeout(typeWriter, getRandomSpeed());
    } 
    // 3단계: 완료 후 커서 숨김
    else {
      setTimeout(() => target.classList.add("done"), 1500);
    }
  }

  function getRandomSpeed() {
    return Math.floor(Math.random() * 40) + 70;
  }

  typeWriter();
});
