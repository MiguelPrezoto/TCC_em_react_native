import { useState } from 'react';
import { View } from 'react-native';
import { Tela, Cabecalho, CardAgendamento, Pilulas, Vazio } from '../componentes';
import { useDados, listarAgendamentos, status } from '../dados';
import type { PropsTela, Status } from '../tipos';

export default function Agendamentos(props: PropsTela) {
  const { dados } = useDados();
  const [filtro, setFiltro] = useState<Status | 'todos'>('todos');
  const lista = listarAgendamentos(dados).filter((a) => filtro === 'todos' || a.status === filtro);

  return (
    <Tela {...props}>
      <Cabecalho icone="calendar-days" titulo="Todos os Agendamentos" />
      <Pilulas valor={filtro} onChange={setFiltro} opcoes={[['todos', 'Todos'], ...(Object.entries(status) as [Status, string][])]} />

      {lista.length === 0 && <Vazio icone="calendar-xmark" texto="Nenhum agendamento encontrado." />}

      <View style={{ gap: 18 }}>
        {lista.map((a) => (
          <CardAgendamento key={a.id_agendamento} a={a} />
        ))}
      </View>
    </Tela>
  );
}
