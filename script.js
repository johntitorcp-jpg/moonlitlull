const BASE = "https://dahlia-luxe-next.netlify.app";

const CASTS = {
  alba: {
    name: "Alba Valenne",
    race: "エレゼン",
    birthday: "11月7日",
    x: "https://x.com/alba_v_ff14",
    image: BASE + "/cms/ate86jmxk66-bust-433-2549c844.webp",
  },
  saki: {
    name: "Saki Cyan",
    race: "ミコッテ",
    birthday: "2月16日",
    x: "https://x.com/kirakira_ff14",
    image: BASE + "/cms/23tg_6civ-full-1200-6c3d4d5b.webp",
  },
  kyo: {
    name: "Kyo Takamine",
    race: "ヒューラン",
    birthday: "6月13日",
    x: "https://x.com/Kyotkmn_RP",
    image: BASE + "/cms/l7akafuucrmr-bust-433-9646b0fd.webp",
  },
  bob: {
    name: "Bob Utsunomiya",
    race: "ヒューラン",
    birthday: "9月24日",
    x: "https://x.com/bobsatoFFXIV",
    image: BASE + "/cms/opqc7zz7dbp-bust-433-3fe79be4.webp",
  },
  nene: {
    name: "Nene Hasumiya",
    race: "アウラ",
    birthday: "9月17日",
    x: "https://x.com/NeneHasumiya_RP",
    image: BASE + "/cms/3wn23b8c8ts2-bust-425-6dcdc306.webp",
  },
};

const ROOMS = {
  "dahlia-box": {
    name: "Dahlia Box",
    images: [
      BASE + "/cms/rrow_7wd11-1-1920-61dafda0.webp",
      BASE + "/cms/rrow_7wd11-2-1536-1cfdae57.webp",
      BASE + "/cms/rrow_7wd11-3-1536-5fbae44a.webp",
      BASE + "/cms/rrow_7wd11-4-1536-136e3b2c.webp",
    ],
  },
  "dahlia-luxe": {
    name: "Dahlia Luxe",
    images: [
      BASE + "/cms/i315mc5tvy99-1-1024-b6427592.webp",
      BASE + "/cms/i315mc5tvy99-2-1024-2ffc2778.webp",
      BASE + "/cms/i315mc5tvy99-3-1536-001db72d.webp",
    ],
  },
  "s-house": {
    name: "Sハウス別荘",
    images: [BASE + "/cms/9kg7s34f3-1-1920-7ef43727.webp"],
  },
  "m-house": {
    name: "Mハウス別荘",
    images: [
      BASE + "/cms/6dfx76tr3-1-1536-347438ab.webp",
      BASE + "/cms/6dfx76tr3-2-1536-4e71ff52.webp",
      BASE + "/cms/6dfx76tr3-3-1536-1cfdae57.webp",
    ],
  },
};

// キャストのプロフィール
const castDialog = document.getElementById("castDialog");

document.querySelectorAll("[data-cast]").forEach((button) => {
  button.addEventListener("click", () => {
    const cast = CASTS[button.dataset.cast];
    if (!cast) return;
    const image = document.getElementById("castDialogImage");
    image.src = cast.image;
    image.alt = cast.name;
    document.getElementById("castDialogName").textContent = cast.name;
    document.getElementById("castDialogRace").textContent = cast.race;
    document.getElementById("castDialogBirthday").textContent = cast.birthday;
    document.getElementById("castDialogX").href = cast.x;
    castDialog.showModal();
  });
});

// 部屋の写真
const roomDialog = document.getElementById("roomDialog");
const roomImage = document.getElementById("roomDialogImage");
const roomCounter = document.getElementById("roomCounter");
let currentRoom = null;
let currentIndex = 0;

function showRoomImage() {
  roomImage.src = currentRoom.images[currentIndex];
  roomImage.alt = currentRoom.name + " 室内";
  roomCounter.textContent = (currentIndex + 1) + " / " + currentRoom.images.length;
}

document.querySelectorAll("[data-room]").forEach((button) => {
  button.addEventListener("click", () => {
    currentRoom = ROOMS[button.dataset.room];
    if (!currentRoom) return;
    currentIndex = 0;
    document.getElementById("roomDialogName").textContent = currentRoom.name;
    showRoomImage();
    roomDialog.showModal();
  });
});

document.getElementById("roomPrev").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + currentRoom.images.length) % currentRoom.images.length;
  showRoomImage();
});

document.getElementById("roomNext").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % currentRoom.images.length;
  showRoomImage();
});

// ダイアログを閉じる（ボタンと背景クリック）
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

// ---- 表示の動き ----
document.documentElement.classList.add("js");

// ヘッダーに罫線を出す
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// スクロールで浮かび上がらせる
const revealTargets = document.querySelectorAll(
  "h2, .cast-grid, .room-grid, .price-table, .notes, .actions, .lead, .lead-sub"
);
revealTargets.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}

// ---- ページ切り替え（Moonlit Lull方式） ----
const PAGE_NAMES = ["about", "cast", "room", "price", "guidelines", "reservation"];
const pageButtons = [...document.querySelectorAll("[data-page]")];
const pages = [...document.querySelectorAll(".page")];
const nav = document.querySelector(".nav");
const menuToggle = document.querySelector(".menu-toggle");

function showPage(name, updateHash = true) {
  if (!PAGE_NAMES.includes(name)) return;
  pages.forEach((page) => {
    const active = page.id === "page-" + name;
    page.hidden = !active;
    page.classList.toggle("active", active);
  });
  pageButtons.forEach((button) => {
    const active = button.dataset.page === name;
    button.classList.toggle("active", active);
    if (button.classList.contains("nav-link")) {
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
  });
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  if (updateHash) history.replaceState(null, "", "#" + name);
}

pageButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    showPage(button.dataset.page);
    document.querySelector(".section-nav").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
});

showPage(location.hash.replace("#", "") || "about", false);
