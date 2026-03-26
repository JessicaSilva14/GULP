(function() {
    'use strict';

    // 1. Seleção de Elementos (Cache do DOM)
    const forms = document.querySelectorAll('[data-form]');
    const btnMenu = document.querySelector('#btn-menu');

    // 2. Funções Principais
    const init = () => {
        console.log("Scripts carregados e protegidos pelo escopo local.");
        setupEventListeners();
        checkLMSIntegration(); // Exemplo de função para seus projetos atuais
    };

    const setupEventListeners = () => {
        if (btnMenu) {
            btnMenu.addEventListener('click', toggleMenu);
        }

        forms.forEach(form => {
            form.addEventListener('submit', handleFormSubmit);
        });
    };

    // 3. Lógica de Negócio
    const toggleMenu = (e) => {
        const menu = document.querySelector('.nav-menu');
        menu.classList.toggle('is-active');
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        console.log("Formulário validado e enviado!");
    };

    const checkLMSIntegration = () => {
        // Lógica para verificar elementos em Shadow DOM ou Scraping
        const shadowHost = document.querySelector('#lms-root');
        if (shadowHost && shadowHost.shadowRoot) {
            console.log("Integração com LMS detectada via Shadow DOM.");
        }
    };

    // 4. Inicialização
    document.addEventListener('DOMContentLoaded', init);

})();