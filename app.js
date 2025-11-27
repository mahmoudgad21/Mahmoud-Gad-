const products = [
  "iPhone",
  "Samsung",
  "Oppo",
  "Xiaomi",
  "Realme",
  "Infinix",
  "Huawei",
];

const listDiv = document.getElementById("list");
const searchInput = document.getElementById("search");

function showProducts(items) {
  listDiv.innerHTML = items
    .map((p) => `<div class="product">${p}</div>`)
    .join("");
}

searchInput.addEventListener("keyup", () => {
  const filter = searchInput.value.toLowerCase();
  const filtered = products.filter((p) => p.toLowerCase().includes(filter));
  showProducts(filtered);
});

showProducts(products);
