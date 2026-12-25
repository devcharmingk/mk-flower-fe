
// CSS가 이 클래스를 보고 모바일 메뉴를 버튼식으로 바꾼다.
document.documentElement.classList.add("js");

/* ---------- 모바일 메뉴 ---------- */
const menuToggle = document.querySelector("#menuToggle");
const siteNav = document.querySelector("#siteNav");

function setMenu(isOpen) {

    // 메뉴를 보이고 숨기는 일은 CSS가 aria-expanded 값을 보고 처리한다.
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "닫기" : "메뉴";
}

function isMenuOpen() {
    return menuToggle.getAttribute("aria-expanded") === "true";
}

menuToggle.addEventListener("click", () => {
    setMenu(!isMenuOpen());
});

// 메뉴에서 링크를 누르면 닫는다.
siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        setMenu(false);
    }
});

// Esc 키로도 닫을 수 있다.
document.addEventListener("keydown", (event) => {
    if(event.key === "Escape" && isMenuOpen()) {
        setMenu(false);
        menuToggle.focus();
    }
});

/* ---------- 꽃 종류 필터 ---------- */
const filterButtons = document.querySelectorAll("#filters button");
const flowerCards = document.querySelectorAll("#flowerList .flower-card");

function filterFlowers(category) {
    // 고른 버튼만 눌린 상태로 표시한다.
    filterButtons.forEach((button) => {
        const isSelected = button.dataset.filter === category;
        button.setAttribute("aria-pressed", String(isSelected));
    });

    // 종류가 다른 카드는 숨긴다. "all"이면 모두 보여 준다.
    flowerCards.forEach((card) => {
        const isMatch = category === "all" || card.dataset.category === category;
        card.hidden = !isMatch;
    });
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterFlowers(button.dataset.filter);
    });
});