#!/bin/bash
# gera o PORTUGUÊS das páginas de cada esporte (a mesma moldura da página do futebol, que é escrita à mão em
# _fonte/pt/esportes/futebol/). Só printf e heredoc. Depois, `node _fonte/monta.mjs` monta as páginas publicadas
# (o HTML base em inglês) e o esportes/pagina.js com as quatro línguas. A pasta _fonte não é publicada (o GitHub Pages
# ignora as pastas que começam com _).
R="$(cd "$(dirname "$0")" && pwd)/pt/esportes"
TODOS="futebol:Futebol basquete:Basquete hoquei:Hóquei no gelo beisebol:Beisebol futebol-americano:Futebol americano tenis:Tênis mma:MMA futsal:Futsal volei:Vôlei handebol:Handebol esports:eSports dardos:Dardos criquete:Críquete cavalos:Corrida de cavalos"
outros() { # $1 = slug da página
  local s="" par
  while IFS= read -r par; do [ -z "$par" ] && continue; local sl="${par%%:*}" no="${par#*:}"; [ "$sl" = "$1" ] || s="$s<a href=\"../$sl/\">$no</a>"; done <<EOF
futebol:Futebol
basquete:Basquete
hoquei:Hóquei no gelo
beisebol:Beisebol
futebol-americano:Futebol americano
tenis:Tênis
mma:MMA
futsal:Futsal
volei:Vôlei
handebol:Handebol
esports:eSports
dardos:Dardos
criquete:Críquete
cavalos:Corrida de cavalos
EOF
  printf '%s' "$s"
}
# pagina slug "título" "descrição" "sub" "itens <li>" "linhas <tr>" "estatísticas (html)" "liquidação" "caminho do exemplo"
pagina() {
  local sl=$1 ti=$2 de=$3 su=$4 li=$5 tr=$6 es=$7 lq=$8 ex=$9
  {
    printf '%s\n' '<!DOCTYPE html>' '<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    printf '<title>%s</title>\n<meta name="description" content="%s">\n' "$ti" "$de"
    printf '<link rel="canonical" href="https://eyescoutdata.com/esportes/%s/">\n' "$sl"
    printf '%s\n' '<link rel="alternate" type="text/plain" href="https://api.eyescoutdata.com/llms-full.txt" title="Guia para IAs">' \
      '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800&display=swap">' '<link rel="stylesheet" href="../pagina.css">'
    printf '<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebPage","name":"%s","url":"https://eyescoutdata.com/esportes/%s/","inLanguage":"pt-BR","isPartOf":{"@id":"https://eyescoutdata.com/#site"},"about":{"@id":"https://eyescoutdata.com/#api"}}</script>\n' "$ti" "$sl"
    printf '</head><body data-p="%s">\n' "$sl"
    printf '%s\n' '<header><div class="w"><a class="m" href="../../"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="#34d9c3" stroke-width="9"/><circle cx="50" cy="50" r="16" fill="#34d9c3"/></svg>EYESCOUTDATA</a>' \
      '<select id="lang" aria-label="Idioma"><option value="pt">PT</option><option value="en">EN</option><option value="es">ES</option></select><a class="b" href="../../#entrar" data-t="Entrar">Entrar</a></div></header>'
    printf '<div class="he"><div class="w"><h1 data-t="h1">%s</h1><p data-t="sub">%s</p></div></div>\n' "$ti" "$su"
    printf '%s\n' '<main><div class="w">'
    printf '<section><h2 data-t="cobre">O que vem</h2><ul class="li">\n%s\n</ul></section>\n' "$li"
    printf '<section><h2 data-t="mercados">Mercados</h2><div style="overflow-x:auto"><table><thead><tr><th data-t="cod">Código</th><th data-t="sel">Seleções</th><th data-t="desc">O que é</th></tr></thead><tbody>\n%s\n</tbody></table></div>%s</section>\n' "$tr" "${MN:-<p class=\"nt\" data-t=\"merc_nota\">Os mesmos códigos de mercado e de seleção nas odds e no POST /v1/settle.</p>}"
    printf '<section><h2 data-t="est">Estatísticas</h2>%s</section>\n' "$es"
    printf '<section><h2 data-t="liq">Liquidação de apostas</h2><p data-t="lq">%s</p></section>\n' "$lq"
    printf '<section><h2 data-t="ex">Exemplo</h2><pre><code>curl -H "Authorization: Bearer $EYESCOUT_KEY" \\\n  "https://api.eyescoutdata.com%s"</code></pre><p class="nt" data-t="ex_nota">A sua chave vai no cabeçalho Authorization. A referência completa está em api.eyescoutdata.com/docs.</p></section>\n' "$ex"
    printf '<section><h2 data-t="outros">Outros esportes</h2><nav class="ou" aria-label="Esportes">%s</nav></section>\n' "$(outros "$sl")"
    printf '%s\n' '<div class="cta"><div><h2 data-t="cta">Escolha os seus esportes.</h2><p data-t="ctap">US$ 150 por mês por esporte ou liga. US$ 450 por mês com todos os esportes e os radares.</p></div><div class="bt"><a class="b" href="../../#comprar" data-t="ver">Ver preços</a><a class="b" href="../../comecar/" data-t="comecar">Como começar</a></div></div>' \
      '</div></main>' '<footer><div class="w"><small>© 2026 Eyescoudata LTDA. <span data-t="dir">Todos os direitos reservados.</span></small></div></footer>' \
      '<script src="../pagina.js" defer></script>' '</body></html>'
  } > "$R/$sl/index.html"
}
m() { if [ -n "$5" ]; then printf '<tr><td><code>%s</code></td><td data-t="%s">%s</td><td data-t="%s">%s</td></tr>' "$1" "$5" "$2" "$3" "$4";
  else printf '<tr><td><code>%s</code></td><td><code>%s</code></td><td data-t="%s">%s</td></tr>' "$1" "$2" "$3" "$4"; fi; }
# dardos e críquete: os códigos valem só nas odds (o POST /v1/settle recusa com 422)
SO_ODDS='<p class="nt" data-t="merc_odds">Os códigos de mercado e de seleção das odds. Sem liquidação: o POST /v1/settle recusa as apostas deste esporte.</p>'
b() { printf '<li data-t="%s">%s</li>' "$1" "$2"; }
cod() { printf '<p><code>%s</code></p><p class="nt" data-t="en">%s</p>' "$1" "$2"; }
SEM='<p data-t="en">Ainda sem estatísticas do jogo.</p>'
SIM='Sim: o POST /v1/settle responde ganhou, perdeu, anulada, meio ganho, meia perda ou pendente.'
NAO='Sem liquidação: só dados e odds.'

pagina basquete 'Basquete (NBA) na API EyeScout Data' 'Basquete (NBA) na API EyeScout Data: placar, quarto e relógio ao vivo, pontos por quarto, estatísticas, odds de jogo, tempos e quartos, seções e liquidação.' \
  'Jogos até 7 dias à frente, placar, quarto e relógio ao vivo, pontos por quarto, estatísticas, odds pré-jogo e ao vivo, seções do jogo e liquidação de apostas.' \
  "$(b b1 'Placar, quarto e tempo restante ao vivo (Q3 7:11, OT1 2:05).')$(b b2 'Pontos por quarto ao vivo; os quartos finais na seção periods.')$(b b3 'Estatísticas: arremessos de 2 e de 3, lances livres, faltas e pedidos de tempo.')$(b b4 'Odds pré-jogo e ao vivo do jogo, de cada tempo e de cada quarto.')$(b b5 'Seções do jogo: times, previsões, quartos, estatísticas do time, jogadores, desfalques, análise, escalações, classificação, cronologia, palpite e props.')" \
  "$(m moneyline 'home | away' m1 'Vencedor, com a prorrogação')$(m point_spread 'home | away' m2 'Handicap de pontos, com a linha vista do lado escolhido (home -4.5 = away +4.5)')$(m total_points 'over | under' m3 'Total de pontos (ex.: linha 221.5)')$(m '…_1h, …_2h, …_q1 … _q4' 'home | away · over | under' m4 'Os mesmos três mercados por tempo e por quarto: moneyline_1h, point_spread_2h, total_points_q3…')" \
  '<p><code>two_pointers, three_pointers, free_throws, free_throw_pct, fouls, timeouts</code></p>' "$SIM" '/v1/events?sport=basketball&amp;status=live'

pagina hoquei 'Hóquei no gelo (NHL) na API EyeScout Data' 'Hóquei no gelo (NHL) na API EyeScout Data: placar, período e relógio ao vivo, gols por período, estatísticas, odds pré-jogo e ao vivo e liquidação.' \
  'Jogos até 7 dias à frente, placar, período e relógio ao vivo, gols por período, estatísticas, odds pré-jogo e ao vivo e liquidação de apostas.' \
  "$(b b1 'Período e tempo restante (P2 12:31, OT 3:10); INT no intervalo, SO nos pênaltis.')$(b b2 'Gols por período: P1, P2, P3, depois a prorrogação e os pênaltis.')$(b b3 'Odds pré-jogo; odds ao vivo no mercado 1x2.')$(b b4 'Estatísticas assim que sai o boletim do jogo.')" \
  "$(m moneyline 'home | away' m1 'Vencedor, com prorrogação e pênaltis (pré-jogo)')$(m 1x2 'home | draw | away' m2 'Resultado do tempo normal (60 minutos; as odds ao vivo vêm neste mercado)')$(m point_spread 'home | away' m3 'Puck line, vista do lado escolhido (home -1.5 = away +1.5), com prorrogação e pênaltis')$(m total_points 'over | under' m4 'Total de gols (ex.: linha 6.5), com prorrogação e pênaltis')" \
  "$(cod 'shots_on_goal, power_play_goals, penalty_minutes, hits, blocked_shots, giveaways, takeaways, saves' 'shots_on_goal sempre; as outras assim que sai o boletim do jogo.')" "$SIM" '/v1/events?sport=hockey&amp;status=live'

pagina beisebol 'Beisebol (MLB, NPB, ligas mexicanas) na API EyeScout Data' 'Beisebol na API EyeScout Data: placar e entrada ao vivo, corridas por entrada, situação da jogada, rebatidas e erros, odds e liquidação.' \
  'Jogos até 7 dias à frente, placar e entrada ao vivo, corridas por entrada, a situação da jogada ao vivo, rebatidas e erros, odds pré-jogo e ao vivo e liquidação de apostas.' \
  "$(b b1 'Entrada ao vivo (T5 = alto da 5ª, B5 = baixo da 5ª).')$(b b2 'Corridas por entrada.')$(b b3 'Situação da jogada ao vivo: outs, bolas, strikes e as bases ocupadas.')$(b b4 'Odds pré-jogo e ao vivo.')" \
  "$(m moneyline 'home | away' m1 'Vencedor, com as entradas extras')$(m point_spread 'home | away' m2 'Run line, vista do lado escolhido (home -1.5 = away +1.5)')$(m total_points 'over | under' m3 'Total de corridas (ex.: linha 8.5)')" \
  "$(cod 'hits, errors' 'Por time, do jogo inteiro.')" "$SIM" '/v1/events?sport=baseball&amp;status=live'

pagina futebol-americano 'Futebol americano (NFL, universitário) na API EyeScout Data' 'Futebol americano na API EyeScout Data: placar, quarto e relógio ao vivo, pontos por quarto, situação da jogada, estatísticas do time, odds e liquidação.' \
  'Jogos até 7 dias à frente, placar, quarto e relógio ao vivo, pontos por quarto, a situação da jogada ao vivo, estatísticas do time, odds pré-jogo e ao vivo e liquidação de apostas.' \
  "$(b b1 'Quarto e tempo restante (Q2 8:21, HT, OT 3:10).')$(b b2 'Pontos por quarto.')$(b b3 'Situação da jogada ao vivo: posse, descida, jardas, posição da bola e zona vermelha.')$(b b4 'Odds pré-jogo e ao vivo.')" \
  "$(m moneyline 'home | away' m1 'Vencedor, com a prorrogação; empate devolve a aposta (anulada)')$(m point_spread 'home | away' m2 'Handicap de pontos, visto do lado escolhido (home -3.5 = away +3.5)')$(m total_points 'over | under' m3 'Total de pontos (ex.: linha 44.5)')" \
  "$(cod 'first_downs, total_yards, passing_yards, rushing_yards, turnovers, penalties, penalty_yards, sacks_taken, possession_seconds, third_down_conversions, third_down_attempts, fourth_down_conversions, fourth_down_attempts, red_zone_scores, red_zone_attempts' 'Por time; a posse em segundos.')" "$SIM" '/v1/events?sport=american-football&amp;status=live'

pagina tenis 'Tênis (ATP, WTA) na API EyeScout Data' 'Tênis na API EyeScout Data: placar em sets ao vivo, games por set, estatísticas da partida, odds pré-jogo e ao vivo e liquidação.' \
  'Jogos até 7 dias à frente, placar em sets ao vivo, games por set, estatísticas da partida, odds pré-jogo e ao vivo, como a partida terminou e liquidação de apostas.' \
  "$(b b1 'Set e games ao vivo (S2 4-3).')$(b b2 'Games por set.')$(b b3 'Como a partida terminou: encerrada, abandono ou W.O.')$(b b4 'Odds pré-jogo e ao vivo.')" \
  "$(m moneyline 'home | away' m1 'Vencedor da partida (pré-jogo e ao vivo); no abandono, ganha quem avança; W.O. devolve a aposta (anulada)')$(m point_spread 'home | away' m2 'Handicap de games, visto do lado escolhido (home -2.5 = away +2.5)')$(m total_points 'over | under' m3 'Total de games da partida (ex.: linha 22.5)')" \
  "$(cod 'aces, double_faults, first_serve_pct, first_serve_won_pct, second_serve_won_pct, break_points_saved_pct, break_points_converted_pct, service_points_won_pct, return_points_won_pct, total_points_won_pct' 'Por jogador, da partida inteira.')" "$SIM" '/v1/events?sport=tennis&amp;status=live'

pagina mma 'MMA na API EyeScout Data' 'MMA na API EyeScout Data: lutas até 14 dias à frente, round e relógio ao vivo, estatísticas da luta, odds e liquidação.' \
  'Lutas até 14 dias à frente, round e relógio ao vivo, estatísticas da luta, odds pré-luta e ao vivo, como a luta terminou e liquidação de apostas. Sem placar.' \
  "$(b b1 'Round e tempo ao vivo (R2 3:10).')$(b b2 'Como a luta terminou: KO, SUB, DEC, DQ, NC, DRAW ou OTHER.')$(b b3 'Odds pré-luta e ao vivo.')$(b b4 'O horário de cada luta no card.')" \
  "$(m moneyline 'home | away' m1 'Vencedor da luta; empate ou luta sem resultado devolve a aposta (anulada)')$(m total_points 'over | under' m2 'Total de rounds, pelo tempo da luta (linha de 0.5 a 5; 2.5 = over se passar da metade do round 3)')" \
  "$(cod 'knockdowns, sig_strikes_landed, sig_strikes_attempted, total_strikes_landed, total_strikes_attempted, takedowns_landed, takedowns_attempted, submission_attempts, control_seconds' 'Por lutador; o controle em segundos.')" "$SIM" '/v1/events?sport=mma&amp;status=live'

pagina futsal 'Futsal na API EyeScout Data' 'Futsal na API EyeScout Data: jogos de todas as ligas, placar e tempo ao vivo, gols por tempo, odds pré-jogo e liquidação.' \
  'Jogos até 7 dias à frente em todas as ligas, placar e tempo ao vivo, gols por tempo, odds pré-jogo, como o jogo terminou e liquidação de apostas.' \
  "$(b b1 'Tempo (H1, H2) e placar ao vivo.')$(b b2 'Gols por tempo.')$(b b3 'Odds pré-jogo.')$(b b4 'Como o jogo terminou: encerrado, abandono ou decidido fora de quadra (awarded). As ligas simuladas e virtuais ficam de fora.')" \
  "$(m 1x2 'home | draw | away' m1 'Resultado do tempo normal (dois tempos)')$(m point_spread 'home | away' m2 'Handicap de gols, visto do lado escolhido (home -1.5 = away +1.5), tempo normal')$(m total_points 'over | under' m3 'Total de gols (ex.: linha 5.5), tempo normal')" \
  "$SEM" "$SIM" '/v1/events?sport=futsal'

pagina volei 'Vôlei na API EyeScout Data' 'Vôlei na API EyeScout Data: jogos de todas as ligas, sets e pontos por set ao vivo, odds pré-jogo e liquidação.' \
  'Jogos até 7 dias à frente em todas as ligas, sets e pontos por set ao vivo, odds pré-jogo, como o jogo terminou e liquidação de apostas.' \
  "$(b b1 'Set ao vivo (S3) e sets vencidos.')$(b b2 'Pontos por set.')$(b b3 'Odds pré-jogo.')$(b b4 'Como o jogo terminou: encerrado, abandono ou decidido fora de quadra (awarded). As ligas simuladas e virtuais ficam de fora.')" \
  "$(m moneyline 'home | away' m1 'Vencedor da partida (por sets)')$(m total_points 'over | under' m2 'Total de pontos de todos os sets jogados (ex.: linha 182.5)')" \
  "$SEM" "$SIM" '/v1/events?sport=volleyball'

pagina handebol 'Handebol na API EyeScout Data' 'Handebol na API EyeScout Data: jogos de todas as ligas, placar e tempo ao vivo, gols por tempo, odds pré-jogo e liquidação.' \
  'Jogos até 7 dias à frente em todas as ligas, placar e tempo ao vivo, gols por tempo, odds pré-jogo, como o jogo terminou e liquidação de apostas.' \
  "$(b b1 'Tempo (H1, H2) e placar ao vivo.')$(b b2 'Gols por tempo.')$(b b3 'Odds pré-jogo.')$(b b4 'Como o jogo terminou: encerrado, abandono ou decidido fora de quadra (awarded). As ligas simuladas e virtuais ficam de fora.')" \
  "$(m 1x2 'home | draw | away' m1 'Resultado do tempo normal (dois tempos)')$(m point_spread 'home | away' m2 'Handicap de gols, visto do lado escolhido (home -3.5 = away +3.5), tempo normal')$(m total_points 'over | under' m3 'Total de gols (ex.: linha 55.5), tempo normal')" \
  "$SEM" "$SIM" '/v1/events?sport=handball'

pagina esports 'eSports na API EyeScout Data' 'eSports na API EyeScout Data: partidas de todos os jogos, mapas e placar de cada mapa ao vivo, odds de vencedor e liquidação.' \
  'Partidas até 7 dias à frente em todos os jogos, mapas ao vivo e o placar de cada mapa, odds pré-jogo de vencedor, como a partida terminou e liquidação de apostas.' \
  "$(b b1 'Mapa ao vivo (M2) e mapas vencidos.')$(b b2 'O placar de cada mapa.')$(b b3 'Odds pré-jogo de vencedor.')$(b b4 'Como a partida terminou: encerrada, abandono ou decidida fora do jogo (awarded). As ligas simuladas ficam de fora.')" \
  "$(m moneyline 'home | away' m1 'Vencedor da partida (por mapas)')" \
  "$SEM" "$SIM" '/v1/events?sport=esports'

MN="$SO_ODDS" pagina dardos 'Dardos na API EyeScout Data' 'Dardos na API EyeScout Data: jogos de todas as ligas, placar ao vivo e final e odds de vencedor. Só dados e odds.' \
  'Jogos até 7 dias à frente em todas as ligas, placar ao vivo e final, odds pré-jogo de vencedor e como o jogo terminou. Só dados e odds, sem liquidação.' \
  "$(b b1 'Placar ao vivo e final.')$(b b2 'Odds pré-jogo de vencedor.')$(b b3 'Como o jogo terminou: encerrado, abandono ou decidido fora do jogo (awarded). As ligas simuladas e virtuais ficam de fora.')" \
  "$(m moneyline 'home | away' m1 'Vencedor da partida (só odds; sem liquidação)')" \
  "$SEM" "$NAO" '/v1/events?sport=darts'

MN="$SO_ODDS" pagina criquete 'Críquete na API EyeScout Data' 'Críquete na API EyeScout Data: jogos de todas as ligas, situação do evento e odds de vencedor. Sem placar e sem liquidação.' \
  'Jogos até 7 dias à frente em todas as ligas, a situação do evento e odds pré-jogo de vencedor. Sem placar, sem resultado e sem liquidação.' \
  "$(b b1 'Situação do evento: agendado, ao vivo e encerrado.')$(b b2 'Odds pré-jogo de vencedor.')$(b b3 'As ligas simuladas e virtuais ficam de fora.')" \
  "$(m moneyline 'home | away' m1 'Vencedor da partida (só odds; sem liquidação)')" \
  "$SEM" "$NAO" '/v1/events?sport=cricket'

pagina cavalos 'Corrida de cavalos na API EyeScout Data' 'Corrida de cavalos na API EyeScout Data: cartela da corrida, odds de vencedor antes da largada, colocações finais e liquidação de vencedor e colocado.' \
  'Cartelas das corridas até 2 dias à frente, a situação da corrida, odds de vencedor antes da largada, as colocações finais e liquidação de apostas em vencedor e colocado.' \
  "$(b b1 'Cartela: cada corredor com número, baia, jóquei, treinador, peso e forma; os que não correm, marcados.')$(b b2 'Situação da corrida e odds de vencedor antes da largada.')$(b b3 'Colocações finais, com empates (dead heat).')$(b b4 'A corrida tem corredores e colocações no lugar de mandante, visitante e placar.')" \
  "$(m win 'id do corredor' m1 'O corredor chega em primeiro (no dead heat, ganha com dead_heat_factor)' sr)$(m place 'id do corredor' m2 'O corredor chega dentro dos lugares pagos (anulada na corrida sem mercado de colocado)' sr)" \
  '<p data-t="en">Sem estatísticas.</p>' 'Sim, em vencedor e colocado: o POST /v1/settle responde ganhou (com dead_heat_factor), perdeu, anulada ou pendente.' '/v1/events?sport=horse-racing'
echo feito
