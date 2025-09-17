# Protótipo Web - Natal Divulgações

## Visão Geral

Este é um protótipo interativo do serviço "Natal Divulgações", desenvolvido para demonstrar as principais funcionalidades do sistema de notificações de eventos em Natal/RN.

## Acesso Online

🌐 **URL Pública**: https://8000-i1eqp9mqoha18zo164gfw-7562be17.manusvm.computer

## Estrutura do Projeto

### Páginas para Usuários Finais

1. **Página Inicial** (`index.html`)
   - Apresentação do serviço
   - Filtros básicos de eventos
   - Cards de eventos em destaque
   - Call-to-action para cadastro

2. **Lista de Eventos** (`eventos.html`)
   - Filtros avançados (categoria, data, localização)
   - Grid de eventos com paginação
   - Funcionalidade de busca
   - Botões de ação (ver detalhes, salvar)

3. **Detalhes do Evento** (`evento-detalhes.html`)
   - Informações completas do evento
   - Mapa de localização
   - Informações do organizador
   - Eventos relacionados

4. **Configurações** (`configuracoes.html`)
   - Preferências de notificação
   - Configuração de canais (e-mail, SMS, push)
   - Seleção de categorias de interesse
   - Configuração de localização e raio

### Páginas Administrativas

1. **Dashboard** (`admin-dashboard.html`)
   - Métricas principais (usuários, eventos, notificações)
   - Gráficos de engajamento
   - Atividade recente
   - Ações rápidas

2. **Gestão de Eventos** (`admin-eventos.html`)
   - Lista de eventos com filtros
   - Formulário de criação/edição
   - Status de eventos
   - Métricas de notificações

3. **Gestão de Usuários** (`admin-usuarios.html`)
   - Lista de usuários com estatísticas
   - Filtros por status e interesse
   - Detalhes de engajamento
   - Ações de gerenciamento

## Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização com design responsivo
- **JavaScript**: Interatividade e funcionalidades dinâmicas
- **Design System**: Paleta roxo (#6A0DAD) e preto (#000000)

## Características do Design

### Estilo Visual
- **Paleta de Cores**: Roxo (#6A0DAD) como cor primária, preto (#000000) como fundo
- **Tipografia**: Fonte monoespaçada para aspecto técnico/conceitual
- **Layout**: Fundo escuro com contrastes puros
- **Elementos**: Formas geométricas e bordas definidas

### Responsividade
- Layout adaptável para desktop, tablet e mobile
- Navegação otimizada para touch
- Elementos redimensionáveis

### Interatividade
- Animações suaves e transições
- Feedback visual para ações do usuário
- Estados de hover e foco bem definidos
- Notificações em tempo real

## Funcionalidades Implementadas

### Para Usuários
- ✅ Busca e filtros de eventos
- ✅ Visualização de detalhes
- ✅ Configuração de preferências
- ✅ Simulação de notificações

### Para Administradores
- ✅ Dashboard com métricas
- ✅ Gestão completa de eventos
- ✅ Gestão de usuários
- ✅ Exportação de dados
- ✅ Envio de notificações em massa

## Como Usar

### Navegação Pública
1. Acesse a URL pública
2. Explore os eventos disponíveis
3. Use os filtros para encontrar eventos específicos
4. Clique em "Ver Detalhes" para mais informações
5. Acesse "Configurações" para personalizar notificações

### Painel Administrativo
1. Acesse `/admin-dashboard.html`
2. Use a sidebar para navegar entre seções
3. Visualize métricas no dashboard
4. Gerencie eventos em "Gestão de Eventos"
5. Monitore usuários em "Gestão de Usuários"

## Arquivos Principais

```
natal_divulgacoes_web/
├── index.html              # Página inicial
├── eventos.html            # Lista de eventos
├── evento-detalhes.html    # Detalhes do evento
├── configuracoes.html      # Configurações do usuário
├── admin-dashboard.html    # Dashboard administrativo
├── admin-eventos.html      # Gestão de eventos
├── admin-usuarios.html     # Gestão de usuários
├── style.css              # Estilos principais
├── admin-style.css        # Estilos administrativos
├── script.js              # JavaScript principal
├── eventos.js             # JavaScript da página de eventos
├── configuracoes.js       # JavaScript das configurações
├── admin-dashboard.js     # JavaScript do dashboard
└── README.md              # Esta documentação
```

## Notas Técnicas

- O protótipo usa dados simulados para demonstração
- Todas as funcionalidades são interativas mas não persistem dados
- O design segue as especificações do documento técnico
- Compatível com navegadores modernos
- Otimizado para performance e acessibilidade

## Próximos Passos

Para implementação em produção, seria necessário:
1. Integração com backend real
2. Implementação de autenticação
3. Conexão com APIs de eventos
4. Sistema de notificações real
5. Banco de dados para persistência
6. Testes automatizados
7. Deploy em ambiente de produção

---

**Desenvolvido como protótipo para demonstração das funcionalidades do serviço Natal Divulgações**

