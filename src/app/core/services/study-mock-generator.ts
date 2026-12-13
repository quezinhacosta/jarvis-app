import {
  AiFeedback,
  DifficultyLevel,
  EvaluateAnswerRequest,
  GenerateStudyRequest,
  StudyQuestion,
  StudySession,
  StudySubtopic,
} from '../models/study.models';

function extractReadableTitle(topicText: string, pdfFile: File | null): string {
  const cleanedTopic = topicText.trim();
  if (cleanedTopic.length > 0) {
    const firstLine = cleanedTopic.split('\n')[0].trim();
    return firstLine.length > 54 ? `${firstLine.slice(0, 51)}...` : firstLine;
  }
  if (pdfFile) {
    return pdfFile.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').trim();
  }
  return 'Fundamentos de Aprendizado Ativo';
}

function buildSubtopics(title: string, difficulty: DifficultyLevel): readonly StudySubtopic[] {
  const depthBadge =
    difficulty === 'avancado'
      ? 'Aprofundamento'
      : difficulty === 'intermediario'
        ? 'Aplicação'
        : 'Base';

  return [
    {
      id: 'sub-1',
      title: `Arquitetura Conceitual de ${title}`,
      summary: 'Definições centrais, premissas estruturais e vocabulário essencial do tema.',
      weightLabel: `${depthBadge} · 35%`,
    },
    {
      id: 'sub-2',
      title: 'Relações de Causa, Fluxo e Mecanismos',
      summary: 'Conexões entre princípios teóricos e como operam em cenários reais.',
      weightLabel: 'Análise · 40%',
    },
    {
      id: 'sub-3',
      title: 'Síntese Crítica e Casos de Borda',
      summary: 'Exceções frequentes, armadilhas de interpretação e transferência prática.',
      weightLabel: 'Domínio · 25%',
    },
  ];
}

function createQuestionBank(
  title: string,
  subtopics: readonly StudySubtopic[],
  request: GenerateStudyRequest,
): readonly StudyQuestion[] {
  const count = Math.max(1, Math.min(10, request.questionCount));
  const questions: StudyQuestion[] = [];
  const sourceLabel = request.pdfFile
    ? `Trecho analisado de "${request.pdfFile.name}"`
    : `Síntese temática sobre ${title}`;

  for (let idx = 0; idx < count; idx++) {
    const subtopic = subtopics[idx % subtopics.length];
    const isEssay =
      request.format === 'dissertativa' ||
      (request.format === 'simulado_rapido' && idx % 3 === 2);

    if (isEssay) {
      questions.push({
        id: `q-${idx + 1}`,
        order: idx + 1,
        type: 'dissertativa',
        subtopicTitle: subtopic.title,
        contextExcerpt: `${sourceLabel} — Foco em ${subtopic.title.toLowerCase()}.`,
        prompt:
          idx % 2 === 0
            ? `Com base em "${title}", explique com suas próprias palavras como o pilar "${subtopic.title}" se conecta à aplicação prática do tema e cite um critério que evita erros comuns.`
            : `Analise criticamente um desafio típico relacionado a "${subtopic.title}" dentro de ${title}. Quais mecanismos ou etapas você priorizaria para resolver o problema?`,
        expectedConcepts: [
          'Relação clara entre conceito e aplicação',
          'Uso preciso de mecanismos ou critérios do tema',
          'Síntese objetiva com exemplo ou justificativa',
        ],
        estimatedMinutes: request.difficulty === 'avancado' ? 4 : 3,
      });
    } else {
      const correctOptionId = ['a', 'b', 'c', 'd'][idx % 4];
      questions.push({
        id: `q-${idx + 1}`,
        order: idx + 1,
        type: 'multipla_escolha',
        subtopicTitle: subtopic.title,
        contextExcerpt: `${sourceLabel} · Nível ${request.difficulty}`,
        prompt: buildMultipleChoicePrompt(title, subtopic.title, idx, request.difficulty),
        options: buildMultipleChoiceOptions(title, subtopic.title, correctOptionId),
        correctOptionId,
        estimatedMinutes: request.format === 'simulado_rapido' ? 1 : 2,
      });
    }
  }

  return questions;
}

function buildMultipleChoicePrompt(
  title: string,
  subtopicTitle: string,
  index: number,
  difficulty: DifficultyLevel,
): string {
  const templates = [
    `Ao revisar "${title}" sob a ótica de ${subtopicTitle}, qual afirmação expressa com maior precisão o princípio estrutural do tema?`,
    `Em um cenário prático envolvendo ${title} (nível ${difficulty}), qual abordagem garante maior coerência com ${subtopicTitle}?`,
    `Qual fator costuma gerar interpretações equivocadas ao estudar ${subtopicTitle} dentro de "${title}"?`,
    `Considerando os fundamentos de "${title}", qual relação melhor descreve a transição entre teoria e execução em ${subtopicTitle}?`,
  ];
  return templates[index % templates.length];
}

function buildMultipleChoiceOptions(
  title: string,
  subtopicTitle: string,
  correctOptionId: string,
) {
  const optionTexts: Record<string, string> = {
    a: `Integrar os fundamentos de ${subtopicTitle} com validação contínua dos critérios de ${title}, evitando memorização isolada.`,
    b: `Aplicar definições superficiais sem verificar as condições de contorno nem o contexto em que ${title} opera.`,
    c: `Priorizar apenas a terminologia secundária, tratando ${subtopicTitle} como etapa desconexa do sistema principal.`,
    d: `Substituir a análise causal por regras rígidas que ignoram variações de cenário em ${title}.`,
  };

  const correctText = `Articular ${subtopicTitle} de forma causal dentro de "${title}", conectando premissas centrais, evidências e limites de aplicação.`;

  return (['a', 'b', 'c', 'd'] as const).map((id) => ({
    id,
    label: id.toUpperCase(),
    text: id === correctOptionId ? correctText : optionTexts[id],
  }));
}

export function buildSimulatedSession(request: GenerateStudyRequest): StudySession {
  const title = extractReadableTitle(request.topicText, request.pdfFile);
  const subtopics = buildSubtopics(title, request.difficulty);
  const questions = createQuestionBank(title, subtopics, request);

  const sourceType: StudySession['sourceType'] =
    request.pdfFile && request.topicText.trim()
      ? 'hybrid'
      : request.pdfFile
        ? 'pdf'
        : 'topic';

  return {
    sessionId: `sim-${Date.now()}`,
    title,
    sourceType,
    sourceFileName: request.pdfFile?.name,
    difficulty: request.difficulty,
    format: request.format,
    subtopics,
    questions,
    createdAtIso: new Date().toISOString(),
    isSimulatedFallback: true,
  };
}

export function buildSimulatedFeedback(request: EvaluateAnswerRequest): AiFeedback {
  const { question, selectedOptionId, essayAnswer } = request;

  if (question.type === 'multipla_escolha') {
    const isCorrect = selectedOptionId === question.correctOptionId;
    const correctOption = question.options?.find((opt) => opt.id === question.correctOptionId);

    return {
      questionId: question.id,
      isCorrect,
      scorePercent: isCorrect ? 100 : 35,
      diagnosis: isCorrect
        ? `Excelente leitura conceitual em "${question.subtopicTitle}". Você identificou a relação causal correta e evitou distratores baseados em memorização mecânica.`
        : `Você optou pela alternativa ${selectedOptionId?.toUpperCase() ?? '—'}, que descreve uma leitura parcial. O ponto crítico está em conectar premissas e limites de aplicação.`,
      conceptualExplanation: `A alternativa ${correctOption?.label ?? 'correta'} sintetiza o núcleo de ${question.subtopicTitle}: compreender por que as variáveis do sistema interagem antes de aplicar uma regra pronta.`,
      nextStepTip: isCorrect
        ? 'Experimente formular mentalmente um contraexemplo rápido para consolidar a retenção de longo prazo.'
        : `Releia o eixo "${question.subtopicTitle}" no Índice da Sessão e compare o critério causal com a alternativa escolhida.`,
    };
  }

  const trimmed = (essayAnswer ?? '').trim();
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
  const strongAnswer = wordCount >= 18;

  return {
    questionId: question.id,
    isCorrect: strongAnswer,
    scorePercent: strongAnswer ? 92 : wordCount >= 8 ? 68 : 42,
    diagnosis: strongAnswer
      ? `Resposta bem articulada (${wordCount} palavras). Você estruturou o raciocínio em torno de "${question.subtopicTitle}" com clareza argumentativa e conexão prática.`
      : `Resposta concisa demais (${wordCount} palavras). Há uma direção válida, mas faltou explicitar o mecanismo causal e um critério prático de validação.`,
    conceptualExplanation: `Uma resposta completa para ${question.subtopicTitle} explicita: (1) o princípio fundamental, (2) como ele se manifesta na prática e (3) qual condição de contorno evita erros de aplicação.`,
    nextStepTip: strongAnswer
      ? 'Transforme sua síntese em um cartão de revisão de 2 linhas com palavra-chave e exemplo âncora.'
      : 'Expanda seu argumento incluindo um "porque" explícito e um exemplo concreto de aplicação.',
  };
}
