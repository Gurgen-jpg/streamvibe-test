export class PricingComponent {

    constructor(container) {
        this.container = container;
        this.currentBreakpoint = this.getCurrentBreakpoint();
        this.pricingData = this.getPricingData();
        this.init();
    }

    getPricingData() {
        return {
            title: "Compare our plans and find the right one for you",
            subtitle: "StreamVibe offers three different plans to fit your needs: Basic, Standard, and Premium. Compare the features of each plan and choose the one that's right for you.",
            plans: [
                {
                    id: 'basic',
                    name: 'Basic',
                    popular: false
                },
                {
                    id: 'standard',
                    name: 'Standard',
                    popular: true
                },
                {
                    id: 'premium',
                    name: 'Premium',
                    popular: false
                }
            ],
            features: [
                {
                    name: 'Price',
                    values: {
                        basic: '$9.99/Month',
                        standard: '$12.99/Month',
                        premium: '$14.99/Month'
                    }
                },
                {
                    name: 'Content',
                    values: {
                        basic: 'Access to a wide selection of movies and shows, including some new releases',
                        standard: 'Access to a wider selection of movies and shows, including most new releases and exclusive content',
                        premium: 'Access to a widest selection of movies and shows, including all new releases and Offline Viewing'
                    }
                },
                {
                    name: 'Devices',
                    values: {
                        basic: 'Watch on one device simultaneously',
                        standard: 'Watch on Two device simultaneously',
                        premium: 'Watch on Four device simultaneously'
                    }
                },
                {
                    name: 'Free Trail',
                    values: {
                        basic: '7 Days',
                        standard: '7 Days',
                        premium: '7 Days'
                    }
                },
                {
                    name: 'Cancel Anytime',
                    values: {
                        basic: 'Yes',
                        standard: 'Yes',
                        premium: 'Yes'
                    }
                },
                {
                    name: 'HDR',
                    values: {
                        basic: 'No',
                        standard: 'Yes',
                        premium: 'Yes'
                    }
                },
                {
                    name: 'Dolby Atmos',
                    values: {
                        basic: 'No',
                        standard: 'Yes',
                        premium: 'Yes'
                    }
                },
                {
                    name: 'Ad - Free',
                    values: {
                        basic: 'No',
                        standard: 'Yes',
                        premium: 'Yes'
                    }
                },
                {
                    name: 'Offline Viewing',
                    values: {
                        basic: 'No',
                        standard: 'Yes, for select titles',
                        premium: 'Yes, for all titles'
                    }
                },
                {
                    name: 'Family Sharing',
                    values: {
                        basic: 'No',
                        standard: 'Yes, up to 5 family members',
                        premium: 'Yes, up to 6 family members'
                    }
                }
            ]
        };
    }

    init() {
        this.renderPricing();
        this.bindEvents();
    }

    getCurrentBreakpoint() {
        const width = window.innerWidth;
        if (width >= 1280) return 'desktop';
        if (width >= 768) return 'laptop';
        return 'mobile';
    }

    renderPricing() {
        const headerHTML = `
            <h2 class="pricing-title">${this.pricingData.title}</h2>
            <p class="pricing-subtitle">${this.pricingData.subtitle}</p>
        `;

        if (this.currentBreakpoint === 'mobile') {
            this.container.innerHTML = headerHTML + this.renderMobileCards();
        } else {
            this.container.innerHTML = headerHTML + this.renderDesktopTable();
        }
    }

    renderDesktopTable() {
        return `
            <div class="pricing-table-wrapper">
                <table class="pricing-table" role="table">
                    <thead>
                        <tr class="table-header-row">
                            <th class="feature-header">Features</th>
                            ${this.pricingData.plans.map(plan => `
                                <th class="plan-header ${plan.popular ? 'plan-header--popular' : ''}">
                                    <span>${plan.name} </span>
                                    ${plan.popular ? '<span class="popular-badge">Popular</span>' : ''}
                                </th>
                            `).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${this.pricingData.features.map(feature => `
                            <tr class="table-row">
                                <td class="feature-name">${feature.name}</td>
                                ${this.pricingData.plans.map(plan => `
                                    <td class="feature-value ${plan.popular ? 'feature-value--popular' : ''}">
                                        ${feature.values[plan.id]}
                                    </td>
                                `).join('')}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderMobileCards() {
        return `
        <div class="mobile-plan-selector">
            ${this.pricingData.plans.map(plan => `
                <button 
                    class="mobile-plan-button ${plan.id === 'standard' ? 'mobile-plan-button--active' : ''} ${plan.popular ? 'mobile-plan-button--popular' : ''}" 
                    data-plan="${plan.id}"
                >
                    ${plan.name}
                </button>
            `).join('')}
        </div>
        <div class="mobile-pricing-cards">
            ${this.pricingData.plans.map(plan => this.renderMobileCard(plan)).join('')}
        </div>
    `;
    }

    renderMobileCard(plan) {
        const isActive = plan.id === 'standard'; // По умолчанию активен Standard

        return `
        <div class="mobile-pricing-card ${isActive ? 'mobile-pricing-card--active' : ''} ${plan.popular ? 'mobile-pricing-card--popular' : ''}" data-plan="${plan.id}">
            <div class="mobile-card-main">
                <div class="mobile-card-price">
                    <span class="mobile-price-label">Price</span>
                    <span class="mobile-price-value">${this.pricingData.features.find(f => f.name === 'Price').values[plan.id]}</span>
                </div>
                <div class="mobile-card-trial">
                    <span class="mobile-trial-label">Free Trail</span>
                    <span class="mobile-trial-value">${this.pricingData.features.find(f => f.name === 'Free Trail').values[plan.id]}</span>
                </div>
            </div>
            <div class="mobile-features-list">
                ${this.pricingData.features.filter(feature => !['Price', 'Free Trail'].includes(feature.name)).map(feature => `
                    <div class="mobile-feature-item">
                        <span class="mobile-feature-name">${feature.name}</span>
                        <span class="mobile-feature-value">${feature.values[plan.id]}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    }

    bindEvents() {
        window.addEventListener('resize', this.debounce(() => {
            this.handleResize();
        }, 250));

        // Обработчик переключения планов на мобильном
        this.container.addEventListener('click', (event) => {
            if (event.target.classList.contains('mobile-plan-button')) {
                const selectedPlan = event.target.dataset.plan;
                this.switchMobilePlan(selectedPlan);
            }
        });

        window.addEventListener('resize', this.debounce(() => {
            this.handleResize();
        }, 250));
    }

    switchMobilePlan(planId) {
        // Обновляем активные кнопки
        const buttons = this.container.querySelectorAll('.mobile-plan-button');
        buttons.forEach(button => {
            button.classList.toggle('mobile-plan-button--active', button.dataset.plan === planId);
        });

        // Обновляем активные карточки
        const cards = this.container.querySelectorAll('.mobile-pricing-card');
        cards.forEach(card => {
            card.classList.toggle('mobile-pricing-card--active', card.dataset.plan === planId);
        });
    }



    handleResize() {
        const newBreakpoint = this.getCurrentBreakpoint();
        if (newBreakpoint !== this.currentBreakpoint) {
            this.currentBreakpoint = newBreakpoint;
            this.renderPricing();
        }
    }



    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}
