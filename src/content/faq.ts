export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Como configurar o Zuxo Player via Xtream Codes ou lista M3U?",
    a: "Abra o Zuxo Player no seu aparelho, escolha login Xtream Codes ou URL M3U e insira o servidor, usuário e senha enviados após a ativação. O guia EPG carrega automaticamente.",
  },
  {
    q: "Em quais dispositivos o Zuxo Player tem melhor desempenho?",
    a: "O Zuxo Player roda com zapping rápido em TV Box Android, Fire TV Stick, smartphones Android/iPhone e Smart TVs compatíveis com listas IPTV.",
  },
  {
    q: "Como pedir o teste grátis de 4 horas do Zuxo Player?",
    a: "Clique no botão de teste grátis e fale no WhatsApp. Liberamos o acesso completo por 4 horas sem pedir cartão para você testar canais, séries e VOD.",
  },
  {
    q: "Quantas telas funcionam ao mesmo tempo no Zuxo Player?",
    a: "Todos os planos (Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300) incluem 2 telas simultâneas na mesma assinatura.",
  },
  {
    q: "O Zuxo Player permite organizar favoritos e bloquear canais +18?",
    a: "Sim. Você cria sua lista de canais favoritos, continua séries de onde parou e ativa senha parental para proteger o conteúdo adulto.",
  },
  {
    q: "O suporte ajuda na primeira configuração do Zuxo Player?",
    a: "Sim. Nossa equipe orienta passo a passo pelo WhatsApp até os canais abrirem perfeitamente no seu aparelho.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Quantas telas posso conectar simultaneamente?",
    a: "O plano padrão do Zuxo Player acompanha 1 conexão simultânea de alta qualidade. Se você deseja conectar múltiplas TVs ou compartilhar com sua família em outros aparelhos, basta solicitar pontos adicionais com desconto pelo WhatsApp.",
  },
  {
    q: "Qual a velocidade de internet recomendada para o Zuxo Player?",
    a: "Recomendamos no mínimo 10 Mbps para canais em HD e 30 Mbps estáveis para transmissões em 4K Ultra HD. Recomendamos conectar a Smart TV ou TV Box via cabo de rede (Ethernet) ou na rede Wi-Fi 5 GHz para máxima performance.",
  },
  {
    q: "Consigo organizar canais favoritos e controle dos pais?",
    a: "Com certeza. O Zuxo Player conta com sistema intuitivo de favoritos, busca inteligente de conteúdos por gênero ou ator, guia eletrônico de programação (EPG) e controle parental com senha para canais adultos.",
  },
  {
    q: "Como renovar minha assinatura do Zuxo Player?",
    a: "A renovação é rápida e sem burocracia. Próximo à data de vencimento, você pode renovar diretamente pelo nosso WhatsApp. Seu acesso é prolongado sem perda de configurações ou listas salvas.",
  },
];
