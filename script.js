const posts = [
  {tag:"Travel", title:"A Weekend Away From the Noise", text:"Sometimes a short escape is all it takes to come back with a clearer mind and a camera roll full of memories."},
  {tag:"Life", title:"Things I Wish I Knew Earlier", text:"A few simple lessons about time, people, patience and enjoying the process instead of rushing toward the finish line."},
  {tag:"Food", title:"Good Food, Good Company", text:"A collection of meals, places and small moments that reminded me why sharing food is one of life's best pleasures."}
];

const postGrid = document.querySelector("#posts");
postGrid.innerHTML = posts.map((post, i) => `
  <article class="post">
    <div class="post-image">Photo ${i+1}</div>
    <div class="post-content">
      <span class="tag">${post.tag}</span>
      <h3>${post.title}</h3>
      <p>${post.text}</p>
      <a class="read" href="#contact">Read story →</a>
    </div>
  </article>
`).join("");

document.querySelector("#year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => links.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

document.querySelector("#newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  document.querySelector("#formMessage").textContent = "Thanks! Your subscription form is ready to connect to an email service.";
  e.target.reset();
});
