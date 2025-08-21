export class SidebarComponent {
    constructor(container) {
        this.container = container;
        this.sidebarData = this.getSidebarData();
        this.init();
    }

    getSidebarData() {
        return {
            releasedYear: "2022",
            availableLanguages: ["English", "Hindi", "Tamil", "Telugu", "Kannada"],
            ratings: [
                {
                    name: "IMDb",
                    rating: "4.5",
                    maxRating: "5",
                    stars: 4.5
                },
                {
                    name: "Streamvibe",
                    rating: "4",
                    maxRating: "5",
                    stars: 4
                }
            ],
            genres: ["Sci-Fi TV", "Teen TV Shows", "US TV Shows"],
            director: {
                name: "The Duffer Brothers",
                country: "USA",
                avatar: "./src/assets/images/duffer-brothers.jpg"
            },
            music: {
                name: "Kyle Dixon",
                country: "USA",
                avatar: "./src/assets/images/kyle-dixon.jpg"
            }
        };
    }

    init() {
        this.renderSidebar();
        this.bindEvents();
    }

    renderSidebar() {
        const sidebarHTML = `
            <div class="sidebar-section">
                <div class="section-header">
                    <svg class="section-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M6 2V6M14 2V6M3 10H17M5 4H15C16.1046 4 17 4.89543 17 6V16C17 17.1046 16.1046 18 15 18H5C3.89543 18 3 17.1046 3 16V6C3 4.89543 3.89543 4 5 4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <h3 class="section-title">Released Year</h3>
                </div>
                <div class="section-content">
                    <span class="release-year">${this.sidebarData.releasedYear}</span>
                </div>
            </div>

            <div class="sidebar-section">
                <div class="section-header">
                    <svg class="section-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M7 4V2C7 1.44772 7.44772 1 8 1H12C12.5523 1 13 1.44772 13 2V4M7 4H5C3.89543 4 3 4.89543 3 6V16C3 17.1046 3.89543 18 5 18H15C16.1046 18 17 17.1046 17 16V6C17 4.89543 16.1046 4 15 4H13M7 4H13M10 10H10.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <h3 class="section-title">Available Languages</h3>
                </div>
                <div class="section-content">
                    <div class="language-chips">
                        ${this.sidebarData.availableLanguages.map(lang =>
            `<span class="chip language-chip" tabindex="0">${lang}</span>`
        ).join('')}
                    </div>
                </div>
            </div>

            <div class="sidebar-section">
                <div class="section-header">
                    <svg class="section-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M9.049 2.927C9.3 2.006 10.7 2.006 10.951 2.927L11.764 6.122C11.886 6.584 12.293 6.927 12.764 6.927H16.118C17.077 6.927 17.479 8.263 16.726 8.872L14.011 10.993C13.631 11.278 13.469 11.771 13.591 12.233L14.404 15.428C14.655 16.349 13.516 17.113 12.763 16.504L10.048 14.383C9.668 14.098 9.332 14.098 8.952 14.383L6.237 16.504C5.484 17.113 4.345 16.349 4.596 15.428L5.409 12.233C5.531 11.771 5.369 11.278 4.989 10.993L2.274 8.872C1.521 8.263 1.923 6.927 2.882 6.927H6.236C6.707 6.927 7.114 6.584 7.236 6.122L9.049 2.927Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
                    </svg>
                    <h3 class="section-title">Ratings</h3>
                </div>
                <div class="section-content">
                    <div class="ratings-list">
                        ${this.sidebarData.ratings.map(rating => this.renderRating(rating)).join('')}
                    </div>
                </div>
            </div>

            <div class="sidebar-section">
                <div class="section-header">
                    <svg class="section-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M7 7H13M7 11H13M7 15H10M5 3H15C16.1046 3 17 3.89543 17 5V15C17 16.1046 16.1046 17 15 17H5C3.89543 17 3 16.1046 3 15V5C3 3.89543 3.89543 3 5 3Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <h3 class="section-title">Genres</h3>
                </div>
                <div class="section-content">
                    <div class="genre-chips">
                        ${this.sidebarData.genres.map(genre =>
            `<span class="chip genre-chip" tabindex="0">${genre}</span>`
        ).join('')}
                    </div>
                </div>
            </div>

            <div class="sidebar-section">
                <div class="section-header">
                    <h3 class="section-title">Director</h3>
                </div>
                <div class="section-content">
                    ${this.renderPerson(this.sidebarData.director)}
                </div>
            </div>

            <div class="sidebar-section">
                <div class="section-header">
                    <h3 class="section-title">Music</h3>
                </div>
                <div class="section-content">
                    ${this.renderPerson(this.sidebarData.music)}
                </div>
            </div>
        `;
        this.container.innerHTML = sidebarHTML;
    }

    renderRating(rating) {
        return `
            <div class="rating-item">
                <div class="rating-header">
                    <span class="rating-name">${rating.name}</span>
                </div>
                <div class="rating-content">
                    <div class="stars">
                        ${this.renderStars(rating.stars)}
                    </div>
                    <span class="rating-value">${rating.rating}</span>
                </div>
            </div>
        `;
    }

    renderStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        let starsHTML = '';

        // Полные звезды
        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<svg class="star filled" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L10.09 5.26L15 6L11.5 9.74L12.18 15L8 12.27L3.82 15L4.5 9.74L1 6L5.91 5.26L8 1Z" fill="#E50000"/></svg>';
        }

        // Полузвезда
        if (hasHalfStar) {
            starsHTML += '<svg class="star half" width="16" height="16" viewBox="0 0 16 16" fill="none"><defs><linearGradient id="half"><stop offset="50%" stop-color="#E50000"/><stop offset="50%" stop-color="#404040"/></linearGradient></defs><path d="M8 1L10.09 5.26L15 6L11.5 9.74L12.18 15L8 12.27L3.82 15L4.5 9.74L1 6L5.91 5.26L8 1Z" fill="url(#half)"/></svg>';
        }

        // Пустые звезды
        for (let i = 0; i < emptyStars; i++) {
            starsHTML += '<svg class="star empty" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L10.09 5.26L15 6L11.5 9.74L12.18 15L8 12.27L3.82 15L4.5 9.74L1 6L5.91 5.26L8 1Z" fill="#404040"/></svg>';
        }

        return starsHTML;
    }

    renderPerson(person) {
        return `
            <div class="person-card">
                <div class="person-avatar">
                    <img src="${person.avatar}" alt="${person.name}" width="60" height="60" loading="lazy">
                </div>
                <div class="person-info">
                    <h4 class="person-name">${person.name}</h4>
                    <span class="person-country">From ${person.country}</span>
                </div>
            </div>
        `;
    }

    bindEvents() {
        // Обработчик для чипов (языки и жанры)
        this.container.addEventListener('keydown', (event) => {
            if (event.target.classList.contains('chip') && (event.key === 'Enter' || event.key === ' ')) {
                event.preventDefault();
                event.target.click();
            }
        });

        // Hover эффекты для чипов
        this.container.addEventListener('mouseenter', (event) => {
            if (event.target.classList.contains('chip')) {
                event.target.classList.add('hovered');
            }
        }, true);

        this.container.addEventListener('mouseleave', (event) => {
            if (event.target.classList.contains('chip')) {
                event.target.classList.remove('hovered');
            }
        }, true);
    }
}
