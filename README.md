# GulpSassPro - Seu Workflow Automatizado

```
    ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
    ┃  Gulp  ➔  SassPro Build System  ┃
    ┃  Transformando Código em Produção ┃
    ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

**GulpSassPro** é a solução automatizada para desenvolvedores freelancer que buscam transformar código-fonte em produção otimizada. Combina a potência do Gulp com SASS moderno para oferecer um fluxo de construção profissional e eficiente.

## 🚀 O Que É o GulpSassPro?

Este projeto utiliza Gulp para automatizar:
- ✨ Compilação de SASS/SCSS
- 🗜️ Compressão de JavaScript
- 📦 Otimização de imagens
- 🔄 Sincronização em tempo real com BrowserSync
- 📱 Responsive Design com Mobile-First

## 📋 Como Usar

### 1. Instale as dependências:
```bash
npm install
```

### 2. Execute o desenvolvimento:
```bash
npm start
```
Isso iniciará o servidor local em http://localhost:3000 e observará mudanças nos arquivos.

### 3. Para build de produção:
```bash
npm run build
```

### 4. Para deploy no GitHub Pages:
```bash
npm run deploy
```

## 🎨 Identidade Visual GulpSassPro

### Paleta de Cores
- **Azul Principal (#2563eb)**: Transmite tecnologia e segurança
- **Laranja Acento (#f59e0b)**: Transmite energia e ação (usada na seta de fluxo)
- **Cinza Escuro (#1e293b)**: Sobriedade e profissionalismo

### Conceito do Logo
O logotipo **Gulp ➔ SassPro** representa visualmente o fluxo de transformação:

- **Lado Esquerdo (Light)**: Código-fonte humano, detalhado e extenso
- **Seta Laranja (➔)**: Velocidade e transformação do Gulp
- **Lado Direito (Bold)**: Código final, sólido, comprimido e pronto para produção

### Onde Usar Este Logotipo?

✓ **GitHub README**: Banner no topo do repositório  
✓ **Favicon**: Seta laranja em círculo azul na aba do navegador  
✓ **Assinatura de E-mail**: Credibilidade técnica como freelancer  
✓ **Portfolio**: Portfólio técnico demonstrando automatização profissional  

## 📁 Estrutura do Projeto

```
gulpfile.js              # Configuração do Gulp
package.json             # Dependências e scripts
index.html              # Página principal
README.md               # Este arquivo
├── src/
│   ├── styles/
│   │   ├── main.scss       # Estilos principais
│   │   ├── style.scss      # Arquivo compilado final
│   │   ├── _variables.scss # Variáveis de cor, tipografia, espaçamento
│   │   └── _mixins.scss    # Mixins para responsividade
│   ├── scripts/
│   │   └── main.js         # JavaScript principal
│   └── images/
│       └── (logos, imagens otimizadas)
└── dist/                # Arquivos compilados para produção
    ├── css/
    ├── js/
    └── images/
```