const toggle = document.querySelector(".navbar-toggle");
const menu = document.querySelector(".navbar-menu");

const marqueeContent = document.querySelector(".marquee-content");
   marqueeContent.innerHTML += marqueeContent.innerHTML;

toggle.addEventListener("click",()=>{

    menu.classList.toggle("active");
    toggle.classList.toggle("active");

});
document.querySelectorAll(".navbar-menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
        toggle.classList.remove("active");
    });
});

const notDisplayed = document.querySelector('.box');
const notDisplayed1 = document.querySelector('.box1');
const notDisplayed2 = document.querySelector('.box2');
const notDisplayedImg = document.querySelector('.box-img');
const notDisplayedImg1 = document.querySelector('.box-img1');
const notDisplayedImg2 = document.querySelector('.box-img2');

let showBox = [notDisplayed, notDisplayed1, notDisplayed2];
let showImg = [notDisplayedImg, notDisplayedImg1, notDisplayedImg2];

let count = 0;

function showCurrentBox(index) {
    showBox.forEach((box) => {
        box.style.display = 'none';
    });

    showBox[index].style.display = 'flex';
    showBox[index].style.flexDirection = 'column';
}
showCurrentBox(count);

setInterval(() => {
    count++;

    if (count >= showBox.length) {
        count = 0;

    }
    showCurrentBox(count);

}, 5000);

let allProducts = [];
let activeFilter = "all";
const filterButtons = document.querySelectorAll(".btn-filter");

async function loadProducts() {
    try {
        const response = await fetch("./product.json");

        if (!response.ok) {
            throw new Error("HTTP error:" + response.status);
        }
        allProducts = await response.json();
        applyFilter(activeFilter);
    } catch (error) {
        console.error("couldn't load products:", error);
        document.getElementById("product-list").textContent = "Failed to load products. Please try again later.";
    }
}

// Filter by category and update the active button
function applyFilter(category) {
    activeFilter = category;

    filterButtons.forEach(btn => {
        const isActive = btn.id === category;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", isActive);
    });

    const filtered = category === "all" ? allProducts : allProducts.filter(product => product.category === category);

    renderproducts(filtered);
}

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => applyFilter(btn.id));
});

function renderproducts(products) {
    const container = document.getElementById("product-list");
    container.innerHTML = "";

    if (products.length === 0) {
        container.textContent = "No projects in this category yet.";
        return;
    }

    products.forEach(product => {
        const card = document.createElement("div");
        const status = document.createElement("span");
        status.className = "status";
        status.textContent = product.inStock ? "Available" : "Unavailable";
        status.style.backgroundColor = product.inStock ? "rgb(78, 212, 78)" : "rgb(211, 81, 81)"

        card.className = "product-card";
        const contactContainer = document.getElementById("contact-container")

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₦${product.price.toLocaleString()}</p>
            <button class="quote-btn" data-id="${product.id}" ${product.inStock ? "" : "disabled"}>Request a Quote</button>
    `;

        container.appendChild(card);
        card.appendChild(status);
    });
}

loadProducts();

const productList = document.getElementById("product-list");

productList.addEventListener("click", (e) => {
    const btn = e.target.closest(".quote-btn");
    if (!btn || btn.disabled) return;

    const product = allProducts.find(p => p.id === Number(btn.dataset.id));
    if (!product) return;

    const productField = document.getElementById("product");
    productField.value = product.name;

    // restart the highlight animation
    productField.classList.remove("flash");
    void productField.offsetWidth;
    productField.classList.add("flash");

    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
        document.getElementById("details").focus({ preventScroll: true });
    }, 600);
});

const testimonialContainer = document.querySelector('.testimonial-container');
const testimonial1 = document.querySelector('.testimonial-item1');
const testimonial2 = document.querySelector('.testimonial-item2');
const testimonial3 = document.querySelector('.testimonial-item3');

const progressDots = document.querySelectorAll('.progress-dot');
const progressDot1 = document.querySelector('.progress-dot.active');
const progressTracker = document.querySelector('.progress-tracker');

const testimonials = [testimonial1, testimonial2, testimonial3];
const progressDotArray = Array.from(progressDots);

let testimonialCount = 0;

function showtestimonial(index) {
    testimonials.forEach((testimonial1) => {
        testimonial1.style.display = 'none';
    });

    progressDotArray.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    testimonials[index].style.display = 'flex';
    testimonials[index].style.flexDirection = 'column';
}
showtestimonial(testimonialCount);

setInterval(() => {
    testimonialCount++;

    if (testimonialCount >= testimonials.length) {
        testimonialCount = 0;

    }
    showtestimonial(testimonialCount);

}, 3000);