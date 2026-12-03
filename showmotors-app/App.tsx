import { useState, type ComponentType } from 'react';
import { StatusBar } from 'expo-status-bar';
import { DadosProvider, useDados } from './src/dados';
import { menus } from './src/componentes';
import type { NomeTela, PropsTela } from './src/tipos';
import Login from './src/telas/Login';
import Home from './src/telas/Home';
import Agendamentos from './src/telas/Agendamentos';
import Relatorios from './src/telas/Relatorios';
import Usuarios from './src/telas/Usuarios';
import Servicos from './src/telas/Servicos';
import Sobre from './src/telas/Sobre';

const telas: Record<NomeTela, ComponentType<PropsTela>> = {
  login: Login, home: Home, sobre: Sobre,
  agendamentos: Agendamentos, relatorios: Relatorios, usuarios: Usuarios, servicos: Servicos,
};

function Navegacao() {
  const { sessao } = useDados();
  const [tela, setTela] = useState<NomeTela>('login');

  // Sem login: só "login" e "sobre". Logado: só as telas do menu do seu nível (ou "home").
  let atual: NomeTela = tela;
  if (!sessao || sessao.nivel_acesso === 'CLIENTE') atual = tela === 'sobre' ? 'sobre' : 'login';
  else if (tela !== 'home' && !menus[sessao.nivel_acesso].some(([, destino]) => destino === tela)) atual = 'home';

  const Tela = telas[atual];
  return <Tela tela={atual} ir={setTela} />;
}

export default function App() {
  return (
    <DadosProvider>
      <StatusBar style="light" />
      <Navegacao />
    </DadosProvider>
  );
}
