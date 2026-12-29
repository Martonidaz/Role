# Role: recomendação de locais acessíveis

> Antes chamado **Point Certo**. Projeto Integrador do 6º semestre de Engenharia de Computação.

## 📋 Sobre o projeto

O **Role** conecta pessoas a locais próximos, com prioridade para os que têm acessibilidade. Reúne um aplicativo em
Flutter e uma API em Node.js que consulta a Places API do Google e ordena os resultados.

## 🎯 Objetivo

Ajudar pessoas com necessidades específicas a encontrar, perto de onde estão, estabelecimentos com a estrutura adequada.

- Interface simples e responsiva, em Flutter
- Busca por categoria e por raio de distância
- Informações de acessibilidade de cada local
- Login, perfil e painel de administração

## 🚀 Funcionalidades

| | API | Aplicativo |
|---|:-:|:-:|
| 📍 Locais próximos pelo GPS | ✅ | ✅ |
| 🔍 Categorias: Alimentação, Serviços, Emergência e Lazer | ✅ | mostra o tipo |
| ♿ Entrada acessível e banheiro adaptado | ✅ | a fazer |
| 🧭 Ordem pelas visitas anteriores do usuário | ✅ | a fazer |
| 👤 Cadastro, login e perfil | ✅ | a fazer |
| ❤️ Favoritos e curtidas | ✅ | a fazer |
| 📅 Eventos criados pelos usuários | ✅ | a fazer |
| 📊 Estatísticas de administração | ✅ | a fazer |

**Nos planos do projeto:** vaga PCD, atendimento em Libras e cardápio em braile.

### Como a ordem é calculada

- **Com prioridade para acessibilidade:** 5.000 pontos por item acessível, menos a distância em metros.
- **Sem a prioridade:** 2.000 pontos por visita anterior à categoria, mais 500 por item acessível, menos a distância.

## 🛠️ Tecnologias

- **Aplicativo:** Flutter e Dart (Android, iOS, Web, Windows, macOS e Linux)
- **Servidor:** Node.js, Express e PostgreSQL (Neon)
- **Dados dos locais:** Places API (New), do Google
- **Segurança:** bcrypt nas senhas, segredos no `.env` e gitleaks antes de cada commit

## 📁 Estrutura

```
├── aplicativo/       o app em Flutter
├── config/           a conexão com o banco
├── controllers/      login, eventos, recomendações e favoritos
├── routes/           os endereços da API
├── utils/            o cálculo de distância
├── test/             os testes do servidor
├── .env.example      as variáveis, em branco
└── index.js          o início do servidor
```

## 🏃 Como executar

**Precisa de:** Node.js 18 ou mais novo, um banco PostgreSQL, uma chave da Places API e, para o app, o Flutter.

### Servidor

```bash
git clone https://github.com/Martonidaz/Role.git
cd Role
npm install
cp .env.example .env    # preencha as linhas em branco
npm start               # http://localhost:3000
npm test
```

### Aplicativo

```bash
cd aplicativo
flutter pub get
flutter run --dart-define=SERVIDOR=http://IP-DO-COMPUTADOR:3000
```

No emulador do Android, `flutter run` basta.

## 📋 Metodologia

1. **Planejamento:** requisitos, funções e estrutura do app
2. **Desenvolvimento:** servidor em Node.js e aplicativo em Flutter
3. **Interface:** heurísticas de usabilidade de Nielsen
4. **Integração:** Places API e banco de dados
5. **Testes:** acessibilidade, desempenho e experiência de uso

## 🕰️ Versões

| Versão | Data | O que é |
|---|---|---|
| [`v0.1-point-certo`](../../tree/v0.1-point-certo) | 11/2025 | Point Certo: app em Flutter e servidor em um arquivo, com SQLite |
| [`v0.2-roleapp`](../../tree/v0.2-roleapp) | 12/2025 | API modular, com PostgreSQL, login, eventos e favoritos |
| `main` | 12/2026 | App e API juntos, sem segredos no código |

## ⚠️ Limites

É um projeto acadêmico e **não está pronto para produção**. As rotas não conferem quem está chamando: qualquer pessoa
pode editar um perfil ou ver as estatísticas, e um e-mail com "admin" vira administrador. O próximo passo é a
autenticação por token.

## 👥 Equipe

Trabalho em grupo. Os autores estão no [histórico de contribuições](../../graphs/contributors).
