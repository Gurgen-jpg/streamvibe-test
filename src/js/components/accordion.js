export class AccordionComponent {
    constructor(container) {
        this.container = container;
        this.seasonsData = this.getSeasonsData();
        this.openSeasons = new Set(['season-01']); // Первый сезон открыт по умолчанию
        this.init();
    }

    getSeasonsData() {
        return [
            {
                id: 'season-01',
                title: 'Season 01',
                episodeCount: 9,
                episodes: [
                    {
                        number: '01',
                        title: 'Chapter One : The Vanishing of Will Byers',
                        duration: '49 min',
                        description: 'On his way from a friend\'s house, young Will sees something terrifying. Nearby, a sinister secret lurks in the depths of a government lab.',
                        poster: './src/assets/images/season2/chapter1.png'
                    },
                    {
                        number: '02',
                        title: 'Chapter Two: The Weirdo on Maple Street',
                        duration: '56 min',
                        description: 'Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.',
                        poster: './src/assets/images/season2/chapter2.png'
                    },
                    {
                        number: '03',
                        title: 'Chapter Three: Holly, Jolly',
                        duration: '52 min',
                        description: 'An increasingly concerned Nancy looks for Barb and finds out what Jonathan\'s been up to. Joyce is convinced Will is trying to talk to her.',
                        poster: './src/assets/images/season2/chapter3.png'
                    },
                    {
                        number: '04',
                        title: 'Chapter Four: The Body',
                        duration: '51 min',
                        description: 'Refusing to believe Will is dead, Joyce tries to connect with her son. The boys give Eleven a makeover.',
                        poster: './src/assets/images/season2/chapter4.png'
                    },
                    {
                        number: '05',
                        title: 'Chapter Five: The Flea and the Acrobat',
                        duration: '53 min',
                        description: 'Hopper breaks into the lab while Nancy and Jonathan confront the force that took Will. The boys ask Mr. Clarke how to travel to another dimension.',
                        poster: './src/assets/images/season2/chapter5.png'
                    }
                ]
            },
            {
                id: 'season-02',
                title: 'Season 02',
                episodeCount: 5,
                episodes: [
                    // Добавьте эпизоды второго сезона по аналогии
                ]
            },
            {
                id: 'season-03',
                title: 'Season 03',
                episodeCount: 7,
                episodes: [
                    // Добавьте эпизоды третьего сезона по аналогии
                ]
            }
        ];
    }

    init() {
        this.renderAccordion();
        this.bindEvents();
    }

    renderAccordion() {
        const accordionHTML = `
            <div class="seasons-header">
                <h2 class="seasons-title">Seasons and Episodes</h2>
            </div>
            <div class="accordion" role="region" aria-label="Seasons and Episodes">
                ${this.seasonsData.map(season => this.renderSeason(season)).join('')}
            </div>
        `;
        this.container.innerHTML = accordionHTML;
    }

    renderSeason(season) {
        const isOpen = this.openSeasons.has(season.id);
        return `
            <div class="accordion-item" data-season-id="${season.id}">
                <button 
                    class="accordion-header" 
                    aria-expanded="${isOpen}"
                    aria-controls="${season.id}-content"
                    id="${season.id}-header"
                >
                    <div class="season-info">
                        <span class="season-title">${season.title}</span>
                        <span class="season-episodes">${season.episodeCount} Episodes</span>
                    </div>accordion-icon
                    <svg class="accordion-icon" width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.5" y="0.5" width="51" height="51" rx="25.5" fill="#141414"/>
<rect x="0.5" y="0.5" width="51" height="51" rx="25.5" stroke="#262626"/>
<path d="M26 33.5L26 18.5M26 18.5L19.25 25.25M26 18.5L32.75 25.25" stroke="#999999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                </button>
                <div 
                    class="accordion-content" 
                    id="${season.id}-content"
                    role="region"
                    aria-labelledby="${season.id}-header"
                    aria-hidden="${!isOpen}"
                >
                    <div class="episodes-list">
                        ${season.episodes.map(episode => this.renderEpisode(episode)).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    renderEpisode(episode) {
        return `
        <article class="episode-item">
            
            <div class="episode-info">
                        <div class="episode-number">${episode.number}</div>

            <div class="episode-poster">
                <img
                    src="${episode.poster}"
                    alt="${episode.title}"
                    width="180"
                    height="101"
                    loading="lazy"
                >
                <button class="play-button" aria-label="Play ${episode.title}">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                    </svg>
                </button>
            </div>
            </div>

            <div class="episode-content">
                <div class="episode-details">
                    <div class="episode-header">
                        <h3 class="episode-title">${episode.title}</h3>
                        <span class="episode-duration">${episode.duration}</span>
                    </div>
                    <p class="episode-description">${episode.description}</p>
                </div>
            </div>
        </article>
    `;
    }

    // renderEpisode(episode) {
    //     return `
    //     <article class="episode-item">
    //         <div class="episode-number">${episode.number}</div>
    //         <div class="episode-poster">
    //             <img
    //                 src="${episode.poster}"
    //                 alt="${episode.title}"
    //                 width="180"
    //                 height="101"
    //                 loading="lazy"
    //             >
    //             <button class="play-button" aria-label="Play ${episode.title}">
    //                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    //                     <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
    //                 </svg>
    //             </button>
    //         </div>
    //         <div class="episode-info">
    //             <div class="episode-header">
    //                 <h3 class="episode-title">${episode.title}</h3>
    //                 <span class="episode-duration">${episode.duration}</span>
    //             </div>
    //             <p class="episode-description">${episode.description}</p>
    //         </div>
    //     </article>
    // `;
    // }


    // renderEpisode(episode) {
    //     return `
    //     <article class="episode-item">
    //         <div class="episode-number">${episode.number}</div>
    //         <div class="episode-poster">
    //             <img
    //                 src="${episode.poster}"
    //                 alt="${episode.title}"
    //                 width="180"
    //                 height="101"
    //                 loading="lazy"
    //             >
    //             <button class="play-button" aria-label="Play ${episode.title}">
    //                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    //                     <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
    //                 </svg>
    //             </button>
    //         </div>
    //         <div class="episode-info">
    //             <div class="episode-header">
    //                 <h3 class="episode-title">${episode.title}</h3>
    //                 <span class="episode-duration">${episode.duration}</span>
    //             </div>
    //             <p class="episode-description">${episode.description}</p>
    //         </div>
    //     </article>
    // `;
    // }

    // renderEpisode(episode) {
    //     return `
    //         <article class="episode-item">
    //             <div class="episode-number">${episode.number}</div>
    //             <div class="episode-poster">
    //                 <img
    //                     src="${episode.poster}"
    //                     alt="${episode.title}"
    //                     width="180"
    //                     height="101"
    //                     loading="lazy"
    //                 >
    //                 <button class="play-button" aria-label="Play ${episode.title}">
    //                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    //                         <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
    //                     </svg>
    //                 </button>
    //             </div>
    //             <div class="episode-info">
    //                 <h3 class="episode-title">${episode.title}</h3>
    //                 <p class="episode-description">${episode.description}</p>
    //                 <span class="episode-duration">${episode.duration}</span>
    //             </div>
    //         </article>
    //     `;
    // }

    bindEvents() {
        this.container.addEventListener('click', this.handleClick.bind(this));
        this.container.addEventListener('keydown', this.handleKeydown.bind(this));
    }

    handleClick(event) {
        const header = event.target.closest('.accordion-header');
        if (header) {
            const seasonId = header.closest('.accordion-item').dataset.seasonId;
            this.toggleSeason(seasonId);
        }
    }

    handleKeydown(event) {
        const header = event.target.closest('.accordion-header');
        if (header && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            const seasonId = header.closest('.accordion-item').dataset.seasonId;
            this.toggleSeason(seasonId);
        }
    }

    toggleSeason(seasonId) {
        const item = this.container.querySelector(`[data-season-id="${seasonId}"]`);
        const header = item.querySelector('.accordion-header');
        const content = item.querySelector('.accordion-content');
        const isOpen = this.openSeasons.has(seasonId);

        if (isOpen) {
            this.closeSeason(seasonId, header, content);
        } else {
            this.openSeason(seasonId, header, content);
        }
    }

    openSeason(seasonId, header, content) {
        this.openSeasons.add(seasonId);
        header.setAttribute('aria-expanded', 'true');
        content.setAttribute('aria-hidden', 'false');
        content.style.maxHeight = content.scrollHeight + 'px';
        header.closest('.accordion-item').classList.add('is-open');
    }

    closeSeason(seasonId, header, content) {
        this.openSeasons.delete(seasonId);
        header.setAttribute('aria-expanded', 'false');
        content.setAttribute('aria-hidden', 'true');
        content.style.maxHeight = '0';
        header.closest('.accordion-item').classList.remove('is-open');
    }
}
