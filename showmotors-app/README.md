# Show Motors — React Native (Expo) + TypeScript

App da Oficina Show Motors com dois níveis de acesso (ADM e Funcionário), sem banco de dados:
os dados ficam só na memória enquanto o app está aberto e voltam ao estado inicial ao recarregar.

## Logins
| Nível | Usuário | Senha |
|---|---|---|
| ADM | admin | 123456 |
| Funcionário | funcionario | 123456 |

## O que cada nível vê
- **ADM**: início com resumo, Agendamentos (com filtro por status), Relatórios, Usuários (cadastrar/editar/excluir), Serviços (cadastrar/editar/excluir/pesquisar) e Sobre
- **Funcionário**: início com agendamentos em aberto, Agendamentos e Sobre

Os usuários com nível CLIENTE são apenas cadastro (donos dos carros e agendamentos) e não fazem login.

## Estrutura
- `App.tsx` — escolhe qual tela mostrar e bloqueia telas que o nível não pode abrir
- `src/tipos.ts` — tipos do app (Usuario, Carro, Servico, Agendamento, telas...)
- `src/dados.tsx` — dados iniciais em memória, salvar/excluir, máscaras e formatação
- `src/componentes.tsx` — topo com menu por nível, botões, cards e janela de formulário
- `src/telas/` — Login, Home, Agendamentos, Relatórios, Usuários, Serviços e Sobre

## Como rodar
```powershell
npm install
npx expo start
```
Para checar os tipos: `npm run tipos`.
Use `npx expo start --web` para abrir no navegador ou leia o QR code com o Expo Go no celular.
