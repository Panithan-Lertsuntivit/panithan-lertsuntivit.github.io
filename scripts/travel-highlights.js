// Array of all available travel photos
const travelPhotos = [
    // Photo Template
    // {
    //     image: ,
    //     alt: ,
    //     title: ,
    //     subtitle:
    // },
    {
        image: "/assets/travel/2025-07-05 - Keelung Lighthouse Ocean View.webp",
        alt: "Keelung Lighthouse",
        title: "Keelung, Taiwan",
        subtitle: "Lighthouse Oceanside"
    },
    {
        image: "/assets/travel/2025-07-24 - Jiufen Old Street A-Mei Teahouse.webp",
        alt: "A-Mei Teahouse",
        title: "Jiufen, Taiwan",
        subtitle: "A-Mei Teahouse"
    },
    {
        image: "/assets/travel/2025-07-26 - Sun Moon Lake HOHOCHA Tea Center.webp",
        alt: "HOHOCHA Sun Moon Lake",
        title: "Sun Moon Lake, Taiwan",
        subtitle: "HOHOCHA Tea Center"
    },
    {
        image: "/assets/travel/2025-08-10 - Kaohsiung View from Mount Cihou Cijin.webp",
        alt: "View from Mount Cihou",
        title: "Kaohsiung, Taiwan",
        subtitle: "Mount Cihou"
    }
];

// Fisher-Yates Shuffle Algorithm to randomize the array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function initLightbox() {
    let modal = document.getElementById("travel-lightbox");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "travel-lightbox";
        modal.className = "lightbox-modal";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.setAttribute("aria-label", "Expanded travel photo");
        modal.innerHTML = `
            <button type="button" class="lightbox-close" aria-label="Close lightbox">&times;</button>
            <div class="lightbox-content">
                <img class="lightbox-image" src="" alt="">
                <div class="lightbox-caption">
                    <h3 class="lightbox-title"></h3>
                    <p class="lightbox-subtitle"></p>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    const lightboxImage = modal.querySelector(".lightbox-image");
    const lightboxTitle = modal.querySelector(".lightbox-title");
    const lightboxSubtitle = modal.querySelector(".lightbox-subtitle");
    const closeBtn = modal.querySelector(".lightbox-close");
    const content = modal.querySelector(".lightbox-content");

    function openLightbox(photo) {
        lightboxImage.src = photo.image;
        lightboxImage.alt = photo.alt;
        lightboxTitle.textContent = photo.title;
        lightboxSubtitle.textContent = photo.subtitle;
        modal.classList.add("is-open");
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    }

    function closeLightbox() {
        modal.classList.remove("is-open");
        document.body.style.overflow = "";
    }

    closeBtn.addEventListener("click", closeLightbox);

    modal.addEventListener("click", event => {
        if (event.target === modal || event.target === content) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && modal.classList.contains("is-open")) {
            closeLightbox();
        }
    });

    return openLightbox;
}

document.addEventListener("DOMContentLoaded", () => {
    const highlightsContainer = document.getElementById("random-highlights");
    if (!highlightsContainer) return;

    const openLightbox = initLightbox();

    // 1. Shuffle the pool of photos
    const shuffledPhotos = shuffleArray([...travelPhotos]);

    // 2. Take only the first 3 photos
    const selectedPhotos = shuffledPhotos.slice(0, 3);

    // 3. Generate cards for the 3 selected photos and attach lightbox listeners
    selectedPhotos.forEach(photo => {
        const card = document.createElement("div");
        card.className = "highlight-card";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.setAttribute("aria-label", `View larger photo: ${photo.title} - ${photo.subtitle}`);

        const img = document.createElement("img");
        img.className = "highlight-image";
        img.src = photo.image;
        img.alt = photo.alt;
        img.loading = "lazy";

        const info = document.createElement("div");
        info.className = "highlight-info";

        const title = document.createElement("h3");
        title.className = "highlight-title";
        title.textContent = photo.title;

        const subtitle = document.createElement("p");
        subtitle.className = "highlight-subtitle";
        subtitle.textContent = photo.subtitle;

        info.appendChild(title);
        info.appendChild(subtitle);
        card.appendChild(img);
        card.appendChild(info);

        card.addEventListener("click", () => openLightbox(photo));
        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(photo);
            }
        });

        highlightsContainer.appendChild(card);
    });
});