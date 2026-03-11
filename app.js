// CEPP - Calendário Anual 2026
// Todos os eventos extraídos do calendário oficial

const EVENTS = [
  // ── JANEIRO ──────────────────────────────────────────────────
  { date: '2026-01-01', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-02', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-03', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-04', type: 'planej',   label: 'Férias com atendimento na secretaria e início do planejamento para o ano letivo' },
  { date: '2026-01-05', type: 'planej',   label: 'Férias com atendimento na secretaria e início do planejamento para o ano letivo' },
  { date: '2026-01-06', type: 'planej',   label: 'Férias com atendimento na secretaria e início do planejamento para o ano letivo' },
  { date: '2026-01-07', type: 'planej',   label: 'Férias com atendimento na secretaria e início do planejamento para o ano letivo' },
  { date: '2026-01-08', type: 'planej',   label: 'Férias com atendimento na secretaria e início do planejamento para o ano letivo' },
  { date: '2026-01-05', type: 'serv_int', label: 'Serviço interno com professores e reunião pedagógica' },
  { date: '2026-01-06', type: 'serv_int', label: 'Serviço interno com professores e reunião pedagógica' },
  { date: '2026-01-07', type: 'serv_int', label: 'Serviço interno com professores e reunião pedagógica' },
  { date: '2026-01-08', type: 'serv_int', label: 'Serviço interno com professores e reunião pedagógica' },
  { date: '2026-01-09', type: 'serv_int', label: 'Serviço interno com professores e reunião pedagógica' },
  { date: '2026-01-09', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-10', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-11', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-12', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-13', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-14', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-15', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-16', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-17', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-18', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-19', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-20', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-21', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-22', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-23', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-24', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-25', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },
  { date: '2026-01-31', type: 'ferias',   label: 'Férias sem atendimento na secretaria' },

  // ── FEVEREIRO ────────────────────────────────────────────────
  { date: '2026-02-02', type: 'entrega_mat', label: 'E.M. - Entrega de material escolar' },
  { date: '2026-02-03', type: 'entrega_mat', label: 'E.M. - Entrega de material escolar' },
  { date: '2026-02-04', type: 'inicio_aula', label: 'Início das aulas' },
  { date: '2026-02-04', type: 'inicio_trim', label: 'IT - Início do 1º Trimestre' },
  { date: '2026-02-05', type: 'entrega_mat', label: 'E.M. - Entrega de material escolar' },
  { date: '2026-02-13', type: 'evento',      label: 'Baile de Carnaval' },
  { date: '2026-02-16', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-02-17', type: 'feriado',     label: 'Carnaval' },
  { date: '2026-02-18', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-02-19', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-02-20', type: 'dia_livre',   label: 'Dia livre para o aluno' },

  // ── MARÇO ────────────────────────────────────────────────────
  { date: '2026-03-16', type: 'feriado',     label: 'F - Fundação de Petrópolis' },
  { date: '2026-03-20', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliação do 1º Trimestre' },
  { date: '2026-03-23', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliação do 1º Trimestre' },
  { date: '2026-03-25', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliação do 1º Trimestre' },
  { date: '2026-03-27', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliação do 1º Trimestre' },
  { date: '2026-03-29', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliação do 1º Trimestre' },
  { date: '2026-03-30', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliação do 1º Trimestre' },
  { date: '2026-03-31', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliação do 1º Trimestre' },

  // ── ABRIL ────────────────────────────────────────────────────
  { date: '2026-04-02', type: 'evento',      label: 'PP - Presente de Páscoa' },
  { date: '2026-04-03', type: 'feriado',     label: 'F - Sexta-feira da Paixão' },
  { date: '2026-04-19', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-04-20', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-04-21', type: 'feriado',     label: 'F - Tiradentes' },
  { date: '2026-04-22', type: 'feriado',     label: 'F - (Ponto Facultativo)' },
  { date: '2026-04-23', type: 'feriado',     label: 'F - São Jorge' },
  { date: '2026-04-24', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-04-26', type: 'avf',         label: 'AVF - Avaliações Finais do 1º Trimestre' },
  { date: '2026-04-27', type: 'avf',         label: 'AVF - Avaliações Finais do 1º Trimestre' },
  { date: '2026-04-28', type: 'avf',         label: 'AVF - Avaliações Finais do 1º Trimestre' },
  { date: '2026-04-29', type: 'avf',         label: 'AVF - Avaliações Finais do 1º Trimestre' },
  { date: '2026-04-30', type: 'avf',         label: 'AVF - Avaliações Finais do 1º Trimestre' },

  // ── MAIO ─────────────────────────────────────────────────────
  { date: '2026-05-01', type: 'feriado',     label: 'F - Dia do Trabalhador' },
  { date: '2026-05-02', type: 'feriado',     label: 'F - Ponto Facultativo' },
  { date: '2026-05-03', type: 'avf',         label: 'AVF - Avaliações Finais do 1º Trimestre' },
  { date: '2026-05-04', type: 'avf',         label: 'AVF - Avaliações Finais do 1º Trimestre' },
  { date: '2026-05-05', type: 'avf',         label: 'AVF - Avaliações Finais do 1º Trimestre' },
  { date: '2026-05-06', type: 'avf',         label: 'AVF - Avaliações Finais do 1º Trimestre' },
  { date: '2026-05-07', type: 'avf',         label: 'AVF - Avaliações Finais do 1º Trimestre' },
  { date: '2026-05-08', type: 'avf',         label: 'AVF + LM - Avaliações Finais / Lembrança das Mães' },
  { date: '2026-05-08', type: 'evento',      label: 'LM - Lembrança das Mães' },
  { date: '2026-05-11', type: 'fim_trim',    label: 'FT - Fim do 1º Trimestre' },
  { date: '2026-05-12', type: 'inicio_trim', label: 'IT - Início do 2º Trimestre' },
  { date: '2026-05-17', type: 'plantao',     label: 'PA - Plantão Atendimento pais/resp. 1º Ano A - Ens. Fund.' },
  { date: '2026-05-18', type: 'plantao',     label: 'PA - Plantão Atendimento pais/resp. 1º Ano B - Ens. Fund.' },
  { date: '2026-05-19', type: 'plantao',     label: 'PA - Plantão Atendimento pais/resp. 4º e 5º Anos - Ens. Fund. e Educ. Infantil' },
  { date: '2026-05-20', type: 'plantao',     label: 'PA - Plantão Atendimento pais/resp. 2º e 3º Anos' },
  { date: '2026-05-21', type: 'plantao',     label: 'PA - Plantão Atendimento' },
  { date: '2026-05-22', type: 'plantao',     label: 'PA - Plantão Atendimento pais/resp. do 2º e 3º Ano do Ens. Fund.' },

  // ── JUNHO ────────────────────────────────────────────────────
  { date: '2026-06-04', type: 'feriado',     label: 'F - Corpus Christi' },
  { date: '2026-06-07', type: 'evento',      label: 'Semana de mostra de artes - 3º período Ens. Fund.' },
  { date: '2026-06-08', type: 'evento',      label: 'Semana de mostra de artes - 4º período Educ. Inf.' },
  { date: '2026-06-09', type: 'evento',      label: 'Semana de mostra de artes - 5º período Educ. Inf.' },
  { date: '2026-06-12', type: 'evento',      label: 'FC - Feira do Conhecimento' },
  { date: '2026-06-25', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 2º Trimestre' },
  { date: '2026-06-26', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 2º Trimestre' },
  { date: '2026-06-27', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 2º Trimestre' },
  { date: '2026-06-28', type: 'feriado',     label: 'F - Ponto Facultativo' },
  { date: '2026-06-29', type: 'feriado',     label: 'F - Feriado Municipal - Colono Alemão' },
  { date: '2026-06-30', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 2º Trimestre' },

  // ── JULHO ────────────────────────────────────────────────────
  { date: '2026-07-01', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 2º Trimestre' },
  { date: '2026-07-02', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 2º Trimestre' },
  { date: '2026-07-04', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 2º Trimestre' },
  { date: '2026-07-05', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 2º Trimestre' },
  { date: '2026-07-07', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 2º Trimestre' },
  { date: '2026-07-12', type: 'evento',      label: 'Festa Julina' },
  { date: '2026-07-13', type: 'evento',      label: 'OLIMPÍADA' },
  { date: '2026-07-14', type: 'evento',      label: 'OLIMPÍADA' },
  { date: '2026-07-15', type: 'evento',      label: 'OLIMPÍADA' },
  { date: '2026-07-16', type: 'serv_int',    label: 'Serviço interno com treinamento de professores' },
  { date: '2026-07-17', type: 'serv_int',    label: 'Serviço interno com treinamento de professores' },
  { date: '2026-07-18', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-07-19', type: 'dia_livre',   label: 'SI - Dia livre para o aluno' },
  { date: '2026-07-20', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-07-21', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-07-22', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-07-23', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-07-24', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-07-25', type: 'dia_livre',   label: 'Dia livre para o aluno' },

  // ── AGOSTO ───────────────────────────────────────────────────
  { date: '2026-08-03', type: 'inicio_aula', label: 'Início das aulas (3º Trimestre)' },
  { date: '2026-08-07', type: 'evento',      label: 'LP - Lembrança dos Pais' },
  { date: '2026-08-19', type: 'avf',         label: 'AVF - Avaliações Finais do 2º Trimestre' },
  { date: '2026-08-21', type: 'avf',         label: 'AVF - Avaliações Finais do 2º Trimestre' },
  { date: '2026-08-24', type: 'avf',         label: 'AVF - Avaliações Finais do 2º Trimestre' },
  { date: '2026-08-25', type: 'avf',         label: 'AVF - Avaliações Finais do 2º Trimestre' },
  { date: '2026-08-26', type: 'avf',         label: 'AVF - Avaliações Finais do 2º Trimestre' },
  { date: '2026-08-27', type: 'avf',         label: 'AVF - Avaliações Finais do 2º Trimestre' },
  { date: '2026-08-28', type: 'avf',         label: 'AVF - Avaliações Finais do 2º Trimestre' },
  { date: '2026-08-31', type: 'fim_trim',    label: 'FT - Fim do 2º Trimestre' },

  // ── SETEMBRO ─────────────────────────────────────────────────
  { date: '2026-09-01', type: 'inicio_trim', label: 'IT - Início do 3º Trimestre' },
  { date: '2026-09-06', type: 'feriado',     label: 'F - Ponto Facultativo' },
  { date: '2026-09-07', type: 'feriado',     label: 'F - Proclamação da Independência' },
  { date: '2026-09-08', type: 'plantao',     label: 'PA - Plantão Atendimento pais/resp. 2º e 3º Ano - Ens. Fund.' },
  { date: '2026-09-09', type: 'plantao',     label: 'PA - Plantão Atendimento pais/resp. 4º e 5º Ano - Ens. Fund. e Educ. Infantil' },
  { date: '2026-09-10', type: 'plantao',     label: 'PA - Plantão Atendimento pais/resp. 1º Ano A Ens. Fund.' },
  { date: '2026-09-11', type: 'plantao',     label: 'PA - Plantão Atendimento pais/resp. 1º Ano B - Ens. Fund.' },
  { date: '2026-09-12', type: 'plantao',     label: 'PA - Plantão Atendimento' },
  { date: '2026-09-20', type: 'fim_trim',    label: 'SFE - Semana da Família na Escola Educação Infantil' },
  { date: '2026-09-21', type: 'evento',      label: 'Semana da Família na Escola Educação Infantil' },
  { date: '2026-09-22', type: 'evento',      label: 'Semana da Família na Escola Educação Infantil' },
  { date: '2026-09-23', type: 'evento',      label: 'Semana da Família na Escola Educação Infantil' },
  { date: '2026-09-24', type: 'evento',      label: 'Semana da Família na Escola Educação Infantil' },
  { date: '2026-09-25', type: 'evento',      label: 'Semana da Família na Escola Educação Infantil' },
  { date: '2026-09-30', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliação do 3º Trimestre' },

  // ── OUTUBRO ──────────────────────────────────────────────────
  { date: '2026-10-01', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 3º Trimestre' },
  { date: '2026-10-02', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 3º Trimestre' },
  { date: '2026-10-05', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 3º Trimestre' },
  { date: '2026-10-06', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 3º Trimestre' },
  { date: '2026-10-07', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 3º Trimestre' },
  { date: '2026-10-08', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 3º Trimestre' },
  { date: '2026-10-09', type: 'avaliacao1',  label: '1ªAVT - 1ª Avaliações do 3º Trimestre' },
  { date: '2026-10-12', type: 'feriado',     label: 'F - Nossa Senhora Aparecida' },
  { date: '2026-10-13', type: 'feriado',     label: 'F - Ponto Facultativo' },
  { date: '2026-10-14', type: 'feriado',     label: 'F - Ponto Facultativo' },
  { date: '2026-10-15', type: 'feriado',     label: 'F - Dia do Professor' },
  { date: '2026-10-16', type: 'dia_livre',   label: 'Dia livre para o aluno' },
  { date: '2026-10-18', type: 'evento',      label: 'Semana de mostra de artes - 2º Ano' },
  { date: '2026-10-19', type: 'evento',      label: 'Semana de mostra de artes - 2º Ano' },
  { date: '2026-10-20', type: 'evento',      label: 'CM - Início da Confirmação de Matrícula Educ. Infantil - do 2º ao 5º período' },
  { date: '2026-10-23', type: 'evento',      label: 'CM - Início da Confirmação de Matrícula Educ. Infantil - do 2º ao 5º período' },
  { date: '2026-10-26', type: 'evento',      label: 'Semana de mostra de artes - 3º Ano' },
  { date: '2026-10-26', type: 'evento',      label: 'CM - Início da Confirmação de Matrícula Ens. Fund. - do 1º ao 4º Ano' },
  { date: '2026-10-30', type: 'evento',      label: 'CM - Confirmação de Matrícula Ens. Fund. - do 1º ao 4º Ano' },

  // ── NOVEMBRO ─────────────────────────────────────────────────
  { date: '2026-11-02', type: 'feriado',     label: 'F - Finados' },
  { date: '2026-11-06', type: 'evento',      label: 'Dia de autógrafo - 1º Ano A, B e 5º Ano' },
  { date: '2026-11-09', type: 'evento',      label: 'Semana de mostra de artes - 1º Ano - Ens. Fund.' },
  { date: '2026-11-10', type: 'evento',      label: 'Semana de mostra de artes - 1º Ano - Ens. Fund.' },
  { date: '2026-11-11', type: 'evento',      label: 'Semana de mostra de artes - 1º Ano - Ens. Fund.' },
  { date: '2026-11-12', type: 'evento',      label: 'Semana de mostra de artes - 1º Ano - Ens. Fund.' },
  { date: '2026-11-16', type: 'evento',      label: 'Semana de mostra de artes - 4º e 5º Ano - Ens. Fund.' },
  { date: '2026-11-17', type: 'evento',      label: 'Semana de mostra de artes - 4º e 5º Ano - Ens. Fund.' },
  { date: '2026-11-19', type: 'avf',         label: 'AVF - Avaliações do 3º Trimestre' },
  { date: '2026-11-20', type: 'feriado',     label: 'F - Dia da Consciência Negra' },
  { date: '2026-11-23', type: 'avf',         label: 'AVF - Avaliações do 3º Trimestre' },
  { date: '2026-11-24', type: 'avf',         label: 'AVF - Avaliações do 3º Trimestre' },
  { date: '2026-11-25', type: 'avf',         label: 'AVF - Avaliações do 3º Trimestre' },
  { date: '2026-11-26', type: 'avf',         label: 'AVF - Avaliações do 3º Trimestre' },
  { date: '2026-11-27', type: 'avf',         label: 'AVF - Avaliações do 3º Trimestre' },
  { date: '2026-11-30', type: 'avf',         label: 'AVF - Avaliações do 3º Trimestre' },

  // ── DEZEMBRO ─────────────────────────────────────────────────
  { date: '2026-12-07', type: 'evento',      label: 'Última semana de aula e entrega de resultados finais' },
  { date: '2026-12-08', type: 'evento',      label: 'Última semana de aula e entrega de resultados finais' },
  { date: '2026-12-09', type: 'evento',      label: 'Última semana de aula e entrega de resultados finais' },
  { date: '2026-12-10', type: 'evento',      label: 'Última semana de aula e entrega de resultados finais' },
  { date: '2026-12-11', type: 'evento',      label: 'Última semana de aula e entrega de resultados finais' },
  { date: '2026-12-13', type: 'evento',      label: 'FE - Festa de Encerramento' },
  { date: '2026-12-14', type: 'rf',          label: 'RF - Recuperação Final' },
  { date: '2026-12-15', type: 'rf',          label: 'RF - Recuperação Final' },
  { date: '2026-12-16', type: 'rf',          label: 'RF - Recuperação Final' },
  { date: '2026-12-17', type: 'rf',          label: 'RF - Recuperação Final' },
  { date: '2026-12-18', type: 'arf',         label: 'ARF - Avaliação de Recuperação Final' },
  { date: '2026-12-18', type: 'fim_trim',    label: 'FT - Fim do 3º Trimestre' },
  { date: '2026-12-19', type: 'rf',          label: 'RF - Recuperação Final' },
  { date: '2026-12-21', type: 'ferias',      label: 'Férias sem atendimento na secretaria' },
  { date: '2026-12-22', type: 'ferias',      label: 'Férias sem atendimento na secretaria' },
  { date: '2026-12-23', type: 'ferias',      label: 'Férias sem atendimento na secretaria' },
  { date: '2026-12-24', type: 'ferias',      label: 'Férias sem atendimento na secretaria' },
  { date: '2026-12-25', type: 'ferias',      label: 'Férias sem atendimento na secretaria' },
  { date: '2026-12-26', type: 'ferias',      label: 'Férias sem atendimento na secretaria' },
  { date: '2026-12-27', type: 'ferias',      label: 'Férias sem atendimento na secretaria' },
  { date: '2026-12-28', type: 'ferias',      label: 'Férias sem atendimento na secretaria' },
  { date: '2026-12-29', type: 'ferias',      label: 'Férias sem atendimento na secretaria' },
  { date: '2026-12-30', type: 'ferias',      label: 'Férias sem atendimento na secretaria' },
  { date: '2026-12-31', type: 'ferias',      label: 'Férias sem atendimento na secretaria' },
];

const TYPE_META = {
  ferias:      { label: 'Férias',              color: '#64b5f6', icon: '❄️'  },
  planej:      { label: 'Planejamento',         color: '#4fc3f7', icon: '📋' },
  serv_int:    { label: 'Serviço Interno',      color: '#9575cd', icon: '👩‍🏫' },
  entrega_mat: { label: 'Entrega de Material',  color: '#81c784', icon: '📦' },
  inicio_aula: { label: 'Início das Aulas',     color: '#aed581', icon: '🏫' },
  inicio_trim: { label: 'Início de Trimestre',  color: '#4db6ac', icon: '📅' },
  fim_trim:    { label: 'Fim de Trimestre',     color: '#ff8a65', icon: '🏁' },
  feriado:     { label: 'Feriado',              color: '#ef5350', icon: '🎉' },
  dia_livre:   { label: 'Dia Livre',            color: '#f06292', icon: '😊' },
  evento:      { label: 'Evento',               color: '#ffb74d', icon: '⭐' },
  avaliacao1:  { label: '1ª Avaliação',         color: '#ff7043', icon: '📝' },
  avf:         { label: 'Avaliação Final',       color: '#e53935', icon: '📋' },
  rf:          { label: 'Recuperação Final',    color: '#8d6e63', icon: '🔄' },
  arf:         { label: 'Aval. Recuperação',    color: '#6d4c41', icon: '📊' },
  plantao:     { label: 'Plantão Atendimento',  color: '#26a69a', icon: '👨‍👩‍👧' },
};

const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho',
                 'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const WEEK_DAYS = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

// ── State ──────────────────────────────────────────────────────
let currentMonth = new Date().getMonth();
let currentYear  = new Date().getFullYear();
let activeFilter = 'all';
let notifEnabled = false;
let view = 'calendar'; // 'calendar' | 'list' | 'upcoming'

// Index events by date
const eventsByDate = {};
EVENTS.forEach(ev => {
  if (!eventsByDate[ev.date]) eventsByDate[ev.date] = [];
  eventsByDate[ev.date].push(ev);
});

// ── Helpers ────────────────────────────────────────────────────
function pad(n) { return String(n).padStart(2, '0'); }
function toKey(y, m, d) { return `${y}-${pad(m+1)}-${pad(d)}`; }

function today() {
  const d = new Date();
  return toKey(d.getFullYear(), d.getMonth(), d.getDate());
}

function getUpcomingEvents(days = 30) {
  const now   = new Date();
  const limit = new Date(now.getTime() + days * 86400000);
  return EVENTS.filter(ev => {
    const d = new Date(ev.date + 'T00:00:00');
    return d >= now && d <= limit;
  }).sort((a, b) => a.date.localeCompare(b.date));
}

// ── Render Calendar ────────────────────────────────────────────
function renderCalendar() {
  const year = currentYear, month = currentMonth;
  const firstDay   = new Date(year, month, 1).getDay();
  const totalDays  = new Date(year, month + 1, 0).getDate();
  const todayKey   = today();

  document.getElementById('month-title').textContent =
    `${MONTHS[month]} ${year}`;

  const grid = document.getElementById('calendar-grid');
  grid.innerHTML = '';

  // Header
  WEEK_DAYS.forEach(d => {
    const h = document.createElement('div');
    h.className = 'cal-header';
    h.textContent = d;
    grid.appendChild(h);
  });

  // Empty cells before 1st
  for (let i = 0; i < firstDay; i++) {
    const e = document.createElement('div');
    e.className = 'cal-cell empty';
    grid.appendChild(e);
  }

  for (let day = 1; day <= totalDays; day++) {
    const key    = toKey(year, month, day);
    const events = (eventsByDate[key] || []).filter(
      ev => activeFilter === 'all' || ev.type === activeFilter
    );
    const cell = document.createElement('div');
    cell.className = 'cal-cell' + (key === todayKey ? ' today' : '');

    const num = document.createElement('span');
    num.className = 'day-num';
    num.textContent = day;
    cell.appendChild(num);

    events.forEach(ev => {
      const meta = TYPE_META[ev.type] || {};
      const dot  = document.createElement('div');
      dot.className = 'event-dot';
      dot.style.background = meta.color || '#aaa';
      dot.title = ev.label;
      cell.appendChild(dot);
    });

    if (events.length > 0) {
      cell.classList.add('has-event');
      cell.addEventListener('click', () => showDayDetail(key));
    }
    grid.appendChild(cell);
  }
}

// ── Day Detail Modal ───────────────────────────────────────────
function showDayDetail(dateKey) {
  const events = eventsByDate[dateKey] || [];
  if (!events.length) return;
  const [y, m, d] = dateKey.split('-');
  const label = `${parseInt(d)} de ${MONTHS[parseInt(m)-1]} de ${y}`;

  document.getElementById('modal-date').textContent = label;
  const list = document.getElementById('modal-events');
  list.innerHTML = '';
  events.forEach(ev => {
    const meta = TYPE_META[ev.type] || {};
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="ev-icon" style="background:${meta.color||'#aaa'}">${meta.icon||'📌'}</span>
      <span>${ev.label}</span>`;
    list.appendChild(li);
  });

  document.getElementById('modal').classList.add('open');
}

// ── List View ──────────────────────────────────────────────────
function renderList() {
  const container = document.getElementById('list-container');
  container.innerHTML = '';

  const filtered = EVENTS.filter(
    ev => activeFilter === 'all' || ev.type === activeFilter
  ).sort((a, b) => a.date.localeCompare(b.date));

  let lastMonth = '';
  filtered.forEach(ev => {
    const [y, m] = ev.date.split('-');
    const monthLabel = `${MONTHS[parseInt(m)-1]} ${y}`;
    if (monthLabel !== lastMonth) {
      lastMonth = monthLabel;
      const header = document.createElement('div');
      header.className = 'list-month-header';
      header.textContent = monthLabel;
      container.appendChild(header);
    }
    const meta = TYPE_META[ev.type] || {};
    const item = document.createElement('div');
    item.className = 'list-item';
    const d = ev.date.split('-')[2];
    item.innerHTML = `
      <span class="ev-icon" style="background:${meta.color||'#aaa'}">${meta.icon||'📌'}</span>
      <div class="list-info">
        <span class="list-date">${parseInt(d)} de ${MONTHS[parseInt(m)-1]}</span>
        <span class="list-label">${ev.label}</span>
      </div>`;
    container.appendChild(item);
  });
}

// ── Upcoming View ──────────────────────────────────────────────
function renderUpcoming() {
  const container = document.getElementById('upcoming-container');
  container.innerHTML = '';
  const events = getUpcomingEvents(60);

  if (!events.length) {
    container.innerHTML = '<p class="empty-msg">Nenhum evento nos próximos 60 dias.</p>';
    return;
  }

  events.forEach(ev => {
    const meta = TYPE_META[ev.type] || {};
    const [y, m, d] = ev.date.split('-');
    const evDate = new Date(ev.date + 'T00:00:00');
    const diff   = Math.round((evDate - new Date()) / 86400000);
    const when   = diff === 0 ? 'Hoje' : diff === 1 ? 'Amanhã' : `Em ${diff} dias`;

    const item = document.createElement('div');
    item.className = 'upcoming-item';
    item.innerHTML = `
      <span class="ev-icon" style="background:${meta.color||'#aaa'}">${meta.icon||'📌'}</span>
      <div class="upcoming-info">
        <span class="upcoming-label">${ev.label}</span>
        <span class="upcoming-meta">${parseInt(d)}/${parseInt(m)} &bull; <strong>${when}</strong></span>
      </div>`;
    container.appendChild(item);
  });
}

// ── Notifications ──────────────────────────────────────────────
async function requestNotifications() {
  if (!('Notification' in window)) {
    alert('Este navegador não suporta notificações.');
    return;
  }
  const perm = await Notification.requestPermission();
  notifEnabled = perm === 'granted';
  updateNotifBtn();
  if (notifEnabled) scheduleUpcomingNotifications();
}

function updateNotifBtn() {
  const btn = document.getElementById('notif-btn');
  if (notifEnabled || Notification.permission === 'granted') {
    btn.textContent = '🔔 Notificações Ativas';
    btn.classList.add('active');
  } else {
    btn.textContent = '🔕 Ativar Notificações';
    btn.classList.remove('active');
  }
}

function scheduleUpcomingNotifications() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.ready.then(reg => {
    const upcoming = getUpcomingEvents(7);
    upcoming.forEach(ev => {
      const evDate = new Date(ev.date + 'T08:00:00');
      const delay  = evDate.getTime() - Date.now();
      if (delay > 0) {
        reg.active && reg.active.postMessage({
          type: 'SCHEDULE_NOTIFICATION',
          title: 'CEPP 2026 — Lembrete',
          body: ev.label,
          tag: ev.date + '-' + ev.type,
          delay
        });
      }
    });
    // Immediate summary notification
    if (upcoming.length > 0) {
      reg.showNotification('CEPP 2026 — Próximos Eventos', {
        body: `Você tem ${upcoming.length} evento(s) nos próximos 7 dias.`,
        icon: '/icon-192.png',
        tag: 'summary'
      });
    }
  });
}

// ── Navigation / Tabs ──────────────────────────────────────────
function setView(v) {
  view = v;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-view="${v}"]`).classList.add('active');
  document.getElementById('calendar-view').style.display  = v === 'calendar'  ? '' : 'none';
  document.getElementById('list-view').style.display      = v === 'list'      ? '' : 'none';
  document.getElementById('upcoming-view').style.display  = v === 'upcoming'  ? '' : 'none';
  if (v === 'list')     renderList();
  if (v === 'upcoming') renderUpcoming();
}

function prevMonth() {
  currentMonth--;
  if (currentMonth < 0) { currentMonth = 11; currentYear--; }
  renderCalendar();
}
function nextMonth() {
  currentMonth++;
  if (currentMonth > 11) { currentMonth = 0; currentYear++; }
  renderCalendar();
}

// ── Legend ─────────────────────────────────────────────────────
function renderLegend() {
  const container = document.getElementById('legend');
  Object.entries(TYPE_META).forEach(([type, meta]) => {
    const item = document.createElement('div');
    item.className = 'legend-item' + (activeFilter === type ? ' selected' : '');
    item.dataset.type = type;
    item.innerHTML = `
      <span class="legend-dot" style="background:${meta.color}"></span>
      <span>${meta.icon} ${meta.label}</span>`;
    item.addEventListener('click', () => {
      activeFilter = activeFilter === type ? 'all' : type;
      renderLegend();
      if (view === 'calendar') renderCalendar();
      else if (view === 'list') renderList();
    });
    container.appendChild(item);
  });
}

// ── Init ───────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(console.error);
  }

  // Set year/month to 2026 if current is before or after
  if (currentYear < 2026) { currentYear = 2026; currentMonth = 0; }
  if (currentYear > 2026) { currentYear = 2026; currentMonth = 11; }

  renderLegend();
  renderCalendar();
  setView('calendar');

  // Auto-check notification permission
  if (Notification.permission === 'granted') {
    notifEnabled = true;
    updateNotifBtn();
  }

  // Buttons
  document.getElementById('prev-btn').addEventListener('click', prevMonth);
  document.getElementById('next-btn').addEventListener('click', nextMonth);
  document.getElementById('notif-btn').addEventListener('click', requestNotifications);
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => setView(btn.dataset.view));
  });
  document.getElementById('modal-close').addEventListener('click', () => {
    document.getElementById('modal').classList.remove('open');
  });
  document.getElementById('modal').addEventListener('click', e => {
    if (e.target === document.getElementById('modal')) {
      document.getElementById('modal').classList.remove('open');
    }
  });
});
