// Moonlit Lull — ページ切り替え・画像拡大・予約リンク設定
// 下のURLを実際の予約窓口に変更してください。未設定のままなら案内ダイアログが表示されます。
const RESERVATION_LINKS = {
  form: "https://docs.google.com/forms/d/e/1FAIpQLSdLn1ZhCNGHMki-QGY7PCkookckIW6_S3T2bjXZG3mq6MrjlQ/viewform", 
  x: "https://x.com/MLL_FF14/all"        // 例: "https://x.com/your_account"
};

const pageButtons = [...document.querySelectorAll("[data-page]")];
const pages = [...document.querySelectorAll(".page")];
const nav = document.querySelector(".nav");
const menuToggle = document.querySelector(".menu-toggle");

function showPage(name, updateHash = true) {
  const target = document.querySelector(`#page-${name}`);
  if (!target) return;
  pages.forEach(page => {
    const active = page === target;
    page.hidden = !active;
    page.classList.toggle("active", active);
  });
  pageButtons.forEach(button => {
    const active = button.dataset.page === name;
    button.classList.toggle("active", active);
    if (button.classList.contains("nav-link")) {
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
  });
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  if (updateHash) history.replaceState(null, "", `#${name}`);
  //window.scrollTo({ top: document.querySelector(".section-nav").offsetTop-1000, behavior: "smooth" });
}

pageButtons.forEach(button => button.addEventListener("click", () => showPage(button.dataset.page)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", event => {
  event.preventDefault();
  showPage(button.dataset.go);
}));

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
});

function configureLink(id, url, label) {
  const link = document.getElementById(id);
  if (!url) {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert(`${label}のリンクがまだ設定されていません。\nscript.js の RESERVATION_LINKS にURLを入力してください。`);
    });
  } else {
    link.href = url;
  }
}
configureLink("form-link", RESERVATION_LINKS.form, "予約フォーム");
configureLink("x-link", RESERVATION_LINKS.x, "Xお問い合わせ");

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector("img");
const closeLightbox = () => {
  lightbox.hidden = true;
  lightboxImage.src = "";
};
document.querySelectorAll(".gallery-item").forEach(item => item.addEventListener("click", () => {
  const imagePath = item.dataset.image;
  const image = item.querySelector("img");
  if (!image || image.style.display === "none") {
    alert(`この場所に内装SSを配置してください。\n${imagePath}`);
    return;
  }
  lightboxImage.src = imagePath;
  lightboxImage.alt = image.alt;
  lightbox.hidden = false;
}));
document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });

// Open selected page from URL hash
const hashPage = location.hash.replace("#", "");
if (["about", "cast", "gallery", "reservation"].includes(hashPage)) {
  pages.forEach(page => {
    const active = page.id === `page-${hashPage}`;
    page.hidden = !active;
    page.classList.toggle("active", active);
  });
  pageButtons.forEach(button => button.classList.toggle("active", button.dataset.page === hashPage));
}
