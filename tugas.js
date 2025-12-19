const products = [
            {
                id: 1,
                name: "Headphone Wireless Pro",
                price: 1250000,
                category: "elektronik",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
                description: "Suara jernih dengan noise cancelling aktif dan baterai tahan lama."
            },
            {
                id: 2,
                name: "Sneakers Urban Run",
                price: 750000,
                category: "fashion",
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
                description: "Sepatu lari ringan dengan desain modern yang nyaman dipakai seharian."
            },
            {
                id: 3,
                name: "Smartwatch Gen 5",
                price: 2500000,
                category: "elektronik",
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
                description: "Pantau kesehatan dan notifikasi Anda langsung dari pergelangan tangan."
            },
            {
                id: 4,
                name: "Ransel Petualang",
                price: 450000,
                category: "fashion",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
                description: "Tas punggung tahan air dengan banyak kompartemen untuk traveling."
            },
            {
                id: 5,
                name: "Kamera Mirrorless X",
                price: 8900000,
                category: "elektronik",
                image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80",
                description: "Kamera kompak dengan kualitas gambar 4K yang menakjubkan."
            },
            {
                id: 6,
                name: "Kacamata Aviator",
                price: 150000,
                category: "aksesoris",
                image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
                description: "Tampil gaya dengan kacamata hitam desain klasik pelindung UV."
            },
            {
                id: 7,
                name: "Botol Minum Stainless",
                price: 699000,
                category: "rumah tangga",
                image: "https://assets.bonappetit.com/photos/644fe663e757a8816cf195a6/16:9/w_2560%2Cc_limit/How%2520Did%2520the%2520Stanley%2520Tumbler%2520Get%2520TikTok%2520Famous.jpg",
                description: "Menjaga suhu minuman panas atau dingin hingga 12 jam."
            },
            {
                id: 8,
                name: "Jaket Denim Vintage",
                price: 550000,
                category: "fashion",
                image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=500&q=80",
                description: "Jaket jeans klasik yang cocok untuk segala suasana santai."
            },
            {
                id: 9,
                name: "Kemeja kerja Nyaman",
                price: 650000,
                category: "fashion",
                image: "https://image.uniqlo.com/UQ/ST3/id/imagesgoods/479079/item/idgoods_61_479079_3x4.jpg",
                description: "Kemeja dengan potongan rapi yang tampil elegan dan nyaman sepanjang hari."
            }
        ];

let cartTotal = 0;
let currentCategory = "all";
let searchQuery = "";
let sortOrder = "default";

const productContainer = document.getElementById("productContainer");
const categoryButtons = document.getElementById("categoryButtons");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

const formatRupiah = price =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(price);

function initCategories() {
    const cats = ["all", ...new Set(products.map(p => p.category))];
    categoryButtons.innerHTML = cats.map(cat =>
        `<button class="btn btn-outline-primary" onclick="setCategory('${cat}')">${cat}</button>`
    ).join("");
}

function renderProducts() {
    let filtered = products.filter(p =>
        (currentCategory === "all" || p.category === currentCategory) &&
        p.name.toLowerCase().includes(searchQuery)
    );

    if (sortOrder === "low-high") filtered.sort((a,b)=>a.price-b.price);
    if (sortOrder === "high-low") filtered.sort((a,b)=>b.price-a.price);

    productContainer.innerHTML = filtered.map(p => `
        <div class="col-md-4">
            <div class="card card-product h-100">
                <span class="category-badge">${p.category}</span>
                <img src="${p.image}" class="card-img-top">
                <div class="card-body">
                    <h5>${p.name}</h5>
                    <p>${p.description}</p>
                    <span class="price-tag">${formatRupiah(p.price)}</span>
                </div>
                <div class="card-footer">
                    <button class="btn btn-primary w-100" onclick="addToCart('${p.name}')">Beli</button>
                </div>
            </div>
        </div>
    `).join("");
}

function setCategory(cat) {
    currentCategory = cat;
    renderProducts();
}

function addToCart(name) {
    cartTotal++;
    document.getElementById("cart-count").innerText = cartTotal;

    document.getElementById("toastMessage").innerText = `${name} ditambahkan`;
    new bootstrap.Toast(document.getElementById("cartToast")).show();
}

searchInput.addEventListener("input", e => {
    searchQuery = e.target.value.toLowerCase();
    renderProducts();
});

sortSelect.addEventListener("change", e => {
    sortOrder = e.target.value;
    renderProducts();
});

initCategories();
renderProducts();
