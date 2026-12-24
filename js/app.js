// Bài thi CSE122: viết JavaScript tại đây.
const TOURS = {
    "gym": { name: "Gói Gym Cơ bản", price: 699000, image: "assets/images/item-01.jpg" },
    "hoi-an": { name: "Gói Yoga Thư giãn", price: 799000, image: "assets/images/item-02.jpg" },
    "sa-pa": { name: "Gói PT Cá nhân", price: 1990000, image: "assets/images/item-03.jpg" }
};

let cart = [
    { id: "gym", qty: 1 },
    { id: "hoi-an", qty: 2 }
];

const formatVND = n => n.toLocaleString("vi-VN") + " đ";


function themVaoGio(id) {
    const item = cart.find(x => x.id === id);
    if (item) item.qty += 1;
    else cart.push({ id, qty: 1 });
    renderCart();
}


const navLinks = Array.from(document.querySelectorAll(".main-nav-link"));
const sectionsByNav = [
    { link: navLinks.find(link => link.getAttribute("href") === "#hero"), section: document.getElementById("hero") },
    { link: navLinks.find(link => link.getAttribute("href") === "#catalog"), section: document.getElementById("catalog") },
    { link: navLinks.find(link => link.getAttribute("href") === "#contact"), section: document.getElementById("contact") }
];


function updateActiveNav() {
    const navOffset = 140;
    let activeLink = sectionsByNav[0].link;

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        activeLink = sectionsByNav[2].link;
    } else {
        sectionsByNav.forEach(({ link, section }) => {
            if (section && section.getBoundingClientRect().top <= navOffset) {
                activeLink = link;
            }
        });
    }

    navLinks.forEach(link => {
        const isActive = link === activeLink;
        link.classList.toggle("active", isActive);
        if (isActive) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });
}


window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("resize", updateActiveNav);
updateActiveNav();


function doiSoLuong(id, delta) {
    const item = cart.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
    renderCart();
}


function xoaDong(id) {
    cart = cart.filter(x => x.id !== id);
    renderCart();
}


function renderCart() {
    const tbody = document.getElementById("cartBody");
    const countEl = document.getElementById("cartCount");
    const totalEl = document.getElementById("total");

    if (cart.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-3">Giỏ hàng đang trống.</td></tr>`;
        countEl.textContent = "0";
        totalEl.textContent = "0 đ";
        return;
    }

    let totalQty = 0;
    let grandTotal = 0;

    tbody.innerHTML = cart.map(item => {
        const tour = TOURS[item.id];
        const sub = tour.price * item.qty;
        totalQty += item.qty;
        grandTotal += sub;
        return `
            <tr>
                <td>
                    <div class="d-flex align-items-center gap-2">
                        <img src="${tour.image}" alt="${tour.name}" class="thumb me-2">
                        <span class="fw-bold">${tour.name}</span>
                    </div>
                </td>
                <td>${formatVND(tour.price)}</td>
                <td class="text-center">
                    <div class="btn-group btn-group-sm">
                        <button type="button" class="btn btn-outline-secondary" onclick="doiSoLuong('${item.id}', -1)">-</button>
                        <span class="btn btn-light disabled text-dark">${item.qty}</span>
                        <button type="button" class="btn btn-outline-secondary" onclick="doiSoLuong('${item.id}', 1)">+</button>
                    </div>
                </td>
                <td class="text-end fw-semibold money">${formatVND(sub)}</td>
                <td class="text-end">
                    <button type="button" class="btn btn-link btn-sm text-danger text-decoration-none" onclick="xoaDong('${item.id}')">Xóa</button>
                </td>
            </tr>
        `;
    }).join("");

    countEl.textContent = totalQty;
    totalEl.textContent = formatVND(grandTotal);
}


document.getElementById("clearCart").addEventListener("click", () => {
    cart = [];
    renderCart();
});


document.getElementById("bookingForm").addEventListener("submit", e => {
    e.preventDefault();
    const nameEl = document.getElementById("fullName");
    const emailEl = document.getElementById("email");
    const sdtEl = document.getElementById("phone");

    const nameOk = nameEl.value.trim().length >= 2;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
    const sdtOk = /^0\d{9}$/.test(sdtEl.value.trim());

    nameEl.classList.toggle("is-invalid", !nameOk);
    emailEl.classList.toggle("is-invalid", !emailOk);
    sdtEl.classList.toggle("is-invalid", !sdtOk);

    if (!nameOk || !emailOk || !sdtOk) {
        alert("Vui lòng kiểm tra lại thông tin.");
        return;
    }
    if (cart.length === 0) {
        alert("Giỏ hàng đang trống.");
        return;
    }

    alert("Đăng ký gói tập thành công!");
    cart = [];
    renderCart();
    e.target.reset();

    nameEl.classList.remove("is-invalid");
    emailEl.classList.remove("is-invalid");
    sdtEl.classList.remove("is-invalid");
});


renderCart();