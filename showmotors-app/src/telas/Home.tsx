import type { ComponentType } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Tela, Card, Icone, s, DESTAQUE, type NomeIcone } from '../componentes';
import { useDados } from '../dados';
import type { NivelLogin, NomeTela, PropsTela } from '../tipos';

// Cartão: [tela, ícone, título, texto].
type Atalho = [NomeTela, NomeIcone, string, string];
type PropsConteudo = { ir: PropsTela['ir'] };

// Cartões clicáveis em grade (usados pelos dois níveis).
const Cartoes = ({ itens, ir }: { itens: Atalho[]; ir: PropsTela['ir'] }) => (
  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 24 }}>
    {itens.map(([destino, icone, titulo, texto]) => (
      <Pressable key={destino} onPress={() => ir(destino)} style={{ flexGrow: 1, flexBasis: 260 }}>
        <Card>
          <Icone nome={icone} tamanho={26} cor={DESTAQUE} />
          <Text style={[s.h3, { marginTop: 14 }]}>{titulo}</Text>
          <Text style={s.cinza}>{texto}</Text>
        </Card>
      </Pressable>
    ))}
  </View>
);

function HomeAdm({ ir }: PropsConteudo) {
  const { dados } = useDados();
  return (
    <Cartoes
      ir={ir}
      itens={[
        ['agendamentos', 'calendar-days', 'Agendamentos', `${dados.agendamentos.length} cadastrados`],
        ['usuarios', 'users', 'Usuários', `${dados.usuarios.length} cadastrados`],
        ['servicos', 'gear', 'Serviços', `${dados.servicos.length} cadastrados`],
      ]}
    />
  );
}

function HomeFuncionario({ ir }: PropsConteudo) {
  const { dados } = useDados();
  const abertos = dados.agendamentos.filter((a) => a.status === 'AGENDADO' || a.status === 'EM_ANDAMENTO').length;
  return <Cartoes ir={ir} itens={[['agendamentos', 'calendar-days', 'Agendamentos', `${abertos} em aberto`]]} />;
}

const PAPEIS: Record<NivelLogin, [string, ComponentType<PropsConteudo>]> = {
  ADM: ['Administrador', HomeAdm],
  FUNCIONARIO: ['Funcionário', HomeFuncionario],
};

export default function Home(props: PropsTela) {
  const { sessao } = useDados();
  if (!sessao || sessao.nivel_acesso === 'CLIENTE') return null;
  const [papel, Conteudo] = PAPEIS[sessao.nivel_acesso];

  return (
    <Tela {...props}>
      <Text style={s.h2}>Olá, {sessao.nome_cliente}!</Text>
      <Text style={[s.cinza, { marginBottom: 24 }]}>Você está logado como {papel}.</Text>
      <Conteudo ir={props.ir} />
    </Tela>
  );
}
