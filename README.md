# Portfólio Profissional - Débora Salazar (Comércio Exterior)

Este repositório contém o código-fonte do portfólio profissional de apresentação de **Débora Salazar dos Santos**, especialista em Comércio Exterior e Operações Comerciais Internacionais.

## 🚀 Estrutura dos Arquivos

```
portfolio_debora_salazar/
├── index.html                  # Estrutura completa e semântica do website
├── CNAME                       # Configuração de domínio customizado (deborasalazar.com.br)
├── css/
│   └── style.css               # Estilos modernos, responsivos, tema executivo marítimo
├── js/
│   └── main.js                 # Interatividade (WhatsApp dinâmico, contadores, cópia de e-mail)
├── assets/
│   └── images/
│       ├── favicon.svg         # Ícone personalizado
│       ├── hero-maritime-vision.svg  # Arte conceitual (visão estratégica com navios de carga)
│       └── global-trade-map.svg      # Mapa visual das rotas e corredores comerciais
└── README.md
```

## 🌐 Como Publicar Gratuitamente no GitHub Pages

### Opção 1: Criando um Repositório no GitHub (Método Rápido)
1. Acesse o seu [GitHub](https://github.com/) e clique em **New Repository**.
2. Nomeie o repositório como `portfolio-debora-salazar` (ou `deborasalazar.github.io`).
3. Mantenha-o como **Public**.
4. Faça o upload dos arquivos da pasta do portfólio (`index.html`, pasta `css`, pasta `js`, pasta `assets`, `CNAME`).
5. No GitHub, vá na aba **Settings** > **Pages**.
6. Em **Build and deployment** > **Branch**, selecione `main` (ou `master`) e `/ (root)` e clique em **Save**.
7. O site estará online em instantes!

### 🔗 Configurando o Domínio Personalizado (`deborasalazar.com.br`):
1. O arquivo `CNAME` já está incluído com `deborasalazar.com.br`.
2. No seu provedor de DNS (Cloudflare / Registro.br), aponte os registros:
   - **CNAME** `www` -> `SEU-USUARIO.github.io`
   - **A** `@` -> `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. No GitHub Pages, marque a opção **Enforce HTTPS**.
