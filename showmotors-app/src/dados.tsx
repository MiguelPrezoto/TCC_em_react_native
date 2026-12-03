import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Agendamento, AgendamentoCompleto, Carro, Dados, Nivel, Status, Usuario } from './tipos';

const usuario = (
  id_usuario: number, nome_cliente: string, nome_usuario: string, email: string, telefone: string,
  celular: string, cpf: string, nivel_acesso: Nivel, senha = ''
): Usuario => ({ id_usuario, nome_cliente, nome_usuario, email, telefone, celular, cpf, nivel_acesso, senha });

const carro = (id_carro: number, id_usuario: number, marca: string, modelo: string, placa: string): Carro => ({ id_carro, id_usuario, marca, modelo, placa });

const agendamento = (
  id_agendamento: number, id_usuario: number, id_carro: number, data: string,
  status: Status, descricao: string, itens: [number, number][]
): Agendamento => ({ id_agendamento, id_usuario, id_carro, data, status, descricao, itens: itens.map(([id_servico, preco]) => ({ id_servico, preco })) });

const inicial: Dados = {
  // Só ADM e FUNCIONARIO fazem login. Os CLIENTES são apenas cadastro (donos dos carros/agendamentos).
  usuarios: [
    usuario(1, 'Administrador', 'admin', 'admin@showmotors.com', '(11) 4002-0652', '', '', 'ADM', '123456'),
    usuario(2, 'Funcionário', 'funcionario', 'funcionario@showmotors.com', '(11) 4002-0652', '', '', 'FUNCIONARIO', '123456'),
    usuario(3, 'Carlos Ribeiro', 'carlos.ribeiro', 'carlos.ribeiro@example.com', '(11) 4002-0652', '', '', 'CLIENTE'),
    usuario(21, 'Ana Beatriz Costa', 'ana.costa', 'ana.costa@example.com', '(11) 4924-7166', '(11) 99414-2250', '518.844.729-07', 'CLIENTE'),
    usuario(22, 'João Pedro Almeida', 'joao.almeida', 'joao.almeida@example.com', '(11) 4125-7043', '', '169.871.689-38', 'CLIENTE'),
    usuario(23, 'Fernanda Oliveira', 'fernanda.oliveira', 'fernanda.oliveira@example.com', '(11) 4507-9595', '(11) 95237-7880', '788.093.208-91', 'CLIENTE'),
    usuario(24, 'Ricardo Menezes', 'ricardo.menezes', 'ricardo.menezes@example.com', '(11) 3834-8035', '(11) 98701-3333', '317.784.864-52', 'CLIENTE'),
    usuario(25, 'Patrícia Gomes', 'patricia.gomes', 'patricia.gomes@example.com', '(11) 4924-7585', '', '400.297.875-30', 'CLIENTE'),
  ],
  carros: [
    carro(1, 3, 'ford', 'ka', 'FOX4470'),
    carro(2, 21, 'fiat', 'uno', 'LYV9S98'),
    carro(3, 22, 'volkswagen', 'gol', 'CBM5A13'),
    carro(4, 23, 'chevrolet', 'onix', 'GXF0X79'),
    carro(5, 24, 'honda', 'civic', 'RSP4R32'),
    carro(6, 25, 'toyota', 'corolla', 'WZJ8V37'),
  ],
  servicos: [
    { id_servico: 13, nome: 'Troca de óleo e filtro', preco: 189.9, descricao: 'Óleo sintético 5W30 e filtro de óleo' },
    { id_servico: 14, nome: 'Revisão completa', preco: 450, descricao: 'Revisão de 30 pontos com relatório' },
    { id_servico: 15, nome: 'Alinhamento e balanceamento', preco: 140, descricao: 'Alinhamento 3D e balanceamento das 4 rodas' },
    { id_servico: 16, nome: 'Troca de bateria', preco: 520, descricao: 'Bateria 60Ah com garantia de 18 meses' },
    { id_servico: 17, nome: 'Pastilhas e discos de freio', preco: 380, descricao: 'Troca do conjunto dianteiro' },
    { id_servico: 18, nome: 'Diagnóstico eletrônico', preco: 120, descricao: 'Leitura de falhas via scanner OBD2' },
  ],
  agendamentos: [
    agendamento(2, 3, 1, '2026-10-14 14:00', 'AGENDADO', 'Troca de óleo', [[13, 189.9]]),
    agendamento(3, 21, 2, '2026-10-07 10:00', 'CONCLUIDO', 'Barulho ao frear', [[17, 380], [14, 450]]),
    agendamento(4, 22, 3, '2026-10-06 13:00', 'CONCLUIDO', 'Revisão dos 40 mil km', [[15, 140], [17, 380]]),
    agendamento(5, 23, 4, '2026-10-16 16:00', 'CONCLUIDO', 'Luz do motor acesa', [[15, 140]]),
    agendamento(6, 24, 5, '2026-10-19 14:00', 'EM_ANDAMENTO', 'Carro puxando para a direita', [[16, 520], [15, 140]]),
    agendamento(7, 25, 6, '2026-10-19 08:00', 'EM_ANDAMENTO', 'Troca de óleo programada', [[13, 189.9]]),
    agendamento(13, 21, 2, '2026-10-26 14:00', 'AGENDADO', 'Manutenção preventiva', [[18, 120], [15, 140]]),
    agendamento(1, 3, 1, '2026-10-14 17:00', 'CANCELADO', 'Troca de pastilhas', [[17, 380]]),
  ],
};

type Lista = keyof Dados;
type Registro<L extends Lista> = Dados[L][number];

interface ContextoDados {
  dados: Dados;
  sessao: Usuario | null;
  setSessao: (u: Usuario | null) => void;
  salvar: <L extends Lista>(lista: L, campo: keyof Registro<L> & string, registro: Partial<Registro<L>>) => number;
  excluir: <L extends Lista>(lista: L, campo: keyof Registro<L> & string, id: number) => void;
}

const Contexto = createContext<ContextoDados | null>(null);

// Sem banco: os dados ficam só na memória enquanto o app está aberto.
// Ao fechar/recarregar, voltam para os dados iniciais acima.
export function DadosProvider({ children }: { children: ReactNode }) {
  const [dados, setDados] = useState<Dados>(inicial);
  const [sessao, setSessao] = useState<Usuario | null>(null);

  // Cria (sem id) ou atualiza (com id) um registro. Devolve o id.
  const salvar: ContextoDados['salvar'] = (lista, campo, registro) => {
    const itens = dados[lista] as Record<string, any>[];
    const valor = (registro as Record<string, any>)[campo] as number | undefined;
    const id = valor || Math.max(0, ...itens.map((x) => x[campo] as number)) + 1;
    setDados((d) => {
      const atual = d[lista] as Record<string, any>[];
      const nova = valor
        ? atual.map((x) => (x[campo] === id ? { ...x, ...registro } : x))
        : [...atual, { ...registro, [campo]: id }];
      return { ...d, [lista]: nova };
    });
    return id;
  };

  const excluir: ContextoDados['excluir'] = (lista, campo, id) =>
    setDados((d) => ({ ...d, [lista]: (d[lista] as Record<string, any>[]).filter((x) => x[campo] !== id) }));

  return <Contexto.Provider value={{ dados, sessao, setSessao, salvar, excluir }}>{children}</Contexto.Provider>;
}

export function useDados(): ContextoDados {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error('useDados precisa estar dentro do DadosProvider');
  return contexto;
}

export function listarAgendamentos(dados: Dados): AgendamentoCompleto[] {
  return dados.agendamentos
    .map((a) => {
      const u = dados.usuarios.find((x) => x.id_usuario === a.id_usuario);
      const c = dados.carros.find((x) => x.id_carro === a.id_carro);
      const itens = a.itens.map((i) => ({
        nome: dados.servicos.find((s) => s.id_servico === i.id_servico)?.nome ?? 'Serviço removido',
        preco: i.preco,
      }));
      return {
        ...a,
        cliente: u?.nome_cliente ?? 'Usuário removido',
        veiculo: c ? `${c.marca} ${c.modelo} (${c.placa})` : 'Veículo removido',
        itens,
        total: itens.reduce((t, i) => t + i.preco, 0),
      };
    })
    .sort((a, b) => b.data.localeCompare(a.data));
}

export const status: Record<Status, string> = { AGENDADO: 'Agendado', EM_ANDAMENTO: 'Em andamento', CONCLUIDO: 'Concluído', CANCELADO: 'Cancelado' };

export const dinheiro = (v: number): string => 'R$ ' + Number(v).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const dataHora = (d: string): string => `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)} às ${d.slice(11, 16)}`;

export const mascaraTelefone = (t: string): string => {
  const v = t.replace(/\D/g, '').slice(0, 11);
  if (v.length > 10) return v.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  if (v.length > 6) return v.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
  if (v.length > 2) return v.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
  return v ? '(' + v : '';
};

export const mascaraCpf = (t: string): string =>
  t.replace(/\D/g, '').slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');

export const mascaraData = (t: string): string =>
  t.replace(/\D/g, '').slice(0, 8).replace(/(\d{2})(\d)/, '$1/$2').replace(/(\d{2})\/(\d{2})(\d)/, '$1/$2/$3');

export const mascaraHora = (t: string): string => t.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1:$2');

// Converte "DD/MM/AAAA" + "HH:MM" para o formato guardado nos dados ("AAAA-MM-DD HH:MM").
// Devolve null se a data/hora não existir (ex.: 31/02) e informa se já passou.
export function paraDataHora(data: string, hora: string): { texto: string; passado: boolean } | null {
  if (data.length !== 10 || hora.length !== 5) return null;
  const [d, m, a] = data.split('/').map(Number);
  const [h, min] = hora.split(':').map(Number);
  const dt = new Date(a, m - 1, d, h, min);
  if (h > 23 || min > 59 || dt.getFullYear() !== a || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  const dois = (n: number) => String(n).padStart(2, '0');
  return { texto: `${a}-${dois(m)}-${dois(d)} ${dois(h)}:${dois(min)}`, passado: dt < new Date() };
}
