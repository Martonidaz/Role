# RoleApp

API que recomenda locais próximos, com prioridade para acessibilidade. Usa a Places API do Google e aprende com as
visitas do usuário. Trabalho em grupo do Projeto Integrador 6 (Engenharia de Computação, 2025), que nasceu como
**Point Certo**.

## Versões

| Versão | Data | O que é |
|---|---|---|
| [`v0.1-point-certo`](../../tree/v0.1-point-certo) | 11/2025 | App em Flutter e servidor em um arquivo, com SQLite |
| [`v0.2-roleapp`](../../tree/v0.2-roleapp) | 12/2025 | API modular, com PostgreSQL, login, eventos e favoritos |
| `main` | 12/2026 | A v0.2 com os segredos fora do código |

O app em Flutter está só na v0.1 e conversa com o servidor daquela versão. Aqui, o `id` de um local passou de número
para texto, e `/registrar_visita` espera `tipo_local`: o app precisa desses dois ajustes para usar esta API.

## Rodar

```bash
npm install
cp .env.example .env    # e preencha
npm start               # http://localhost:3000
npm test
```

## Segurança

- Senhas de usuário: hash com bcrypt.
- Segredos: só no `.env`, fora do Git. O pre-commit roda o gitleaks antes de cada commit.
- Google: a chave do servidor nunca sai dele. O mapa usa outra, restrita por domínio.

**Ainda não está pronta para produção.** As rotas não conferem quem está chamando: qualquer pessoa pode editar um
perfil ou ver `/admin/stats`, e um e-mail com "admin" vira administrador. O próximo passo é a autenticação por token.
