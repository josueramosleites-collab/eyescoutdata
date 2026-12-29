// páginas de cada esporte e o /comecar/: o português está no HTML (o que os buscadores e as IAs leem); aqui ficam o inglês e o
// espanhol, trocados pelo mesmo seletor de idioma do site (a mesma escolha guardada em esd.l). Tudo sai do que a API documenta.
{
const C = {
  en: { Entrar: 'Sign in', cobre: 'What you get', mercados: 'Markets', merc_nota: 'The same market and selection codes in the odds and in POST /v1/settle.', cod: 'Code', sel: 'Selections', desc: 'What it is',
    est: 'Statistics', liq: 'Bet settlement', ex: 'Example', ex_nota: 'Your key goes in the Authorization header. The full reference is at api.eyescoutdata.com/docs.', outros: 'Other sports', esps: 'Sports',
    cta: 'Choose your sports.', ctap: 'US$ 150 per month per sport or league. US$ 450 per month with every sport and the radars.', ver: 'See prices', comecar: 'How to start', dir: 'All rights reserved.',
    merc_odds: 'The market and selection codes of the odds. Not settled: POST /v1/settle refuses bets on this sport.', sr: 'runner id' },
  es: { Entrar: 'Entrar', cobre: 'Qué recibes', mercados: 'Mercados', merc_nota: 'Los mismos códigos de mercado y selección en las cuotas y en POST /v1/settle.', cod: 'Código', sel: 'Selecciones', desc: 'Qué es',
    est: 'Estadísticas', liq: 'Liquidación de apuestas', ex: 'Ejemplo', ex_nota: 'Tu clave va en el encabezado Authorization. La referencia completa está en api.eyescoutdata.com/docs.', outros: 'Otros deportes', esps: 'Deportes',
    cta: 'Elige tus deportes.', ctap: 'US$ 150 al mes por deporte o liga. US$ 450 al mes con todos los deportes y los radares.', ver: 'Ver precios', comecar: 'Cómo empezar', dir: 'Todos los derechos reservados.',
    merc_odds: 'Los códigos de mercado y selección de las cuotas. Sin liquidación: POST /v1/settle rechaza las apuestas de este deporte.', sr: 'id del corredor' },
};
const SIM = { en: 'Yes: POST /v1/settle answers won, lost, void, half won, half lost or pending.', es: 'Sí: POST /v1/settle responde ganada, perdida, anulada, medio ganada, medio perdida o pendiente.' };
const NAO = { en: 'Not settled: data and odds only.', es: 'Sin liquidación: solo datos y cuotas.' };
const SEM_EST = { en: 'No match statistics yet.', es: 'Todavía sin estadísticas del partido.' };
const P = {
  futebol: {
    en: { h1: 'Football in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead, live score and minute, statistics, pre-match and live odds, match sections and bet settlement.',
      b1: "Live score and minute, with added time (67', 45+2').", b2: 'Statistics: shots, attacks, dangerous attacks, possession, corners, cards, fouls, saves, offsides and xG.', b3: 'Pre-match and live odds by market and line, with suspended state.',
      b4: 'Match sections: score predictions, overview, expected goals (xG), pick, standings, injuries, lineups, players, timeline, pressure and referee.', b5: 'Settlement of pre-match and live bets (live bets send the score and minute of the entry).',
      m1: 'Full-time result. Also 1x2_1h and 1x2_2h', m2: 'Draw no bet', m3: 'Total goals (e.g. line 2.5). Also total_goals_1h and total_goals_2h', m4: 'Asian total goals (quarter lines such as 2.75)', m5: 'Asian handicap, line as seen from the chosen side (home -0.75 = away +0.75)', m6: 'Both teams to score. Also btts_1h and btts_2h', m7: 'Total corners. Also total_corners_1h and asian_total_corners', lq: SIM.en },
    es: { h1: 'Fútbol en la API EyeScout Data', sub: 'Partidos hasta 7 días antes, marcador y minuto en vivo, estadísticas, cuotas prepartido y en vivo, secciones del partido y liquidación de apuestas.',
      b1: "Marcador y minuto en vivo, con el tiempo añadido (67', 45+2').", b2: 'Estadísticas: tiros, ataques, ataques peligrosos, posesión, córners, tarjetas, faltas, atajadas, fueras de juego y xG.', b3: 'Cuotas prepartido y en vivo por mercado y línea, con el estado de suspendida.',
      b4: 'Secciones del partido: marcador probable, resumen, goles esperados (xG), pronóstico, clasificación, bajas, alineaciones, jugadores, cronología, presión y árbitro.', b5: 'Liquidación de apuestas prepartido y en vivo (las en vivo mandan el marcador y el minuto de la entrada).',
      m1: 'Resultado final. También 1x2_1h y 1x2_2h', m2: 'Empate no válido', m3: 'Total de goles (ej.: línea 2.5). También total_goals_1h y total_goals_2h', m4: 'Total asiático de goles (líneas de cuarto, como 2.75)', m5: 'Hándicap asiático, la línea vista desde el lado elegido (home -0.75 = away +0.75)', m6: 'Ambos marcan. También btts_1h y btts_2h', m7: 'Total de córners. También total_corners_1h y asian_total_corners', lq: SIM.es } },
  basquete: {
    en: { h1: 'Basketball (NBA) in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead, live score, quarter and clock, points per quarter, statistics, pre-match and live odds, game sections and bet settlement.',
      b1: 'Live score, quarter and time left (Q3 7:11, OT1 2:05).', b2: 'Points per quarter while live; the final quarters in the periods section.', b3: 'Statistics: 2- and 3-point field goals, free throws, fouls and timeouts.',
      b4: 'Pre-match and live odds for the game, each half and each quarter.', b5: 'Game sections: teams, predictions, periods, team box, players, injuries, analysis, lineups, standings, timeline, pick and props.',
      m1: 'Winner, overtime included', m2: 'Point spread, line as seen from the chosen side (home -4.5 = away +4.5)', m3: 'Total points (e.g. line 221.5)', m4: 'The same three markets per half and per quarter: moneyline_1h, point_spread_2h, total_points_q3…', lq: SIM.en },
    es: { h1: 'Baloncesto (NBA) en la API EyeScout Data', sub: 'Partidos hasta 7 días antes, marcador, cuarto y reloj en vivo, puntos por cuarto, estadísticas, cuotas prepartido y en vivo, secciones del partido y liquidación de apuestas.',
      b1: 'Marcador, cuarto y tiempo restante en vivo (Q3 7:11, OT1 2:05).', b2: 'Puntos por cuarto en vivo; los cuartos finales en la sección periods.', b3: 'Estadísticas: tiros de 2 y de 3, tiros libres, faltas y tiempos muertos.',
      b4: 'Cuotas prepartido y en vivo del partido, de cada mitad y de cada cuarto.', b5: 'Secciones del partido: equipos, predicciones, cuartos, estadísticas del equipo, jugadores, bajas, análisis, alineaciones, clasificación, cronología, pronóstico y props.',
      m1: 'Ganador, prórroga incluida', m2: 'Hándicap de puntos, la línea vista desde el lado elegido (home -4.5 = away +4.5)', m3: 'Total de puntos (ej.: línea 221.5)', m4: 'Los mismos tres mercados por mitad y por cuarto: moneyline_1h, point_spread_2h, total_points_q3…', lq: SIM.es } },
  hoquei: {
    en: { h1: 'Ice hockey (NHL) in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead, live score, period and clock, goals per period, statistics, pre-match and live odds and bet settlement.',
      b1: 'Period and time left (P2 12:31, OT 3:10); INT in the intermission, SO in the shootout.', b2: 'Goals per period: P1, P2, P3, then overtime and shootout.', b3: 'Pre-match odds; live odds in the 1x2 market.', b4: 'Statistics once the box score is in.',
      m1: 'Winner, overtime and shootout included (pre-match)', m2: 'Result after regulation time (60 minutes; live odds come in this market)', m3: 'Puck line, as seen from the chosen side (home -1.5 = away +1.5), overtime and shootout included', m4: 'Total goals (e.g. line 6.5), overtime and shootout included',
      en: 'shots_on_goal always; the others once the box score is in.', lq: SIM.en },
    es: { h1: 'Hockey sobre hielo (NHL) en la API EyeScout Data', sub: 'Partidos hasta 7 días antes, marcador, periodo y reloj en vivo, goles por periodo, estadísticas, cuotas prepartido y en vivo y liquidación de apuestas.',
      b1: 'Periodo y tiempo restante (P2 12:31, OT 3:10); INT en el descanso, SO en los penaltis.', b2: 'Goles por periodo: P1, P2, P3, luego prórroga y penaltis.', b3: 'Cuotas prepartido; cuotas en vivo en el mercado 1x2.', b4: 'Estadísticas en cuanto sale el resumen del partido.',
      m1: 'Ganador, prórroga y penaltis incluidos (prepartido)', m2: 'Resultado del tiempo reglamentario (60 minutos; las cuotas en vivo vienen en este mercado)', m3: 'Puck line, visto desde el lado elegido (home -1.5 = away +1.5), prórroga y penaltis incluidos', m4: 'Total de goles (ej.: línea 6.5), prórroga y penaltis incluidos',
      en: 'shots_on_goal siempre; las demás cuando sale el resumen del partido.', lq: SIM.es } },
  beisebol: {
    en: { h1: 'Baseball (MLB, NPB, Mexican leagues) in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead, live score and inning, runs per inning, the live play situation, hits and errors, pre-match and live odds and bet settlement.',
      b1: 'Live inning (T5 = top of the 5th, B5 = bottom of the 5th).', b2: 'Runs per inning.', b3: 'Live play situation: outs, balls, strikes and the bases taken.', b4: 'Pre-match and live odds.',
      m1: 'Winner, extra innings included', m2: 'Run line, as seen from the chosen side (home -1.5 = away +1.5)', m3: 'Total runs (e.g. line 8.5)', en: 'Per team, for the whole game.', lq: SIM.en },
    es: { h1: 'Béisbol (MLB, NPB, ligas mexicanas) en la API EyeScout Data', sub: 'Partidos hasta 7 días antes, marcador y entrada en vivo, carreras por entrada, la situación de la jugada en vivo, hits y errores, cuotas prepartido y en vivo y liquidación de apuestas.',
      b1: 'Entrada en vivo (T5 = alta de la 5.ª, B5 = baja de la 5.ª).', b2: 'Carreras por entrada.', b3: 'Situación de la jugada en vivo: outs, bolas, strikes y bases ocupadas.', b4: 'Cuotas prepartido y en vivo.',
      m1: 'Ganador, entradas extra incluidas', m2: 'Run line, visto desde el lado elegido (home -1.5 = away +1.5)', m3: 'Total de carreras (ej.: línea 8.5)', en: 'Por equipo, del partido entero.', lq: SIM.es } },
  'futebol-americano': {
    en: { h1: 'American football (NFL, college) in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead, live score, quarter and clock, points per quarter, the live play situation, team statistics, pre-match and live odds and bet settlement.',
      b1: 'Quarter and time left (Q2 8:21, HT, OT 3:10).', b2: 'Points per quarter.', b3: 'Live play situation: possession, down, distance, ball position and red zone.', b4: 'Pre-match and live odds.',
      m1: 'Winner, overtime included; a tie returns the stake (void)', m2: 'Point spread, as seen from the chosen side (home -3.5 = away +3.5)', m3: 'Total points (e.g. line 44.5)', en: 'Per team; possession in seconds.', lq: SIM.en },
    es: { h1: 'Fútbol americano (NFL, universitario) en la API EyeScout Data', sub: 'Partidos hasta 7 días antes, marcador, cuarto y reloj en vivo, puntos por cuarto, la situación de la jugada en vivo, estadísticas del equipo, cuotas prepartido y en vivo y liquidación de apuestas.',
      b1: 'Cuarto y tiempo restante (Q2 8:21, HT, OT 3:10).', b2: 'Puntos por cuarto.', b3: 'Situación de la jugada en vivo: posesión, down, distancia, posición del balón y zona roja.', b4: 'Cuotas prepartido y en vivo.',
      m1: 'Ganador, prórroga incluida; un empate devuelve la apuesta (anulada)', m2: 'Hándicap de puntos, visto desde el lado elegido (home -3.5 = away +3.5)', m3: 'Total de puntos (ej.: línea 44.5)', en: 'Por equipo; posesión en segundos.', lq: SIM.es } },
  tenis: {
    en: { h1: 'Tennis (ATP, WTA) in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead, live score in sets, games per set, match statistics, pre-match and live odds, how the match ended and bet settlement.',
      b1: 'Live set and games (S2 4-3).', b2: 'Games per set.', b3: 'How the match ended: finished, retired or walkover.', b4: 'Pre-match and live odds.',
      m1: 'Match winner (pre-match and live); on retirement, the player who advances wins; a walkover returns the stake (void)', m2: 'Games handicap, as seen from the chosen side (home -2.5 = away +2.5)', m3: 'Total games in the match (e.g. line 22.5)', en: 'Per player, for the whole match.', lq: SIM.en },
    es: { h1: 'Tenis (ATP, WTA) en la API EyeScout Data', sub: 'Partidos hasta 7 días antes, marcador en sets en vivo, juegos por set, estadísticas del partido, cuotas prepartido y en vivo, cómo terminó el partido y liquidación de apuestas.',
      b1: 'Set y juegos en vivo (S2 4-3).', b2: 'Juegos por set.', b3: 'Cómo terminó el partido: terminado, retiro o walkover.', b4: 'Cuotas prepartido y en vivo.',
      m1: 'Ganador del partido (prepartido y en vivo); en un retiro gana quien avanza; un walkover devuelve la apuesta (anulada)', m2: 'Hándicap de juegos, visto desde el lado elegido (home -2.5 = away +2.5)', m3: 'Total de juegos del partido (ej.: línea 22.5)', en: 'Por jugador, del partido entero.', lq: SIM.es } },
  mma: {
    en: { h1: 'MMA in the EyeScout Data API', sub: 'Fights up to 14 days ahead, round and clock while live, fight statistics, pre-fight and live odds, how the fight ended and bet settlement. No score.',
      b1: 'Live round and time (R2 3:10).', b2: 'How the fight ended: KO, SUB, DEC, DQ, NC, DRAW or OTHER.', b3: 'Pre-fight and live odds.', b4: 'The card time of each fight.',
      m1: 'Fight winner; a draw or a no contest returns the stake (void)', m2: 'Total rounds, by the fight time (line 0.5 to 5; 2.5 = over if it passes the middle of round 3)', en: 'Per fighter; control in seconds.', lq: SIM.en },
    es: { h1: 'MMA en la API EyeScout Data', sub: 'Peleas hasta 14 días antes, asalto y reloj en vivo, estadísticas de la pelea, cuotas prepelea y en vivo, cómo terminó la pelea y liquidación de apuestas. Sin marcador.',
      b1: 'Asalto y tiempo en vivo (R2 3:10).', b2: 'Cómo terminó la pelea: KO, SUB, DEC, DQ, NC, DRAW u OTHER.', b3: 'Cuotas prepelea y en vivo.', b4: 'La hora de cada pelea en la cartelera.',
      m1: 'Ganador de la pelea; un empate o un sin resultado devuelve la apuesta (anulada)', m2: 'Total de asaltos, por el tiempo de la pelea (línea 0.5 a 5; 2.5 = over si pasa de la mitad del asalto 3)', en: 'Por peleador; control en segundos.', lq: SIM.es } },
  futsal: {
    en: { h1: 'Futsal in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead in every league, live score and half, goals per half, pre-match odds, how the match ended and bet settlement.',
      b1: 'Live half (H1, H2) and score.', b2: 'Goals per half.', b3: 'Pre-match odds.', b4: 'How the match ended: finished, retired or awarded. Simulated and virtual leagues are left out.',
      m1: 'Result after regulation time (two halves)', m2: 'Goal handicap, as seen from the chosen side (home -1.5 = away +1.5), regulation time', m3: 'Total goals (e.g. line 5.5), regulation time', en: SEM_EST.en, lq: SIM.en },
    es: { h1: 'Fútbol sala en la API EyeScout Data', sub: 'Partidos hasta 7 días antes en todas las ligas, marcador y mitad en vivo, goles por mitad, cuotas prepartido, cómo terminó el partido y liquidación de apuestas.',
      b1: 'Mitad (H1, H2) y marcador en vivo.', b2: 'Goles por mitad.', b3: 'Cuotas prepartido.', b4: 'Cómo terminó el partido: terminado, retiro o adjudicado. Las ligas simuladas y virtuales quedan fuera.',
      m1: 'Resultado del tiempo reglamentario (dos mitades)', m2: 'Hándicap de goles, visto desde el lado elegido (home -1.5 = away +1.5), tiempo reglamentario', m3: 'Total de goles (ej.: línea 5.5), tiempo reglamentario', en: SEM_EST.es, lq: SIM.es } },
  handebol: {
    en: { h1: 'Handball in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead in every league, live score and half, goals per half, pre-match odds, how the match ended and bet settlement.',
      b1: 'Live half (H1, H2) and score.', b2: 'Goals per half.', b3: 'Pre-match odds.', b4: 'How the match ended: finished, retired or awarded. Simulated and virtual leagues are left out.',
      m1: 'Result after regulation time (two halves)', m2: 'Goal handicap, as seen from the chosen side (home -3.5 = away +3.5), regulation time', m3: 'Total goals (e.g. line 55.5), regulation time', en: SEM_EST.en, lq: SIM.en },
    es: { h1: 'Balonmano en la API EyeScout Data', sub: 'Partidos hasta 7 días antes en todas las ligas, marcador y mitad en vivo, goles por mitad, cuotas prepartido, cómo terminó el partido y liquidación de apuestas.',
      b1: 'Mitad (H1, H2) y marcador en vivo.', b2: 'Goles por mitad.', b3: 'Cuotas prepartido.', b4: 'Cómo terminó el partido: terminado, retiro o adjudicado. Las ligas simuladas y virtuales quedan fuera.',
      m1: 'Resultado del tiempo reglamentario (dos mitades)', m2: 'Hándicap de goles, visto desde el lado elegido (home -3.5 = away +3.5), tiempo reglamentario', m3: 'Total de goles (ej.: línea 55.5), tiempo reglamentario', en: SEM_EST.es, lq: SIM.es } },
  volei: {
    en: { h1: 'Volleyball in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead in every league, live sets and points per set, pre-match odds, how the match ended and bet settlement.',
      b1: 'Live set (S3) and sets won.', b2: 'Points per set.', b3: 'Pre-match odds.', b4: 'How the match ended: finished, retired or awarded. Simulated and virtual leagues are left out.',
      m1: 'Match winner (by sets)', m2: 'Total points of all sets played (e.g. line 182.5)', en: SEM_EST.en, lq: SIM.en },
    es: { h1: 'Voleibol en la API EyeScout Data', sub: 'Partidos hasta 7 días antes en todas las ligas, sets en vivo y puntos por set, cuotas prepartido, cómo terminó el partido y liquidación de apuestas.',
      b1: 'Set en vivo (S3) y sets ganados.', b2: 'Puntos por set.', b3: 'Cuotas prepartido.', b4: 'Cómo terminó el partido: terminado, retiro o adjudicado. Las ligas simuladas y virtuales quedan fuera.',
      m1: 'Ganador del partido (por sets)', m2: 'Total de puntos de todos los sets jugados (ej.: línea 182.5)', en: SEM_EST.es, lq: SIM.es } },
  esports: {
    en: { h1: 'eSports in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead in every game title, live maps and the score of each map, pre-match winner odds, how the match ended and bet settlement.',
      b1: 'Live map (M2) and maps won.', b2: 'The score of each map.', b3: 'Pre-match winner odds.', b4: 'How the match ended: finished, retired or awarded. Simulated leagues are left out.',
      m1: 'Match winner (by maps)', en: SEM_EST.en, lq: SIM.en },
    es: { h1: 'eSports en la API EyeScout Data', sub: 'Partidos hasta 7 días antes en todos los juegos, mapas en vivo y el marcador de cada mapa, cuotas prepartido de ganador, cómo terminó el partido y liquidación de apuestas.',
      b1: 'Mapa en vivo (M2) y mapas ganados.', b2: 'El marcador de cada mapa.', b3: 'Cuotas prepartido de ganador.', b4: 'Cómo terminó el partido: terminado, retiro o adjudicado. Las ligas simuladas quedan fuera.',
      m1: 'Ganador del partido (por mapas)', en: SEM_EST.es, lq: SIM.es } },
  dardos: {
    en: { h1: 'Darts in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead in every league, live and final score, pre-match winner odds and how the match ended. Data and odds only, no settlement.',
      b1: 'Live and final score.', b2: 'Pre-match winner odds.', b3: 'How the match ended: finished, retired or awarded. Simulated and virtual leagues are left out.',
      m1: 'Match winner (odds only; not settled)', en: SEM_EST.en, lq: NAO.en },
    es: { h1: 'Dardos en la API EyeScout Data', sub: 'Partidos hasta 7 días antes en todas las ligas, marcador en vivo y final, cuotas prepartido de ganador y cómo terminó el partido. Solo datos y cuotas, sin liquidación.',
      b1: 'Marcador en vivo y final.', b2: 'Cuotas prepartido de ganador.', b3: 'Cómo terminó el partido: terminado, retiro o adjudicado. Las ligas simuladas y virtuales quedan fuera.',
      m1: 'Ganador del partido (solo cuotas; sin liquidación)', en: SEM_EST.es, lq: NAO.es } },
  criquete: {
    en: { h1: 'Cricket in the EyeScout Data API', sub: 'Fixtures up to 7 days ahead in every league, event status and pre-match winner odds. No score, no result and no settlement.',
      b1: 'Event status: scheduled, live and finished.', b2: 'Pre-match winner odds.', b3: 'Simulated and virtual leagues are left out.',
      m1: 'Match winner (odds only; not settled)', en: SEM_EST.en, lq: NAO.en },
    es: { h1: 'Críquet en la API EyeScout Data', sub: 'Partidos hasta 7 días antes en todas las ligas, el estado del evento y cuotas prepartido de ganador. Sin marcador, sin resultado y sin liquidación.',
      b1: 'Estado del evento: programado, en vivo y terminado.', b2: 'Cuotas prepartido de ganador.', b3: 'Las ligas simuladas y virtuales quedan fuera.',
      m1: 'Ganador del partido (solo cuotas; sin liquidación)', en: SEM_EST.es, lq: NAO.es } },
  cavalos: {
    en: { h1: 'Horse racing in the EyeScout Data API', sub: 'Race cards up to 2 days ahead, race status, win odds before the off, the final placings and settlement of win and place bets.',
      b1: 'Race card: every runner with number, draw, jockey, trainer, weight and form; non-runners marked.', b2: 'Race status and win odds before the off.', b3: 'Final placings, with dead heats.', b4: 'A race has runners and placings instead of home, away and score.',
      m1: 'The runner finishes first (a dead heat is won with dead_heat_factor)', m2: 'The runner finishes within the places paid (void in a race with no place market)', en: 'No statistics.', lq: 'Yes, for win and place: POST /v1/settle answers won (with dead_heat_factor), lost, void or pending.' },
    es: { h1: 'Carreras de caballos en la API EyeScout Data', sub: 'Programas de carreras hasta 2 días antes, el estado de la carrera, cuotas de ganador antes de la salida, las posiciones finales y liquidación de apuestas a ganador y a colocado.',
      b1: 'Programa: cada corredor con número, cajón, jinete, entrenador, peso y forma; los retirados marcados.', b2: 'Estado de la carrera y cuotas de ganador antes de la salida.', b3: 'Posiciones finales, con empates (dead heat).', b4: 'Una carrera tiene corredores y posiciones en lugar de local, visitante y marcador.',
      m1: 'El corredor llega primero (un dead heat se gana con dead_heat_factor)', m2: 'El corredor llega dentro de los puestos pagados (anulada en una carrera sin mercado de colocado)', en: 'Sin estadísticas.', lq: 'Sí, a ganador y a colocado: POST /v1/settle responde ganada (con dead_heat_factor), perdida, anulada o pendiente.' } },
  comecar: {
    en: { h1: 'How to start with the EyeScout Data API', sub: 'From the purchase to the first answer in a few minutes, with REST, the live push or an AI agent.',
      p1t: 'Buy at eyescoutdata.com', p1: 'Choose one sport or league (US$ 150 per month) or everything (US$ 450 per month), monthly or yearly with 20% off. You pay by card, no sales call.',
      p2t: 'Get your key', p2: 'Sign in at eyescoutdata.com with the e-mail of the purchase: your project and your API key are in your account.',
      p3t: 'Make the first request', p3: 'Send the key in the Authorization header (Bearer) or in x-api-key.',
      p4t: 'Seal the key to your server', p4: 'Call POST /v1/account/ips once, from your server: that unlocks the limits of your plan. Until then the key runs in limited mode.',
      p4b: 'Swap the example address for the public IP of your server. The seal is done once only: calling again answers 409 ips_already_sealed, and changes go through support.',
      p5t: 'Go live or connect an AI agent', p5: 'For live changes, open one WebSocket at wss://api.eyescoutdata.com/live. For Claude, Cursor, VS Code and other MCP clients, add the MCP server:',
      guias: 'Guides', g1: 'API reference', g2: 'Full guide for LLMs and AI agents', g3: 'OpenAPI file' },
    es: { h1: 'Cómo empezar con la API EyeScout Data', sub: 'De la compra a la primera respuesta en pocos minutos, con REST, el envío en vivo o un agente de IA.',
      p1t: 'Compra en eyescoutdata.com', p1: 'Elige un deporte o liga (US$ 150 al mes) o todo (US$ 450 al mes), mensual o anual con 20% de descuento. Pagas con tarjeta, sin reunión.',
      p2t: 'Obtén tu clave', p2: 'Entra en eyescoutdata.com con el correo de la compra: tu proyecto y tu clave de la API están en tu cuenta.',
      p3t: 'Haz el primer pedido', p3: 'Manda la clave en el encabezado Authorization (Bearer) o en x-api-key.',
      p4t: 'Sella la clave a tu servidor', p4: 'Llama a POST /v1/account/ips una vez, desde tu servidor: eso libera los límites de tu plan. Hasta entonces la clave funciona en modo limitado.',
      p4b: 'Cambia la dirección del ejemplo por la IP pública de tu servidor. El sellado se hace una sola vez: llamar de nuevo responde 409 ips_already_sealed, y los cambios van por soporte.',
      p5t: 'Pasa a vivo o conecta un agente de IA', p5: 'Para los cambios en vivo, abre un WebSocket en wss://api.eyescoutdata.com/live. Para Claude, Cursor, VS Code y otros clientes MCP, agrega el servidor MCP:',
      guias: 'Guías', g1: 'Referencia de la API', g2: 'Guía completa para LLMs y agentes de IA', g3: 'Archivo OpenAPI' } },
};
const $ = (i) => document.getElementById(i), pg = document.body.dataset.p;
let L = 'pt'; try { L = JSON.parse(localStorage.getItem('esd.l')) || 'pt'; } catch {}
const q0 = new URLSearchParams(location.search).get('lang'); if (q0 === 'en' || q0 === 'es' || q0 === 'pt') L = q0;
const orig = new Map(); document.querySelectorAll('[data-t]').forEach((e) => orig.set(e, e.textContent));
const titulo = document.title;
const troca = () => {
  document.documentElement.lang = L === 'pt' ? 'pt-BR' : L; $('lang').value = L;
  const d = { ...((C[L]) || {}), ...((P[pg] && P[pg][L]) || {}) };
  for (const [e, s] of orig) e.textContent = L === 'pt' ? s : (d[e.dataset.t] || s);
  document.title = L === 'pt' || !d.h1 ? titulo : d.h1 + ' · EyeScout Data';
};
$('lang').onchange = () => { L = $('lang').value; try { localStorage.setItem('esd.l', JSON.stringify(L)); } catch {} troca(); };
troca();
}
