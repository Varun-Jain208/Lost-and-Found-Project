let currentUser = null;
const imgs = { lost: null, found: null };
let activeFilter = "all";
let searchQuery = "";

const catIcons = {
  bags: "🎒",
  electronics: "📱",
  books: "📚",
  clothing: "👕",
  accessories: "💍",
  id: "🪪",
  keys: "🔑",
  bottle: "🧴",
  other: "📦"
};
console.log(items[1].name);

const items = [
  {
    type: "lost",
    cat: "bags",
    icon: "🎒",
    name: "Black Nike Backpack",
    desc: "Lost near the library entrance. Contains lecture notes and a charger.",
    loc: "Main Library",
    date: "Apr 20, 2025",
    img: null
  },
  {
    type: "found",
    cat: "keys",
    icon: "🔑",
    name: "Keychain with 3 Keys",
    desc: "Found near Block B canteen.",
    loc: "Block B Canteen",
    date: "Apr 21, 2025",
    img: null
  },
  {
    type: "lost",
    cat: "electronics",
    icon: "📱",
    name: "iPhone 13 Sky Blue",
    desc: "Lost near the sports ground.",
    loc: "Sports Ground",
    date: "Apr 19, 2025",
    img: null
  },
  {
    type: "found",
    cat: "bottle",
    icon: "🧴",
    name: "Blue Sipper Bottle",
    desc: "Found in Lab 204.",
    loc: "Lab 204",
    date: "Apr 21, 2025",
    img: null
  }
];

function $(id) {
  return document.getElementById(id);
}

function goPage(id) {
  const home = $("pgHome");
  const page = $(id);

  if (!home || !page) return;

  home.classList.remove("active");
  home.classList.add("hidden-left");

  page.classList.remove("hidden-right");
  page.classList.add("active");
  page.scrollTop = 0;
}

function goHome() {
  ["pgLost", "pgFound"].forEach(id => {
    const page = $(id);
    if (page) {
      page.classList.remove("active");
      page.classList.add("hidden-right");
    }
  });

  const home = $("pgHome");
  if (home) {
    home.classList.remove("hidden-left");
    home.classList.add("active");
    home.scrollTop = 0;
  }
}

function openAuth(tab = "login") {
  const overlay = $("authOverlay");
  if (!overlay) return;

  overlay.classList.add("on");
  switchAuth(tab);
}

function closeAuth() {
  const overlay = $("authOverlay");
  if (overlay) overlay.classList.remove("on");
}

function switchAuth(tab) {
  const isLogin = tab === "login";

  $("tLogin")?.classList.toggle("ton", isLogin);
  $("tSignup")?.classList.toggle("ton", !isLogin);
  $("loginForm")?.classList.toggle("on", isLogin);
  $("signupForm")?.classList.toggle("on", !isLogin);
}

function doLogin() {
  const email = $("lEmail")?.value.trim();
  const pass = $("lPass")?.value;

  if (!email || !pass) {
    toast("⚠️", "Please fill all fields");
    return;
  }

  const name = email.split("@")[0];
  currentUser = { name, email };

  updateAuthUI();
  closeAuth();
  toast("👋", "Welcome back, " + name);
}

function doSignup() {
  const name = $("sName")?.value.trim();
  const college = $("sCollege")?.value.trim();
  const email = $("sEmail")?.value.trim();
  const pass = $("sPass")?.value;

  if (!name || !college || !email || !pass) {
    toast("⚠️", "Please fill all fields");
    return;
  }

  currentUser = { name, college, email };

  updateAuthUI();
  closeAuth();
  toast("🎉", "Account created successfully");
}

function doLogout() {
  currentUser = null;
  updateAuthUI();
  toast("👋", "You have been logged out");
}

function updateAuthUI() {
  const loggedIn = currentUser !== null;

  ["authBtns", "authBtns2", "authBtns3"].forEach(id => {
    const el = $(id);
    if (el) el.style.display = loggedIn ? "none" : "flex";
  });

  ["uChip", "uChip2", "uChip3"].forEach(id => {
    const chip = $(id);
    if (!chip) return;

    chip.style.display = loggedIn ? "flex" : "none";

    if (loggedIn) {
      const avatar = chip.querySelector(".u-avatar");
      const name = chip.querySelector(".u-name");

      if (avatar) avatar.textContent = currentUser.name[0].toUpperCase();
      if (name) name.textContent = currentUser.name.split(" ")[0];
    }
  });
}

function doFilter(filter, btn) {
  activeFilter = filter;

  document.querySelectorAll(".fchip").forEach(chip => {
    chip.classList.remove("on-all", "on-lost", "on-found", "on-cat");
  });

  if (btn) {
    if (filter === "all") btn.classList.add("on-all");
    else if (filter === "lost") btn.classList.add("on-lost");
    else if (filter === "found") btn.classList.add("on-found");
    else btn.classList.add("on-cat");
  }

  renderItems();
}

function renderItems() {
  const grid = $("itemsGrid");
  if (!grid) return;

  let filtered = items.filter(item => {
    if (activeFilter === "lost" && item.type !== "lost") return false;
    if (activeFilter === "found" && item.type !== "found") return false;
    if (
      activeFilter !== "all" &&
      activeFilter !== "lost" &&
      activeFilter !== "found" &&
      item.cat !== activeFilter
    ) {
      return false;
    }

    if (searchQuery) {
      const text = `${item.name} ${item.desc} ${item.loc} ${item.cat}`.toLowerCase();
      return text.includes(searchQuery);
    }

    return true;
  });

  const count = $("searchCount");
  if (count) {
    count.innerHTML = `<span>${filtered.length}</span> items`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted);">
        <div style="font-size:38px;">🔍</div>
        <p>No items found</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="item-card">
      <div class="ic-thumb">
        ${item.img ? `<img src="${item.img}" alt="${item.name}">` : item.icon}
      </div>
      <div class="ic-body">
        <span class="ic-badge ${item.type === "lost" ? "b-lost" : "b-found"}">
          ${item.type === "lost" ? "😟 Lost" : "🎉 Found"}
        </span>
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <div class="ic-meta">
          <span class="mc">📍 ${item.loc}</span>
          <span class="mc">📅 ${item.date}</span>
        </div>
      </div>
    </div>
  `).join("");
}

function doSearch(value) {
  searchQuery = value.trim().toLowerCase();

  const clearBtn = $("searchClear");
  if (clearBtn) {
    clearBtn.classList.toggle("vis", searchQuery.length > 0);
  }

  renderItems();
}

function clearSearch() {
  searchQuery = "";

  if ($("searchInput")) $("searchInput").value = "";
  if ($("searchClear")) $("searchClear").classList.remove("vis");

  renderItems();
}

function handleUpload(type, event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (e) {
    imgs[type] = {
      src: e.target.result,
      name: file.name
    };

    const prefix = type === "lost" ? "l" : "f";

    if ($(prefix + "Thumb")) $(prefix + "Thumb").src = e.target.result;
    if ($(prefix + "Fn")) $(prefix + "Fn").textContent = file.name;
    if ($(prefix + "PrevStrip")) $(prefix + "PrevStrip").classList.add("on");

    toast("📷", "Image uploaded");
  };

  reader.readAsDataURL(file);
}

function removeImg(type) {
  imgs[type] = null;

  const prefix = type === "lost" ? "l" : "f";

  if ($(prefix + "ImgIn")) $(prefix + "ImgIn").value = "";
  if ($(prefix + "PrevStrip")) $(prefix + "PrevStrip").classList.remove("on");

  toast("🗑️", "Image removed");
}

function openLB(type) {
  if (!imgs[type]) return;

  if ($("lbImg")) $("lbImg").src = imgs[type].src;
  if ($("lightbox")) $("lightbox").classList.add("on");
}

function closeLB() {
  if ($("lightbox")) $("lightbox").classList.remove("on");
}

function submitReport(type) {
  const p = type === "lost" ? "l" : "f";

  const name = $(p + "ItemName")?.value.trim();
  const cat = $(p + "Cat")?.value;
  const loc = $(p + "Loc")?.value;
  const desc = $(p + "Desc")?.value.trim();

  if (!name || !cat || !loc || !desc) {
    toast("⚠️", "Please fill all required fields");
    return;
  }

  const today = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  items.unshift({
    type,
    cat,
    icon: catIcons[cat] || "📦",
    name,
    desc,
    loc,
    date: today,
    img: imgs[type] ? imgs[type].src : null
  });

  renderItems();

  const formWrap = type === "lost" ? $("lostFormWrap") : $("foundFormWrap");
  const success = type === "lost" ? $("lostSuccess") : $("foundSuccess");

  if (formWrap) formWrap.style.display = "none";
  if (success) success.classList.add("on");

  toast("✅", "Report submitted successfully");
}

function resetReport(type) {
  const wrap = type === "lost" ? $("lostFormWrap") : $("foundFormWrap");
  const success = type === "lost" ? $("lostSuccess") : $("foundSuccess");
  const prefix = type === "lost" ? "l" : "f";

  if (wrap) {
    wrap.style.display = "block";

    wrap.querySelectorAll("input, select, textarea").forEach(input => {
      input.value = "";
    });
  }

  if (success) success.classList.remove("on");

  removeImg(type);

  if ($(prefix + "Date")) {
    $(prefix + "Date").value = new Date().toISOString().split("T")[0];
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");

  const mode = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("findora-theme", mode);

  toast(mode === "dark" ? "🌙" : "☀️", mode === "dark" ? "Dark mode on" : "Light mode on");
}

function toast(icon, message) {
  let toastBox = $("toast");

  if (!toastBox) {
    toastBox = document.createElement("div");
    toastBox.id = "toast";
    toastBox.className = "toast-bar";
    toastBox.innerHTML = `<span id="tIco"></span><span id="tMsg"></span>`;
    document.body.appendChild(toastBox);
  }

  $("tIco").textContent = icon;
  $("tMsg").textContent = message;

  toastBox.classList.add("show");

  clearTimeout(toastBox.timer);
  toastBox.timer = setTimeout(() => {
    toastBox.classList.remove("show");
  }, 3000);
}

function scrollToId(id) {
  const el = $(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function animateCounters() {
  document.querySelectorAll(".sc-num[data-target]").forEach(el => {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    let count = 0;

    const timer = setInterval(() => {
      count += Math.ceil(target / 60);

      if (count >= target) {
        count = target;
        clearInterval(timer);
      }

      if (suffix) {
        el.innerHTML = `${count}<span class="sc-suffix">${suffix}</span>`;
      } else {
        el.textContent = count;
      }
    }, 25);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if (localStorage.getItem("findora-theme") === "dark") {
    document.body.classList.add("dark");
  }

  renderItems();

  const today = new Date().toISOString().split("T")[0];

  if ($("lDate")) $("lDate").value = today;
  if ($("fDate")) $("fDate").value = today;

  const authOverlay = $("authOverlay");
  if (authOverlay) {
    authOverlay.addEventListener("click", function (e) {
      if (e.target === authOverlay) closeAuth();
    });
  }

  const lightbox = $("lightbox");
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLB();
    });
  }

  const statsSection = document.querySelector(".stats-section");

  if (statsSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  } else {
    animateCounters();
  }

  [
    { zone: "lUpZone", type: "lost" },
    { zone: "fUpZone", type: "found" }
  ].forEach(obj => {
    const zone = $(obj.zone);
    if (!zone) return;

    zone.addEventListener("dragover", function (e) {
      e.preventDefault();
      zone.classList.add("dragging");
    });

    zone.addEventListener("dragleave", function () {
      zone.classList.remove("dragging");
    });

    zone.addEventListener("drop", function (e) {
      e.preventDefault();
      zone.classList.remove("dragging");

      const file = e.dataTransfer.files[0];

      if (file && file.type.startsWith("image/")) {
        handleUpload(obj.type, {
          target: {
            files: [file]
          }
        });
      }
    });
  });
});


let arr =[1,2,3,4,5];

