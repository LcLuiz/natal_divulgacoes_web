// Funcionalidades para a página de configurações
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    loadUserSettings();
});

function setupEventListeners() {
    // Range slider para raio
    document.getElementById('radius-range').addEventListener('input', function(e) {
        updateRadiusValue(e.target.value);
    });
    
    // Formulário de configurações
    document.getElementById('notification-settings').addEventListener('submit', saveSettings);
    
    // Botões de ação
    setupActionButtons();
}

function setupActionButtons() {
    // Localização atual
    const locationBtn = document.querySelector('[onclick="getCurrentLocation()"]');
    if (locationBtn) {
        locationBtn.addEventListener('click', getCurrentLocation);
    }
    
    // Teste de notificação
    const testBtn = document.querySelector('[onclick="testNotification()"]');
    if (testBtn) {
        testBtn.addEventListener('click', testNotification);
    }
    
    // Restaurar padrões
    const resetBtn = document.querySelector('[onclick="resetSettings()"]');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetSettings);
    }
    
    // Baixar dados
    const downloadBtn = document.querySelector('[onclick="downloadData()"]');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadData);
    }
    
    // Excluir conta
    const deleteBtn = document.querySelector('[onclick="deleteAccount()"]');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', deleteAccount);
    }
}

function loadUserSettings() {
    // Simular carregamento de configurações do usuário
    const defaultSettings = {
        notifications: {
            email: true,
            sms: false,
            push: true
        },
        categories: {
            cultura: true,
            musica: true,
            esportes: false
        },
        location: 'Natal, RN',
        radius: 25,
        frequency: 'immediate',
        timePreferences: {
            startTime: '08:00',
            endTime: '22:00',
            weekends: true
        }
    };
    
    // Aplicar configurações aos elementos
    applySettingsToForm(defaultSettings);
    
    showMessage('Configurações carregadas', 'success');
}

function applySettingsToForm(settings) {
    // Canais de notificação
    document.getElementById('email-notifications').checked = settings.notifications.email;
    document.getElementById('sms-notifications').checked = settings.notifications.sms;
    document.getElementById('push-notifications').checked = settings.notifications.push;
    
    // Categorias
    document.getElementById('categoria-cultura').checked = settings.categories.cultura;
    document.getElementById('categoria-musica').checked = settings.categories.musica;
    document.getElementById('categoria-esportes').checked = settings.categories.esportes;
    
    // Localização e raio
    document.getElementById('location-input').value = settings.location;
    document.getElementById('radius-range').value = settings.radius;
    updateRadiusValue(settings.radius);
    
    // Frequência
    const frequencyRadio = document.querySelector(`input[name="frequency"][value="${settings.frequency}"]`);
    if (frequencyRadio) {
        frequencyRadio.checked = true;
    }
    
    // Horários
    document.getElementById('start-time').value = settings.timePreferences.startTime;
    document.getElementById('end-time').value = settings.timePreferences.endTime;
    document.getElementById('weekend-notifications').checked = settings.timePreferences.weekends;
}

function updateRadiusValue(value) {
    document.getElementById('radius-value').textContent = `${value} km`;
}

function saveSettings(event) {
    event.preventDefault();
    
    // Mostrar loading
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '⏳ Salvando...';
    submitBtn.disabled = true;
    
    // Coletar dados do formulário
    const settings = {
        notifications: {
            email: document.getElementById('email-notifications').checked,
            sms: document.getElementById('sms-notifications').checked,
            push: document.getElementById('push-notifications').checked
        },
        categories: {
            cultura: document.getElementById('categoria-cultura').checked,
            musica: document.getElementById('categoria-musica').checked,
            esportes: document.getElementById('categoria-esportes').checked
        },
        location: document.getElementById('location-input').value,
        radius: parseInt(document.getElementById('radius-range').value),
        frequency: document.querySelector('input[name="frequency"]:checked').value,
        timePreferences: {
            startTime: document.getElementById('start-time').value,
            endTime: document.getElementById('end-time').value,
            weekends: document.getElementById('weekend-notifications').checked
        }
    };
    
    // Simular salvamento
    setTimeout(() => {
        console.log('Configurações salvas:', settings);
        
        submitBtn.innerHTML = '✅ Salvo!';
        showMessage('Configurações salvas com sucesso!', 'success');
        
        // Restaurar botão
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
        
        // Validar configurações
        validateSettings(settings);
        
    }, 1500);
}

function validateSettings(settings) {
    const warnings = [];
    
    // Verificar se pelo menos um canal está ativo
    const hasActiveChannel = settings.notifications.email || 
                           settings.notifications.sms || 
                           settings.notifications.push;
    
    if (!hasActiveChannel) {
        warnings.push('Nenhum canal de notificação ativo. Você não receberá alertas.');
    }
    
    // Verificar se pelo menos uma categoria está selecionada
    const hasActiveCategory = settings.categories.cultura || 
                            settings.categories.musica || 
                            settings.categories.esportes;
    
    if (!hasActiveCategory) {
        warnings.push('Nenhuma categoria selecionada. Você não receberá notificações de eventos.');
    }
    
    // Verificar horários
    const startTime = new Date(`2000-01-01T${settings.timePreferences.startTime}`);
    const endTime = new Date(`2000-01-01T${settings.timePreferences.endTime}`);
    
    if (startTime >= endTime) {
        warnings.push('Horário de início deve ser anterior ao horário de término.');
    }
    
    // Mostrar avisos se houver
    if (warnings.length > 0) {
        warnings.forEach(warning => {
            showMessage(warning, 'warning');
        });
    }
}

function getCurrentLocation() {
    const button = event.target;
    const originalText = button.innerHTML;
    
    button.innerHTML = '📍 Obtendo localização...';
    button.disabled = true;
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                // Simular geocoding reverso
                setTimeout(() => {
                    document.getElementById('location-input').value = 'Ponta Negra, Natal - RN';
                    button.innerHTML = '✅ Localização obtida';
                    showMessage('Localização atualizada com sucesso!', 'success');
                    
                    setTimeout(() => {
                        button.innerHTML = originalText;
                        button.disabled = false;
                    }, 2000);
                }, 1000);
            },
            function(error) {
                button.innerHTML = '❌ Erro na localização';
                showMessage('Não foi possível obter sua localização. Verifique as permissões.', 'error');
                
                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.disabled = false;
                }, 2000);
            }
        );
    } else {
        button.innerHTML = '❌ Não suportado';
        showMessage('Geolocalização não é suportada neste navegador.', 'error');
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    }
}

function testNotification() {
    const button = event.target;
    const originalText = button.innerHTML;
    
    button.innerHTML = '📤 Enviando...';
    button.disabled = true;
    
    // Simular envio de notificação de teste
    setTimeout(() => {
        button.innerHTML = '✅ Enviado!';
        showMessage('Notificação de teste enviada! Verifique seu e-mail.', 'success');
        
        // Simular notificação push se suportada
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Natal Divulgações - Teste', {
                body: 'Esta é uma notificação de teste do Natal Divulgações!',
                icon: '/favicon.ico'
            });
        } else if ('Notification' in window && Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    new Notification('Natal Divulgações - Teste', {
                        body: 'Esta é uma notificação de teste do Natal Divulgações!',
                        icon: '/favicon.ico'
                    });
                }
            });
        }
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    }, 1500);
}

function resetSettings() {
    if (confirm('Tem certeza que deseja restaurar as configurações padrão? Esta ação não pode ser desfeita.')) {
        const button = event.target;
        const originalText = button.innerHTML;
        
        button.innerHTML = '🔄 Restaurando...';
        button.disabled = true;
        
        setTimeout(() => {
            // Restaurar configurações padrão
            loadUserSettings();
            
            button.innerHTML = '✅ Restaurado!';
            showMessage('Configurações restauradas para os valores padrão.', 'success');
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
            }, 2000);
        }, 1000);
    }
}

function downloadData() {
    const button = event.target;
    const originalText = button.innerHTML;
    
    button.innerHTML = '📥 Preparando...';
    button.disabled = true;
    
    // Simular preparação dos dados
    setTimeout(() => {
        const userData = {
            profile: {
                email: 'usuario@exemplo.com',
                phone: '+5584999999999',
                registrationDate: '2024-12-15T10:30:00Z'
            },
            preferences: {
                categories: ['cultura', 'musica'],
                notifications: ['email', 'push'],
                location: 'Natal, RN',
                radius: 25
            },
            engagement: {
                emailsSent: 45,
                emailsOpened: 32,
                linksClicked: 18
            }
        };
        
        // Criar e baixar arquivo JSON
        const dataStr = JSON.stringify(userData, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = 'meus-dados-natal-divulgacoes.json';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        button.innerHTML = '✅ Baixado!';
        showMessage('Seus dados foram baixados com sucesso!', 'success');
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);
    }, 1500);
}

function deleteAccount() {
    const confirmText = 'EXCLUIR CONTA';
    const userInput = prompt(
        `Esta ação é IRREVERSÍVEL e excluirá permanentemente todos os seus dados.\n\n` +
        `Para confirmar, digite: ${confirmText}`
    );
    
    if (userInput === confirmText) {
        const button = event.target;
        const originalText = button.innerHTML;
        
        button.innerHTML = '🗑️ Excluindo...';
        button.disabled = true;
        
        setTimeout(() => {
            showMessage('Conta excluída com sucesso. Você será redirecionado...', 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }, 2000);
    } else if (userInput !== null) {
        showMessage('Texto de confirmação incorreto. Exclusão cancelada.', 'error');
    }
}

function toggleLogin() {
    showMessage('Funcionalidade de login em desenvolvimento', 'info');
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
    
    // Remover após 4 segundos (mais tempo para mensagens longas)
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Adicionar estilos específicos para a página de configurações
const configStyles = `
    .form-group input[type="range"] {
        -webkit-appearance: none;
        appearance: none;
        height: 6px;
        background: #333333;
        border-radius: 3px;
        outline: none;
    }
    
    .form-group input[type="range"]::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 20px;
        height: 20px;
        background: #6A0DAD;
        border-radius: 50%;
        cursor: pointer;
    }
    
    .form-group input[type="range"]::-moz-range-thumb {
        width: 20px;
        height: 20px;
        background: #6A0DAD;
        border-radius: 50%;
        cursor: pointer;
        border: none;
    }
    
    .checkbox-item:has(input:checked) {
        border-color: #6A0DAD;
        background-color: rgba(106, 13, 173, 0.1);
    }
    
    .radio-item:has(input:checked) {
        border-color: #6A0DAD;
        background-color: rgba(106, 13, 173, 0.1);
    }
    
    .settings-section {
        transition: all 0.3s ease;
    }
    
    .settings-section:hover {
        border-color: #8A2BE2;
    }
`;

// Adicionar estilos ao documento
const styleSheet = document.createElement('style');
styleSheet.textContent = configStyles;
document.head.appendChild(styleSheet);

