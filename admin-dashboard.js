// Funcionalidades para o dashboard administrativo
document.addEventListener('DOMContentLoaded', function() {
    loadDashboardData();
    setupEventListeners();
    startRealTimeUpdates();
});

function setupEventListeners() {
    // Ações rápidas
    setupQuickActions();
}

function setupQuickActions() {
    const buttons = {
        'addNewEvent': addNewEvent,
        'sendNotification': sendNotification,
        'exportData': exportData,
        'viewReports': viewReports
    };
    
    Object.keys(buttons).forEach(action => {
        const btn = document.querySelector(`[onclick="${action}()"]`);
        if (btn) {
            btn.addEventListener('click', buttons[action]);
        }
    });
}

function loadDashboardData() {
    // Simular carregamento de dados do dashboard
    const dashboardData = {
        metrics: {
            activeUsers: 1247,
            activeEvents: 156,
            notificationsSent: 15623,
            openRate: 68.5
        },
        engagement: {
            email: 68.5,
            sms: 42.1,
            push: 55.8
        },
        eventsByCategory: {
            musica: 50,
            cultura: 30,
            esportes: 20
        },
        recentActivity: [
            {
                icon: '📅',
                title: 'Novo evento adicionado',
                description: 'Festival de Música de Natal - 15/02/2025',
                time: 'Há 2 horas'
            },
            {
                icon: '👥',
                title: '25 novos usuários registrados',
                description: 'Pico de cadastros após campanha de marketing',
                time: 'Há 4 horas'
            },
            {
                icon: '📧',
                title: 'Campanha de e-mail enviada',
                description: '1,247 e-mails enviados - Taxa de abertura: 72%',
                time: 'Há 6 horas'
            },
            {
                icon: '⚠️',
                title: 'Evento cancelado',
                description: 'Show de Rock - Problemas técnicos no local',
                time: 'Há 8 horas'
            }
        ]
    };
    
    updateDashboardMetrics(dashboardData.metrics);
    updateEngagementChart(dashboardData.engagement);
    updateCategoryChart(dashboardData.eventsByCategory);
    updateRecentActivity(dashboardData.recentActivity);
    
    showMessage('Dashboard carregado com sucesso', 'success');
}

function updateDashboardMetrics(metrics) {
    // Animar contadores
    animateCounter('.metric-card:nth-child(1) .metric-value', 0, metrics.activeUsers, 2000);
    animateCounter('.metric-card:nth-child(2) .metric-value', 0, metrics.activeEvents, 1500);
    animateCounter('.metric-card:nth-child(3) .metric-value', 0, metrics.notificationsSent, 2500);
    animateCounter('.metric-card:nth-child(4) .metric-value', 0, metrics.openRate, 1800, '%');
}

function animateCounter(selector, start, end, duration, suffix = '') {
    const element = document.querySelector(selector);
    if (!element) return;
    
    const startTime = performance.now();
    const isDecimal = end % 1 !== 0;
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = start + (end - start) * easeOut;
        
        if (isDecimal) {
            element.textContent = current.toFixed(1) + suffix;
        } else {
            element.textContent = Math.floor(current).toLocaleString('pt-BR') + suffix;
        }
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

function updateEngagementChart(engagement) {
    // Atualizar alturas das barras com animação
    const bars = document.querySelectorAll('.chart-bars .bar');
    const values = [engagement.email, engagement.sms, engagement.push];
    
    bars.forEach((bar, index) => {
        const height = values[index];
        setTimeout(() => {
            bar.style.height = `${height}%`;
            bar.querySelector('.bar-value').textContent = `${height}%`;
        }, index * 200);
    });
}

function updateCategoryChart(categories) {
    // Simular atualização do gráfico de pizza
    const pieChart = document.querySelector('.pie-chart');
    if (pieChart) {
        // Adicionar animação de rotação
        pieChart.style.animation = 'spin 2s ease-in-out';
    }
}

function updateRecentActivity(activities) {
    const activityList = document.querySelector('.activity-list');
    if (!activityList) return;
    
    // Limpar atividades existentes
    activityList.innerHTML = '';
    
    // Adicionar novas atividades com animação
    activities.forEach((activity, index) => {
        const activityElement = createActivityElement(activity);
        activityElement.style.opacity = '0';
        activityElement.style.transform = 'translateX(-20px)';
        
        activityList.appendChild(activityElement);
        
        setTimeout(() => {
            activityElement.style.transition = 'all 0.5s ease';
            activityElement.style.opacity = '1';
            activityElement.style.transform = 'translateX(0)';
        }, index * 100);
    });
}

function createActivityElement(activity) {
    const div = document.createElement('div');
    div.className = 'activity-item';
    div.innerHTML = `
        <div class="activity-icon">${activity.icon}</div>
        <div class="activity-content">
            <strong>${activity.title}</strong>
            <p>${activity.description}</p>
            <span class="activity-time">${activity.time}</span>
        </div>
    `;
    return div;
}

function addNewEvent() {
    const button = event.target;
    const originalText = button.innerHTML;
    
    button.innerHTML = '⏳ Redirecionando...';
    button.disabled = true;
    
    showMessage('Redirecionando para criação de evento...', 'info');
    
    setTimeout(() => {
        window.location.href = 'admin-eventos.html';
    }, 1000);
}

function sendNotification() {
    const button = event.target;
    const originalText = button.innerHTML;
    
    button.innerHTML = '📤 Enviando...';
    button.disabled = true;
    
    // Simular envio de notificação
    setTimeout(() => {
        const notificationsSent = Math.floor(Math.random() * 500) + 800;
        
        button.innerHTML = '✅ Enviado!';
        showMessage(`Notificação enviada para ${notificationsSent} usuários!`, 'success');
        
        // Atualizar métrica de notificações
        const currentNotifications = parseInt(document.querySelector('.metric-card:nth-child(3) .metric-value').textContent.replace(/\D/g, ''));
        animateCounter('.metric-card:nth-child(3) .metric-value', currentNotifications, currentNotifications + notificationsSent, 1500);
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    }, 2000);
}

function exportData() {
    const button = event.target;
    const originalText = button.innerHTML;
    
    button.innerHTML = '📊 Preparando...';
    button.disabled = true;
    
    // Simular preparação dos dados
    setTimeout(() => {
        const reportData = {
            generatedAt: new Date().toISOString(),
            period: 'last_30_days',
            metrics: {
                totalUsers: 1247,
                activeUsers: 980,
                totalEvents: 156,
                notificationsSent: 15623,
                engagementRates: {
                    email: 68.5,
                    sms: 42.1,
                    push: 55.8
                }
            },
            topEvents: [
                'Festival de Música de Natal',
                'Exposição de Arte Moderna',
                'Campeonato de Surf'
            ]
        };
        
        // Criar e baixar arquivo CSV
        const csvContent = generateCSVReport(reportData);
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `relatorio-natal-divulgacoes-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        button.innerHTML = '✅ Exportado!';
        showMessage('Relatório exportado com sucesso!', 'success');
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    }, 1500);
}

function generateCSVReport(data) {
    const csv = [
        'Relatório Natal Divulgações',
        `Gerado em: ${new Date(data.generatedAt).toLocaleString('pt-BR')}`,
        `Período: ${data.period}`,
        '',
        'Métricas Principais',
        'Métrica,Valor',
        `Total de Usuários,${data.metrics.totalUsers}`,
        `Usuários Ativos,${data.metrics.activeUsers}`,
        `Total de Eventos,${data.metrics.totalEvents}`,
        `Notificações Enviadas,${data.metrics.notificationsSent}`,
        '',
        'Taxa de Engajamento por Canal',
        'Canal,Taxa (%)',
        `E-mail,${data.metrics.engagementRates.email}`,
        `SMS,${data.metrics.engagementRates.sms}`,
        `Push,${data.metrics.engagementRates.push}`,
        '',
        'Eventos Mais Populares',
        'Posição,Nome do Evento',
        ...data.topEvents.map((event, index) => `${index + 1},${event}`)
    ];
    
    return csv.join('\n');
}

function viewReports() {
    const button = event.target;
    const originalText = button.innerHTML;
    
    button.innerHTML = '📈 Carregando...';
    button.disabled = true;
    
    showMessage('Redirecionando para relatórios detalhados...', 'info');
    
    setTimeout(() => {
        window.location.href = 'admin-metricas.html';
    }, 1000);
}

function startRealTimeUpdates() {
    // Simular atualizações em tempo real
    setInterval(() => {
        updateRealTimeMetrics();
    }, 30000); // Atualizar a cada 30 segundos
}

function updateRealTimeMetrics() {
    // Simular pequenas mudanças nas métricas
    const metrics = {
        activeUsers: Math.floor(Math.random() * 10) + 1240,
        notificationsSent: Math.floor(Math.random() * 100) + 15600
    };
    
    // Atualizar apenas se a página estiver visível
    if (!document.hidden) {
        const userElement = document.querySelector('.metric-card:nth-child(1) .metric-value');
        const notificationElement = document.querySelector('.metric-card:nth-child(3) .metric-value');
        
        if (userElement) {
            userElement.textContent = metrics.activeUsers.toLocaleString('pt-BR');
        }
        
        if (notificationElement) {
            notificationElement.textContent = metrics.notificationsSent.toLocaleString('pt-BR');
        }
    }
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
        max-width: 300px;
        word-wrap: break-word;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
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
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Adicionar estilos específicos para animações
const dashboardStyles = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    .metric-card {
        transition: all 0.3s ease;
    }
    
    .metric-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 8px 25px rgba(106, 13, 173, 0.3);
    }
    
    .metric-value {
        transition: all 0.3s ease;
    }
    
    .chart-bars .bar {
        transition: height 0.8s ease-out;
    }
    
    .activity-item {
        transition: all 0.3s ease;
    }
    
    .activity-item:hover {
        background-color: rgba(106, 13, 173, 0.1);
        transform: translateX(5px);
    }
    
    .btn-primary, .btn-secondary {
        transition: all 0.3s ease;
    }
    
    .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(106, 13, 173, 0.4);
    }
`;

// Adicionar estilos ao documento
const styleSheet = document.createElement('style');
styleSheet.textContent = dashboardStyles;
document.head.appendChild(styleSheet);

