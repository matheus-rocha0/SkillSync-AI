# SkillSync AI - Plataforma de Transição e Reskilling

Uma aplicação web interativa que simula uma rede profissional focada no futuro do trabalho, permitindo explorar perfis de profissionais, buscar por habilidades e conectar talentos.

## 📋 Resumo do Projeto

**SkillSync AI** é uma Single Page Application (SPA) desenvolvida com **React**, **TypeScript**, **Tailwind CSS**, **HeroUI** e **Motion.dev**. A plataforma apresenta uma listagem de profissionais fictícios com dados simulados em JSON, permitindo visualizar informações completas de cada perfil através de uma modal interativa.

### Funcionalidades Principais

- **Dashboard de Exploração**: Listagem de 30+ profissionais com cards animados
- **Sistema de Busca Avançada**: Buscar por nome, cargo ou habilidade
- **Filtros Inteligentes**: Filtrar por área, cidade e tecnologia específica
- **Modal Interativa**: Visualizar detalhes completos do profissional com seções expansíveis
- **Ações Rápidas**: Botões para "Recomendar Profissional" e "Enviar Mensagem"
- **Dark Mode**: Alternância entre temas claro e escuro
- **Paginação**: Navegação através de múltiplas páginas de resultados
- **Responsividade**: Design adaptável para mobile, tablet e desktop
- **Animações Suaves**: Transições e efeitos visuais com Motion.dev

## 🛠️ Stack Tecnológico

| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| React | 19 | Framework frontend |
| TypeScript | 5+ | Tipagem estática |
| Tailwind CSS | 4 | Estilização utilitária |
| Motion.dev | 12+ | Animações e transições |
| HeroUI | 2.8+ | Componentes UI |
| Vite | 7+ | Build tool |
| Wouter | - | Roteamento cliente |

## 📦 Estrutura do Projeto

```
skillsync-ai-frontend/
├── client/
│   ├── public/
│   │   ├── data/
│   │   │   └── professionals.json    # 30+ perfis de profissionais
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProfessionalCard.tsx  # Card do profissional
│   │   │   ├── ProfessionalModal.tsx # Modal com detalhes
│   │   │   ├── FilterBar.tsx         # Barra de filtros
│   │   │   ├── Header.tsx            # Header com toggle de tema
│   │   │   └── ErrorBoundary.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx              # Página principal
│   │   │   └── NotFound.tsx
│   │   ├── hooks/
│   │   │   └── useProfessionals.ts   # Hook para carregar dados
│   │   ├── types/
│   │   │   └── professional.ts       # Tipos TypeScript
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx      # Contexto de tema
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   └── package.json
├── README.md
└── todo.md
```

## 🚀 Instalação e Execução

### Pré-requisitos

- Node.js 18+ instalado
- pnpm ou npm instalado

### Passos de Instalação

1. **Clone o repositório** (se aplicável):
```bash
git clone <repository-url>
cd skillsync-ai-frontend
```

2. **Instale as dependências**:
```bash
pnpm install
# ou
npm install
```

3. **Inicie o servidor de desenvolvimento**:
```bash
pnpm dev
# ou
npm run dev
```

4. **Acesse a aplicação**:
Abra seu navegador e acesse `http://localhost:3000`

### Comandos Disponíveis

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Preview da build de produção
pnpm preview

# Linting
pnpm lint

# Type checking
pnpm type-check
```

## 📊 Dados dos Profissionais

O arquivo `client/public/data/professionals.json` contém 30 perfis simulados com as seguintes propriedades:

| Propriedade | Tipo | Descrição |
|------------|------|-----------|
| `id` | number | Identificador único |
| `nome` | string | Nome completo |
| `foto` | string | URL da foto de perfil |
| `cargo` | string | Cargo/título profissional |
| `resumo` | string | Bio curta/headline |
| `localizacao` | string | Cidade/Estado |
| `area` | string | Área/setor profissional |
| `habilidadesTecnicas` | string[] | Hard skills/tecnologias |
| `softSkills` | string[] | Competências comportamentais |
| `experiencias` | object[] | Histórico de trabalho |
| `formacao` | object[] | Formação acadêmica |
| `projetos` | object[] | Portfólio/projetos |
| `certificacoes` | string[] | Certificações relevantes |
| `idiomas` | object[] | Idiomas e níveis |
| `areaInteresses` | string[] | Tópicos de interesse |

## 🎨 Design e Animações

### Tema Visual

- **Paleta de Cores**: Gradientes em tons de slate (cinza) com acentos em azul e roxo
- **Dark Mode**: Tema escuro por padrão com alternância para tema claro
- **Tipografia**: Fonte sans-serif moderna com hierarquia clara

### Animações (Motion.dev)

- **Entrada de Componentes**: Fade + slide suave
- **Hover nos Cards**: Elevação com sombra aumentada
- **Filtros Expandíveis**: Abertura suave com stagger
- **Transições de Modal**: Fade in/out com escala
- **Paginação**: Animações de página

## 🔍 Funcionalidades Detalhadas

### 1. Dashboard de Exploração (Tela 1)

A página principal exibe:
- Grid responsivo de cards de profissionais
- Barra de busca com ícone de lupa
- Filtros avançados (área, cidade, habilidade)
- Paginação com 12 profissionais por página
- Estados de carregamento e vazio

### 2. Modal Interativa (Tela 2)

Ao clicar em um card, abre uma modal com:
- Foto e informações básicas do profissional
- Botões de ação (Recomendar, Enviar Mensagem)
- Seções expansíveis com:
  - Visão Geral (áreas de interesse)
  - Experiência profissional
  - Habilidades técnicas
  - Soft skills
  - Formação acadêmica
  - Certificações
  - Idiomas

### 3. Sistema de Filtros

- **Busca Textual**: Busca em nome, cargo, resumo e habilidades
- **Filtro por Área**: Desenvolvimento, Design, Dados, etc.
- **Filtro por Cidade**: Todas as cidades dos profissionais
- **Filtro por Habilidade**: Todas as tecnologias listadas
- **Botão Limpar**: Reset de todos os filtros

## 🌙 Dark Mode

- Toggle de tema no canto superior direito do header
- Persistência em localStorage
- Transições suaves entre temas
- Cores otimizadas para cada tema

## 📱 Responsividade

| Breakpoint | Comportamento |
|-----------|--------------|
| Mobile (<768px) | 1 coluna, filtros empilhados |
| Tablet (768-1024px) | 2 colunas, filtros em 1 linha |
| Desktop (>1024px) | 3-4 colunas, layout otimizado |

## 🔗 Links Importantes

- **Repositório**: [GitHub](https://github.com/seu-usuario/skillsync-ai-frontend)
- **Deploy**: [Vercel/Netlify](https://skillsync-ai.vercel.app)
- **Documentação HeroUI**: [heroui.com](https://www.heroui.com)
- **Documentação Motion.dev**: [motion.dev](https://motion.dev)

## 👥 Integrantes do Grupo

| Nome | RM |
|------|-----|
| Lucas Cavalcante | RM 562857 |
| Matheus Rodrigues | RM 561689 |

## 📝 Commits

O projeto contém mais de 10 commits documentando o desenvolvimento:

```
1. feat: Initialize React project with Tailwind CSS
2. feat: Install HeroUI and Motion.dev dependencies
3. feat: Create professional data structure and types
4. feat: Add 30+ professional profiles in JSON
5. feat: Create ProfessionalCard component with animations
6. feat: Implement FilterBar with advanced search
7. feat: Create ProfessionalModal with expandable sections
8. feat: Add Header component with dark mode toggle
9. feat: Implement Home page with pagination
10. feat: Add dark mode support and responsive design
11. feat: Integrate Motion.dev animations
12. docs: Add comprehensive README
```

## 🧪 Testes

Para testar a aplicação:

1. **Busca**: Digite um nome, cargo ou tecnologia na barra de busca
2. **Filtros**: Expanda os filtros avançados e selecione área, cidade ou habilidade
3. **Modal**: Clique em um card para abrir a modal com detalhes
4. **Ações**: Teste os botões "Recomendar" e "Enviar Mensagem"
5. **Paginação**: Navegue entre as páginas de resultados
6. **Dark Mode**: Clique no ícone de lua/sol para alternar temas
7. **Responsividade**: Redimensione a janela para testar em diferentes tamanhos

## 🐛 Troubleshooting

### Problema: Dados não carregam
**Solução**: Verifique se o arquivo `client/public/data/professionals.json` existe e está no caminho correto.

### Problema: Estilos não aparecem
**Solução**: Limpe o cache do navegador (Ctrl+Shift+Delete) e recarregue a página.

### Problema: Animações travadas
**Solução**: Verifique se Motion.dev está instalado corretamente com `pnpm list motion`.

## 📄 Licença

Este projeto foi desenvolvido como parte da Global Solution FIAP 2025.

## 🎯 Próximas Melhorias

- [ ] Integração com API real de profissionais
- [ ] Sistema de autenticação
- [ ] Funcionalidade de mensagens em tempo real
- [ ] Recomendações personalizadas com IA
- [ ] Perfil do usuário
- [ ] Histórico de visualizações
- [ ] Exportação de perfil em PDF

---

**Desenvolvido com ❤️ para o futuro do trabalho**
