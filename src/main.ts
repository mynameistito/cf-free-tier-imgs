import "./style.css";
import { products } from "./data";

const app = document.getElementById("app")!;

function renderHome() {
  document.title = "Cloudflare Free Tier Limits";

  const links = products
    .map(
      (p) => `
    <a class="btn" href="#/${p.id}">
      <img class="btn-icon" src="${p.icon}" alt="${p.name}" />
      <span class="btn-name">${p.name}</span>
      <span class="arrow">→</span>
    </a>`
    )
    .join("");

  app.innerHTML = `
    <div class="overlay">
      <h1 class="home-title">☁️ Cloudflare Free Tier</h1>
      <p class="home-subtitle">Select a product to see its free limits</p>
      <div class="buttons">${links}</div>
    </div>`;
}

function renderProduct(id: string) {
  const product = products.find((p) => p.id === id);
  if (!product) {
    renderHome();
    return;
  }

  document.title = `${product.name} — Free Limits`;

  const limitItems = product.limits
    .map(
      (l) =>
        `<li><span class="label">${l.label}</span><span class="val">${l.value}</span></li>`
    )
    .join("");

  app.innerHTML = `
    <div class="overlay">
      
      <h1 class="product-title">
        <img src="${product.icon}" alt="${product.name}" />
        ${product.name}
      </h1>
      <p class="desc">${product.description}</p>
      <ul class="limits">${limitItems}</ul>
      <p class="footer">Free Limits</p>
    </div>`;
}

function router() {
  const hash = window.location.hash;
  if (hash.startsWith("#/")) {
    const id = hash.slice(2);
    renderProduct(id);
  } else {
    renderHome();
  }
}

window.addEventListener("hashchange", router);
router();