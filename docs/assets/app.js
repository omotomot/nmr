
const base = document.body.dataset.base || "./";
const currentPage = document.body.dataset.page;

const sections = [
  {
    title: "紹介",
    items: [
      ["概要", "overview", "./index.html"],
      ["前提知識", "premise", "introduction/premise.html"],
    ]
  },
  {
    title: "ライブラリについて",
    items: [
      ["使い方", "usage", "about/usage.html"],
      ["出力", "src", "about/src.html"],
      ["作成や公開", "public", "about/public.html"],
    ]
  },
  {
    title: "APIリファレンス",
    items: [
      ["FIDグラフ", "fid", "reference/fid.html"],
      ["FFTグラフ", "fft", "reference/fft.html"],
    ]
  },
];

const allPages = sections.flatMap(section =>
  section.items.map(item => ({
    title: item[0],
    id: item[1],
    path: item[2],
    section: section.title
  }))
);

const navigation = document.getElementById("navigation");

sections.forEach((section, index) => {
  const group = document.createElement("details");
  group.open = true;
  group.className = "nav-group";

  const summary = document.createElement("summary");
  summary.textContent = section.title;
  group.appendChild(summary);

  const list = document.createElement("div");
  list.className = "nav-items";

  section.items.forEach(([title, id, path]) => {
    const link = document.createElement("a");
    link.textContent = title;
    link.href = base + path;
    link.className = currentPage === id ? "active" : "";

    if (currentPage === id) {
      link.setAttribute("aria-current", "page");
    }

    list.appendChild(link);
  });

  group.appendChild(list);
  navigation.appendChild(group);
});

// 現在のページ情報
const page = allPages.find(p => p.id === currentPage);

if (page) {
  document.title = `${page.title} | Web NMR Basic`;

  const breadcrumb = document.getElementById("breadcrumb");
  if (breadcrumb) {
    breadcrumb.textContent = `${page.section} / ${page.title}`;
  }
}

// スマートフォン用メニュー
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const menuToggle = document.getElementById("menu-toggle");

function closeMenu() {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
}

menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
  overlay.classList.toggle("show");
});

overlay.addEventListener("click", closeMenu);

// メニュー選択時に閉じる
navigation.addEventListener("click", event => {
  if (event.target.tagName === "A") {
    closeMenu();
  }
});
