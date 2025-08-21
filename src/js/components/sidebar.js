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
                avatar: "./src/assets/images/sidebar/director.png"
            },
            music: {
                name: "Kyle Dixon",
                country: "USA",
                avatar: "./src/assets/images/sidebar/music.png"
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
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.75 1.5V3.75M15.25 1.5V3.75M1 17.25V6C1 4.75736 2.00736 3.75 3.25 3.75H16.75C17.9926 3.75 19 4.75736 19 6V17.25M1 17.25C1 18.4926 2.00736 19.5 3.25 19.5H16.75C17.9926 19.5 19 18.4926 19 17.25M1 17.25V9.75C1 8.50736 2.00736 7.5 3.25 7.5H16.75C17.9926 7.5 19 8.50736 19 9.75V17.25" stroke="#999999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
<!--                    <svg class="section-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">-->
<!--                        <path d="M6 2V6M14 2V6M3 10H17M5 4H15C16.1046 4 17 4.89543 17 6V16C17 17.1046 16.1046 18 15 18H5C3.89543 18 3 17.1046 3 16V6C3 4.89543 3.89543 4 5 4Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>-->
<!--                    </svg>-->
                    <h3 class="section-title">Released Year</h3>
                </div>
                <div class="section-content">
                    <span class="release-year">${this.sidebarData.releasedYear}</span>
                </div>
            </div>

            <div class="sidebar-section">
                <div class="section-header">
                    <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.5 19.5L13.75 8.25L19 19.5M10 16.5H17.5M1 4.12136C2.96557 3.87626 4.96804 3.75 7 3.75M7 3.75C8.12081 3.75 9.23265 3.78841 10.3343 3.864M7 3.75V1.5M10.3343 3.864C9.17633 9.15781 5.68868 13.5801 1 16.0023M10.3343 3.864C11.2298 3.92545 12.1186 4.01146 13 4.12136M8.41128 12.6162C6.78554 10.9619 5.47704 8.99491 4.58432 6.81366" stroke="#999999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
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
                   <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.48073 1.9987C9.67288 1.53673 10.3273 1.53673 10.5195 1.9987L12.6454 7.11016C12.7264 7.30492 12.9096 7.43799 13.1199 7.45485L18.6381 7.89724C19.1369 7.93722 19.3391 8.55963 18.9591 8.88514L14.7548 12.4866C14.5946 12.6238 14.5246 12.8391 14.5736 13.0443L15.858 18.4292C15.9741 18.9159 15.4447 19.3005 15.0177 19.0397L10.2933 16.1541C10.1133 16.0441 9.88691 16.0441 9.7069 16.1541L4.98251 19.0397C4.55551 19.3005 4.02606 18.9159 4.14215 18.4292L5.42664 13.0443C5.47558 12.8391 5.40562 12.6238 5.24543 12.4866L1.04111 8.88514C0.661119 8.55964 0.863352 7.93722 1.36209 7.89724L6.88034 7.45485C7.0906 7.43799 7.27375 7.30492 7.35476 7.11016L9.48073 1.9987Z" stroke="#999999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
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
                    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 3.5C0.75 2.25736 1.75736 1.25 3 1.25H5.25C6.49264 1.25 7.5 2.25736 7.5 3.5V5.75C7.5 6.99264 6.49264 8 5.25 8H3C1.75736 8 0.75 6.99264 0.75 5.75V3.5Z" stroke="#999999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M0.75 13.25C0.75 12.0074 1.75736 11 3 11H5.25C6.49264 11 7.5 12.0074 7.5 13.25V15.5C7.5 16.7426 6.49264 17.75 5.25 17.75H3C1.75736 17.75 0.75 16.7426 0.75 15.5V13.25Z" stroke="#999999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10.5 3.5C10.5 2.25736 11.5074 1.25 12.75 1.25H15C16.2426 1.25 17.25 2.25736 17.25 3.5V5.75C17.25 6.99264 16.2426 8 15 8H12.75C11.5074 8 10.5 6.99264 10.5 5.75V3.5Z" stroke="#999999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10.5 13.25C10.5 12.0074 11.5074 11 12.75 11H15C16.2426 11 17.25 12.0074 17.25 13.25V15.5C17.25 16.7426 16.2426 17.75 15 17.75H12.75C11.5074 17.75 10.5 16.7426 10.5 15.5V13.25Z" stroke="#999999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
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
