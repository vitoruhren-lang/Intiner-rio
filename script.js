// Inicializa os ícones da biblioteca Lucide Icons (caso configurados no HTML)
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

/**
 * Alterna dinamicamente entre as abas e atualiza a interface de usuário.
 * @param {string} tabId - O ID do container de conteúdo a ser exibido.
 * @param {HTMLElement} element - O botão que foi clicado.
 */
function switchTab(tabId, element) {
    // Esconde todos os blocos de conteúdo das abas
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });

    // Desativa todos os botões de navegação
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Ativa a aba e o botão selecionados
    const selectedTab = document.getElementById(tabId);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    if (element) {
        element.classList.add('active');
    }

    // Rolagem suave para manter o foco visual no conteúdo
    window.scrollTo({
        top: document.querySelector('main').offsetTop - 80,
        behavior: 'smooth'
    });
}