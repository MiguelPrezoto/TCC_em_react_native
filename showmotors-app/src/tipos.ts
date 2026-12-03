// Tipos usados em todo o app.

export type Nivel = 'ADM' | 'FUNCIONARIO' | 'CLIENTE';

// Níveis que podem fazer login (cliente é só cadastro).
export type NivelLogin = Exclude<Nivel, 'CLIENTE'>;

export type Status = 'AGENDADO' | 'EM_ANDAMENTO' | 'CONCLUIDO' | 'CANCELADO';

export interface Usuario {
  id_usuario: number;
  nome_cliente: string;
  nome_usuario: string;
  email: string;
  telefone: string;
  celular: string;
  cpf: string;
  nivel_acesso: Nivel;
  senha: string;
}

export interface Carro {
  id_carro: number;
  id_usuario: number;
  marca: string;
  modelo: string;
  placa: string;
}

export interface Servico {
  id_servico: number;
  nome: string;
  preco: number;
  descricao: string;
}

export interface ItemAgendamento {
  id_servico: number;
  preco: number;
}

export interface Agendamento {
  id_agendamento: number;
  id_usuario: number;
  id_carro: number;
  data: string; // "AAAA-MM-DD HH:MM"
  status: Status;
  descricao: string;
  itens: ItemAgendamento[];
}

export interface Dados {
  usuarios: Usuario[];
  carros: Carro[];
  servicos: Servico[];
  agendamentos: Agendamento[];
}

// Agendamento já com nome do cliente, veículo, nomes dos serviços e total.
export interface AgendamentoCompleto extends Omit<Agendamento, 'itens'> {
  cliente: string;
  veiculo: string;
  itens: { nome: string; preco: number }[];
  total: number;
}

export type NomeTela = 'login' | 'home' | 'sobre' | 'agendamentos' | 'relatorios' | 'usuarios' | 'servicos';

// Props que toda tela recebe do App.
export interface PropsTela {
  tela: NomeTela;
  ir: (tela: NomeTela) => void;
}
