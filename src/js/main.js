// Импорт компонентов
import { AccordionComponent } from './components/accordion.js';
import { PricingComponent } from './components/pricing.js';
import {SidebarComponent} from "./components/sidebar.js";

// Инициализация приложения
class StreamVibeApp {
    constructor() {
        this.accordion = null;
        this.pricing = null;
        this.init();
    }

    init() {
        // Ждем загрузки DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initComponents());
        } else {
            this.initComponents();
        }

        // Обработка изменения размера окна
        window.addEventListener('resize', this.handleResize.bind(this));
    }

    initComponents() {
        // Инициализация аккордеона
        const accordionContainer = document.querySelector('.seasons-accordion');
        if (accordionContainer) {
            this.accordion = new AccordionComponent(accordionContainer);
        }

        // Инициализация бокового меню с метадатой
        const sidebarContainer = document.querySelector('.metadata-sidebar');
        if (sidebarContainer) {
            this.sidebar = new SidebarComponent(sidebarContainer);
        }

        // Инициализация таблицы тарифов
        const pricingContainer = document.querySelector('.pricing-table-wrapper');
        if (pricingContainer) {
            this.pricing = new PricingComponent(pricingContainer);
        }
    }

    handleResize() {
        // Обработка изменения размеров экрана
        if (this.pricing) {
            this.pricing.handleResize();
        }
    }
}

// Запуск приложения
new StreamVibeApp();
