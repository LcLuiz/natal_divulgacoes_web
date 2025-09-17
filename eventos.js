// Funcionalidades para a página de eventos
let currentPage = 1;
let totalPages = 3;
let allEvents = [];
let filteredEvents = [];

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    loadEvents();
    setupEventListeners();
});

function setupEventListeners() {
    // Filtros
    document.getElementById('search-input').addEventListener('input', debounce(applyFilters, 300));
    document.getElementById('category-select').addEventListener('change', applyFilters);
    document.getElementById('date-from').addEventListener('change', applyFilters);
    document.getElementById('date-to').addEventListener('change', applyFilters);
    document.getElementById('radius-select').addEventListener('change', applyFilters);
}

function loadEvents() {
    // Simular carregamento de eventos
    allEvents = [
        {
            id: 'festival-musica',
            title: 'Festival de Música de Natal',
            category: 'musica',
            date: '2025-02-15',
            time: '19:00',
            location: 'Arena das Dunas - Lagoa Nova',
            description: 'Grande festival com artistas locais e nacionais. Uma noite inesquecível de música...'
        },
        {
            id: 'expo-arte',
            title: 'Exposição de Arte Moderna',
            category: 'cultura',
            date: '2025-02-20',
            time: '14:00',
            location: 'Centro Cultural - Centro',
            description: 'Exposição com obras de artistas contemporâneos do Rio Grande do Norte...'
        },
        {
            id: 'campeonato-surf',
            title: 'Campeonato de Surf',
            category: 'esportes',
            date: '2025-02-25',
            time: '08:00',
            location: 'Praia de Ponta Negra',
            description: 'Campeonato estadual de surf com atletas de todo o RN...'
        },
        {
            id: 'show-forro',
            title: 'Show de Forró Tradicional',
            category: 'musica',
            date: '2025-02-28',
            time: '20:00',
            location: 'Centro de Convenções - Tirol',
            description: 'Noite especial com os melhores grupos de forró da região...'
        },
        {
            id: 'festival-teatro',
            title: 'Festival de Teatro',
            category: 'cultura',
            date: '2025-03-05',
            time: '18:00',
            location: 'Teatro Alberto Maranhão - Ribeira',
            description: 'Festival com peças teatrais de grupos locais e convidados...'
        },
        {
            id: 'corrida-noturna',
            title: 'Corrida Noturna de Natal',
            category: 'esportes',
            date: '2025-03-10',
            time: '19:00',
            location: 'Via Costeira',
            description: 'Corrida de 5km e 10km pela Via Costeira com vista para o mar...'
        }
    ];
    
    filteredEvents = [...allEvents];
    renderEvents();
}

function applyFilters() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-select').value;
    const dateFrom = document.getElementById('date-from').value;
    const dateTo = document.getElementById('date-to').value;
    
    filteredEvents = allEvents.filter(event => {
        // Filtro de busca
        const matchesSearch = !searchTerm || 
            event.title.toLowerCase().includes(searchTerm) ||
            event.location.toLowerCase().includes(searchTerm) ||
            event.description.toLowerCase().includes(searchTerm);
        
        // Filtro de categoria
        const matchesCategory = category === 'all' || event.category === category;
        
        // Filtro de data
        const eventDate = new Date(event.date);
        const fromDate = dateFrom ? new Date(dateFrom) : null;
        const toDate = dateTo ? new Date(dateTo) : null;
        
        const matchesDateFrom = !fromDate || eventDate >= fromDate;
        const matchesDateTo = !toDate || eventDate <= toDate;
        
        return matchesSearch && matchesCategory && matchesDateFrom && matchesDateTo;
    });
    
    currentPage = 1;
    renderEvents();
    updatePagination();
    
    // Animação de filtro aplicado
    showFilterFeedback();
}

function clearFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('category-select').value = 'all';
    document.getElementById('date-from').value = '';
    document.getElementById('date-to').value = '';
    document.getElementById('radius-select').value = '25';
    
    filteredEvents = [...allEvents];
    currentPage = 1;
    renderEvents();
    updatePagination();
    
    showMessage('Filtros limpos!', 'success');
}

function renderEvents() {
    const container = document.getElementById('events-container');
    const eventsPerPage = 6;
    const startIndex = (currentPage - 1) * eventsPerPage;
    const endIndex = startIndex + eventsPerPage;
    const eventsToShow = filteredEvents.slice(startIndex, endIndex);
    
    if (eventsToShow.length === 0) {
        container.innerHTML = `
            <div class="no-events">
                <h3>Nenhum evento encontrado</h3>
                <p>Tente ajustar os filtros para encontrar eventos.</p>
                <button onclick="clearFilters()" class="btn-primary">Limpar Filtros</button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = eventsToShow.map(event => `
        <div class="event-card" data-category="${event.category}">
            <div class="event-image">
                <div class="category-tag ${event.category}">${getCategoryName(event.category)}</div>
            </div>
            <div class="event-content">
                <h3>${event.title}</h3>
                <p class="event-date">📅 ${formatDate(event.date)} - ${event.time}</p>
                <p class="event-location">📍 ${event.location}</p>
                <p class="event-description">${event.description}</p>
                <div class="event-actions">
                    <button onclick="viewEventDetails('${event.id}')" class="btn-primary">Ver Detalhes</button>
                    <button onclick="saveEvent('${event.id}')" class="btn-secondary">💾 Salvar</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Animar entrada dos cards
    const cards = container.querySelectorAll('.event-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function getCategoryName(category) {
    const names = {
        'musica': 'Música',
        'cultura': 'Cultura',
        'esportes': 'Esportes'
    };
    return names[category] || category;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
}

function viewEventDetails(eventId) {
    // Simular navegação para página de detalhes
    showMessage('Redirecionando para detalhes do evento...', 'info');
    setTimeout(() => {
        window.location.href = 'evento-detalhes.html';
    }, 1000);
}

function saveEvent(eventId) {
    const event = allEvents.find(e => e.id === eventId);
    if (event) {
        // Simular salvamento
        showMessage(`Evento "${event.title}" salvo com sucesso!`, 'success');
        
        // Adicionar efeito visual no botão
        const button = event.target || document.querySelector(`[onclick="saveEvent('${eventId}')"]`);
        if (button) {
            button.innerHTML = '✅ Salvo';
            button.disabled = true;
            setTimeout(() => {
                button.innerHTML = '💾 Salvar';
                button.disabled = false;
            }, 2000);
        }
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderEvents();
        updatePagination();
        scrollToTop();
    }
}

function nextPage() {
    const eventsPerPage = 6;
    const maxPages = Math.ceil(filteredEvents.length / eventsPerPage);
    if (currentPage < maxPages) {
        currentPage++;
        renderEvents();
        updatePagination();
        scrollToTop();
    }
}

function updatePagination() {
    const eventsPerPage = 6;
    const maxPages = Math.ceil(filteredEvents.length / eventsPerPage);
    
    document.getElementById('prev-btn').disabled = currentPage === 1;
    document.getElementById('next-btn').disabled = currentPage === maxPages;
    document.getElementById('page-info').textContent = `Página ${currentPage} de ${maxPages}`;
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function showFilterFeedback() {
    const count = filteredEvents.length;
    const message = count === 1 ? 
        `${count} evento encontrado` : 
        `${count} eventos encontrados`;
    
    showMessage(message, 'info');
}

function showMessage(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Cores por tipo
    const colors = {
        'success': '#28A745',
        'error': '#DC3545',
        'warning': '#FFC107',
        'info': '#6A0DAD'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function toggleLogin() {
    showMessage('Funcionalidade de login em desenvolvimento', 'info');
}

// Utility function para debounce
function debounce(func, wait) {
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

// Adicionar estilos para notificações e estados especiais
const additionalStyles = `
    .no-events {
        grid-column: 1 / -1;
        text-align: center;
        padding: 60px 20px;
        background-color: #1A1A1A;
        border: 1px solid #6A0DAD;
        border-radius: 8px;
        color: #CCCCCC;
    }
    
    .no-events h3 {
        color: #6A0DAD;
        margin-bottom: 15px;
    }
    
    .no-events p {
        margin-bottom: 20px;
    }
    
    .notification {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }
    
    .event-card {
        cursor: pointer;
    }
    
    .event-card:hover .event-content h3 {
        color: #8A2BE2;
    }
`;

// Adicionar estilos ao documento
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

