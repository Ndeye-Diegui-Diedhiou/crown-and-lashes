const calProfile = "https://cal.com/ndeye-diegui-diedhiou-7mqpfv";
const services = [
  { category: "ongles", name: "Pose gel", slug: "pose-gel", duration: "2h", price: 15000, deposit: 1000 },
  { category: "ongles", name: "Capsules", slug: "capsules", duration: "1h30", price: 5000, deposit: 1000 },
  { category: "ongles", name: "Press-on", slug: "press-on", duration: "45 min", price: 2000, deposit: 1000 },
  { category: "ongles", name: "Remplissage", slug: "remplissage-ongles", duration: "1h30", price: 7000, deposit: 1000 },
  { category: "perruques", name: "Pose simple (lace, sans colle ou avec colle)", slug: "pose-simple-lace-sans-colle-ou-avec-colle", duration: "1h", price: 5000, deposit: 1000 },
  { category: "perruques", name: "Lace melting et découpe de la lace", slug: "lace-melting-et-decoupe-de-la-lace", duration: "1h30", price: 7000, deposit: 1000 },
  { category: "perruques", name: "Customisation (coupe, plucking, baby hairs)", slug: "customisation-coupe-plucking-baby-hairs", duration: "1h30", price: 3000, deposit: 1000 },
  { category: "perruques", name: "Coloration / ombré sur perruque", slug: "coloration-ombre-sur-perruque", duration: "3h", price: 4000, deposit: 1000 },
  { category: "perruques", name: "Lavage et coiffage", slug: "lavage-et-coiffage", duration: "1h", price: 3500, deposit: 1000 },
  { category: "locks", name: "Départ locks par interlocking", slug: "depart-locks-par-interlocking", duration: "5 à 7h", price: 25000, deposit: 5000 },
  { category: "locks", name: "Départ locks en micro twist", slug: "depart-locks-en-micro-twist", duration: "4 à 6h", price: 15000, deposit: 5000 },
  { category: "locks", name: "Entretien / reprise des racines", slug: "entretien-reprise-des-racines", duration: "2 à 3h", price: 10000, deposit: 3000 },
  { category: "locks", name: "Braids (box braids, knotless, etc.)", slug: "braids-box-braids-knotless-etc", duration: "4 à 6h", price: 10000, deposit: 5000 },
  { category: "locks", name: "Consultation locks (gratuite)", slug: "consultation-locks-gratuite", duration: "15 min", price: 0, deposit: 0 },
  { category: "cils", name: "Pose classique (cil à cil)", slug: "pose-classique-cil-a-cil", duration: "1h45", price: 2500, deposit: 1000 },
  { category: "cils", name: "Remplissage", slug: "remplissage-cils", duration: "1h15", price: 1500, deposit: 1000 },
  { category: "cils", name: "Dépose", slug: "depose", duration: "30 min", price: 1500, deposit: 0 }
];

const serviceGrid = document.querySelector("#serviceGrid");
const categoryTabs = document.querySelectorAll(".category-tab");

const formatPrice = (value) =>
  new Intl.NumberFormat("fr-FR").format(value) + " FCFA";

function renderServices(category) {
  const filtered = services.filter((service) => service.category === category);
  serviceGrid.innerHTML = filtered.map((service) => `
    <article class="service-card">
      <h3>${service.name}</h3>
      <span class="duration">${service.duration}</span>
      <span class="price">${service.price ? `À partir de ${formatPrice(service.price)}` : "Gratuit"}</span>
      <div class="deposit">
        <span>Acompte : ${service.deposit ? formatPrice(service.deposit) : "Aucun"}</span>
        <a
          class="service-booking-link"
          href="${calProfile}/${service.slug}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Réserver ${service.name} sur Cal.com (ouvre un nouvel onglet)"
        >Réserver ↗</a>
      </div>
    </article>
  `).join("");
}

categoryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    categoryTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderServices(tab.dataset.category);
  });
});

renderServices("ongles");

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
