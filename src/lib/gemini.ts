import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface MatchAnalysis {
  game: string;
  sport: "Futebol" | "Tênis";
  teamStats: {
    home: {
      name: string;
      lastMatches: {
        date: string;
        match: string;
        score: string;
        result: "V" | "E" | "D";
        opponent: string;
        corners?: number;
        cards?: number;
        shots?: number;
        shotsOnTarget?: number;
      }[];
      stats: {
        goalsScored: number;
        goalsConceded: number;
        avgScored: number;
        avgConceded: number;
        avgCorners?: number;
        avgCards?: number;
        avgShots?: number;
        avgShotsOnTarget?: number;
      };
    };
    away: {
      name: string;
      lastMatches: {
        date: string;
        match: string;
        score: string;
        result: "V" | "E" | "D";
        opponent: string;
        corners?: number;
        cards?: number;
        shots?: number;
        shotsOnTarget?: number;
      }[];
      stats: {
        goalsScored: number;
        goalsConceded: number;
        avgScored: number;
        avgConceded: number;
        avgCorners?: number;
        avgCards?: number;
        avgShots?: number;
        avgShotsOnTarget?: number;
      };
    };
  };
  probabilities: {
    over15: number;
    over25: number;
    over35: number;
    under15: number;
    under25: number;
    under35: number;
    under45: number;
    btts: number;
    dc1X: number;
    dc12: number;
    dcX2: number;
    corners: {
      over: { label: string; value: number }[];
      under: { label: string; value: number }[];
    };
    cards: {
      over: { label: string; value: number }[];
      under: { label: string; value: number }[];
    };
    shotsOnTarget?: {
      over: { label: string; value: number }[];
      under: { label: string; value: number }[];
    };
    golden: {
      goals: { 
        over: { label: string; value: number; description: string }; 
        under: { label: string; value: number; description: string };
      };
      corners: { 
        over: { label: string; value: number; description: string }; 
        under: { label: string; value: number; description: string };
      };
      cards: { 
        over: { label: string; value: number; description: string }; 
        under: { label: string; value: number; description: string };
      };
      offsides?: { 
        over: { label: string; value: number; description: string }; 
        under: { label: string; value: number; description: string };
      };
      shots?: { 
        over: { label: string; value: number; description: string }; 
        under: { label: string; value: number; description: string };
      };
    };
  };
  referee?: {
    name: string;
    avgCards: number;
    avgFouls: number;
    style: string;
  };
  h2h?: {
    lastMatches: {
      date: string;
      match: string;
      score: string;
      result: string;
    }[];
    stats: {
      homeWins: number;
      awayWins: number;
      draws: number;
      avgGoals: number;
    };
  };
  halfStats?: {
    firstHalf: {
      over05: number;
      over15: number;
      avgGoals: number;
    };
    secondHalf: {
      over05: number;
      over15: number;
      avgGoals: number;
    };
  };
  offsides?: {
    avgHome: number;
    avgAway: number;
    probabilityOver: { label: string; value: number }[];
  };
  shots?: {
    avgHome: number;
    avgAway: number;
    probabilityOver: { label: string; value: number }[];
    onGoal: {
      avgHome: number;
      avgAway: number;
      probabilityOver: { label: string; value: number }[];
    };
  };
  maxSecurityBars: {
    label: string;
    value: number;
    category: "Gols" | "Cantos" | "Cartões" | "Impedimentos" | "Tempo" | "Geral" | "Chutes";
    description: string;
  }[];
  handicap: {
    line: string;
    probability: number;
  };
  bestOpportunity: string;
  confidence: "Baixo" | "Médio" | "Alto" | "Muito Alto";
  ticketOver: string[];
  ticketUnder: string[];
  summary: string;
  topPlayers?: {
    attack: { name: string; stats: string }[];
    defense: { name: string; stats: string }[];
  };
}

const analysisSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      game: { type: Type.STRING },
      sport: { type: Type.STRING, enum: ["Futebol", "Tênis"] },
      teamStats: {
        type: Type.OBJECT,
        properties: {
          home: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              lastMatches: { 
                type: Type.ARRAY, 
                items: { 
                  type: Type.OBJECT,
                  properties: {
                    date: { type: Type.STRING },
                    match: { type: Type.STRING },
                    score: { type: Type.STRING },
                    result: { type: Type.STRING },
                    opponent: { type: Type.STRING },
                    corners: { type: Type.NUMBER },
                    cards: { type: Type.NUMBER },
                    shots: { type: Type.NUMBER },
                    shotsOnTarget: { type: Type.NUMBER },
                  },
                  required: ["date", "match", "score", "result", "opponent"]
                } 
              },
              stats: {
                type: Type.OBJECT,
                properties: {
                  goalsScored: { type: Type.NUMBER },
                  goalsConceded: { type: Type.NUMBER },
                  avgScored: { type: Type.NUMBER },
                  avgConceded: { type: Type.NUMBER },
                  avgCorners: { type: Type.NUMBER },
                  avgCards: { type: Type.NUMBER },
                  avgShots: { type: Type.NUMBER },
                  avgShotsOnTarget: { type: Type.NUMBER },
                },
                required: ["goalsScored", "goalsConceded", "avgScored", "avgConceded"]
              }
            },
            required: ["name", "lastMatches", "stats"],
          },
          away: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              lastMatches: { 
                type: Type.ARRAY, 
                items: { 
                  type: Type.OBJECT,
                  properties: {
                    date: { type: Type.STRING },
                    match: { type: Type.STRING },
                    score: { type: Type.STRING },
                    result: { type: Type.STRING },
                    opponent: { type: Type.STRING },
                    corners: { type: Type.NUMBER },
                    cards: { type: Type.NUMBER },
                    shots: { type: Type.NUMBER },
                    shotsOnTarget: { type: Type.NUMBER },
                  },
                  required: ["date", "match", "score", "result", "opponent"]
                } 
              },
              stats: {
                type: Type.OBJECT,
                properties: {
                  goalsScored: { type: Type.NUMBER },
                  goalsConceded: { type: Type.NUMBER },
                  avgScored: { type: Type.NUMBER },
                  avgConceded: { type: Type.NUMBER },
                  avgCorners: { type: Type.NUMBER },
                  avgCards: { type: Type.NUMBER },
                  avgShots: { type: Type.NUMBER },
                  avgShotsOnTarget: { type: Type.NUMBER },
                },
                required: ["goalsScored", "goalsConceded", "avgScored", "avgConceded"]
              }
            },
            required: ["name", "lastMatches", "stats"],
          },
        },
        required: ["home", "away"],
      },
      probabilities: {
        type: Type.OBJECT,
        properties: {
          over15: { type: Type.NUMBER },
          over25: { type: Type.NUMBER },
          over35: { type: Type.NUMBER },
          under15: { type: Type.NUMBER },
          under25: { type: Type.NUMBER },
          under35: { type: Type.NUMBER },
          under45: { type: Type.NUMBER },
          btts: { type: Type.NUMBER },
          dc1X: { type: Type.NUMBER },
          dc12: { type: Type.NUMBER },
          dcX2: { type: Type.NUMBER },
          corners: {
            type: Type.OBJECT,
            properties: {
              over: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    value: { type: Type.NUMBER },
                  },
                  required: ["label", "value"],
                },
              },
              under: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    value: { type: Type.NUMBER },
                  },
                  required: ["label", "value"],
                },
              },
            },
            required: ["over", "under"],
          },
          cards: {
            type: Type.OBJECT,
            properties: {
              over: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    value: { type: Type.NUMBER },
                  },
                  required: ["label", "value"],
                },
              },
              under: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    value: { type: Type.NUMBER },
                  },
                  required: ["label", "value"],
                },
              },
            },
            required: ["over", "under"],
          },
          shotsOnTarget: {
            type: Type.OBJECT,
            properties: {
              over: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    value: { type: Type.NUMBER },
                  },
                  required: ["label", "value"],
                },
              },
              under: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    value: { type: Type.NUMBER },
                  },
                  required: ["label", "value"],
                },
              },
            },
            required: ["over", "under"],
          },
          golden: {
            type: Type.OBJECT,
            properties: {
              goals: {
                type: Type.OBJECT,
                properties: {
                  over: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER }, description: { type: Type.STRING } }, required: ["label", "value", "description"] },
                  under: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER }, description: { type: Type.STRING } }, required: ["label", "value", "description"] },
                },
                required: ["over", "under"]
              },
              corners: {
                type: Type.OBJECT,
                properties: {
                  over: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER }, description: { type: Type.STRING } }, required: ["label", "value", "description"] },
                  under: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER }, description: { type: Type.STRING } }, required: ["label", "value", "description"] },
                },
                required: ["over", "under"]
              },
              cards: {
                type: Type.OBJECT,
                properties: {
                  over: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER }, description: { type: Type.STRING } }, required: ["label", "value", "description"] },
                  under: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER }, description: { type: Type.STRING } }, required: ["label", "value", "description"] },
                },
                required: ["over", "under"]
              },
              offsides: {
                type: Type.OBJECT,
                properties: {
                  over: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER }, description: { type: Type.STRING } }, required: ["label", "value", "description"] },
                  under: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER }, description: { type: Type.STRING } }, required: ["label", "value", "description"] },
                },
              },
              shots: {
                type: Type.OBJECT,
                properties: {
                  over: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER }, description: { type: Type.STRING } }, required: ["label", "value", "description"] },
                  under: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.NUMBER }, description: { type: Type.STRING } }, required: ["label", "value", "description"] },
                },
              },
            },
            required: ["goals", "corners", "cards"],
          },
        },
        required: ["over15", "over25", "over35", "under15", "under25", "under35", "under45", "btts", "dc1X", "dc12", "dcX2", "corners", "cards", "golden"],
      },
      topPlayers: {
        type: Type.OBJECT,
        properties: {
          attack: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                stats: { type: Type.STRING },
              },
              required: ["name", "stats"],
            },
          },
          defense: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                stats: { type: Type.STRING },
              },
              required: ["name", "stats"],
            },
          },
        },
      },
      handicap: {
        type: Type.OBJECT,
        properties: {
          line: { type: Type.STRING },
          probability: { type: Type.NUMBER },
        },
        required: ["line", "probability"],
      },
      bestOpportunity: { type: Type.STRING },
      confidence: { 
        type: Type.STRING,
        enum: ["Baixo", "Médio", "Alto", "Muito Alto"]
      },
      ticketOver: { 
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      ticketUnder: { 
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      summary: { type: Type.STRING },
      referee: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          avgCards: { type: Type.NUMBER },
          avgFouls: { type: Type.NUMBER },
          style: { type: Type.STRING },
        },
      },
      h2h: {
        type: Type.OBJECT,
        properties: {
          lastMatches: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                date: { type: Type.STRING },
                match: { type: Type.STRING },
                score: { type: Type.STRING },
                result: { type: Type.STRING },
              },
            },
          },
          stats: {
            type: Type.OBJECT,
            properties: {
              homeWins: { type: Type.NUMBER },
              awayWins: { type: Type.NUMBER },
              draws: { type: Type.NUMBER },
              avgGoals: { type: Type.NUMBER },
            },
          },
        },
      },
      halfStats: {
        type: Type.OBJECT,
        properties: {
          firstHalf: {
            type: Type.OBJECT,
            properties: {
              over05: { type: Type.NUMBER },
              over15: { type: Type.NUMBER },
              avgGoals: { type: Type.NUMBER },
            },
          },
          secondHalf: {
            type: Type.OBJECT,
            properties: {
              over05: { type: Type.NUMBER },
              over15: { type: Type.NUMBER },
              avgGoals: { type: Type.NUMBER },
            },
          },
        },
      },
      offsides: {
        type: Type.OBJECT,
        properties: {
          avgHome: { type: Type.NUMBER },
          avgAway: { type: Type.NUMBER },
          probabilityOver: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                value: { type: Type.NUMBER },
              },
            },
          },
        },
      },
      shots: {
        type: Type.OBJECT,
        properties: {
          avgHome: { type: Type.NUMBER },
          avgAway: { type: Type.NUMBER },
          probabilityOver: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                value: { type: Type.NUMBER },
              },
              required: ["label", "value"],
            },
          },
          onGoal: {
            type: Type.OBJECT,
            properties: {
              avgHome: { type: Type.NUMBER },
              avgAway: { type: Type.NUMBER },
              probabilityOver: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    value: { type: Type.NUMBER },
                  },
                  required: ["label", "value"],
                },
              },
            },
            required: ["avgHome", "avgAway", "probabilityOver"]
          }
        },
      },
      maxSecurityBars: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            label: { type: Type.STRING },
            value: { type: Type.NUMBER },
            category: { type: Type.STRING, enum: ["Gols", "Cantos", "Cartões", "Impedimentos", "Tempo", "Geral", "Chutes"] },
            description: { type: Type.STRING },
          },
          required: ["label", "value", "category", "description"],
        },
      },
    },
    required: ["game", "sport", "probabilities", "bestOpportunity", "confidence", "ticketOver", "ticketUnder", "summary", "maxSecurityBars"],
  },
};

export interface DeepAnalysis {
  overallProbability: string;
  riskScore: string;
  expectedValue: string;
  ticketVerdict: "FORTE" | "MODERADO" | "ARRISCADO";
  overallSummary: string;
  actionableAdvice: string[];
  alerts: string[];
  bets: {
    match: string;
    selection: string;
    odds: string;
    analysis: string;
    probability: string;
    riskLevel: "baixo" | "médio" | "alto";
    confidenceLevel: string;
    alternativeSuggestion?: string;
    justification?: string;
  }[];
  optimizedTicket: string[];
  hiddenInsights: string[];
  detailedAnalysis: string;
  topPlayers?: {
    attack: { name: string; stats: string }[];
    defense: { name: string; stats: string }[];
  };
}

export interface SmartTicket {
  title: string;
  selections: {
    match: string;
    market: string;
    odds: string;
    probability: string;
    justification: string;
  }[];
  totalOdds: string;
  confidence: string;
  mathematicalAnalysis: string;
}

export interface VerificationResult {
  status: "GREEN" | "RED" | "PENDING";
  summary: string;
  details: {
    selection: string;
    result: string;
    isCorrect: boolean | null;
  }[];
}

const smartTicketSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    selections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          match: { type: Type.STRING },
          market: { type: Type.STRING },
          odds: { type: Type.STRING },
          probability: { type: Type.STRING },
          justification: { type: Type.STRING },
        },
        required: ["match", "market", "odds", "probability", "justification"]
      }
    },
    totalOdds: { type: Type.STRING },
    confidence: { type: Type.STRING },
    mathematicalAnalysis: { type: Type.STRING },
  },
  required: ["title", "selections", "totalOdds", "confidence", "mathematicalAnalysis"]
};

const verificationResultSchema = {
  type: Type.OBJECT,
  properties: {
    status: { type: Type.STRING, enum: ["GREEN", "RED", "PENDING"] },
    summary: { type: Type.STRING },
    details: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          selection: { type: Type.STRING },
          result: { type: Type.STRING },
          isCorrect: { type: Type.BOOLEAN, nullable: true },
        },
        required: ["selection", "result"]
      }
    }
  },
  required: ["status", "summary", "details"]
};

const deepAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    overallProbability: { type: Type.STRING },
    riskScore: { type: Type.STRING },
    expectedValue: { type: Type.STRING },
    ticketVerdict: { type: Type.STRING, enum: ["FORTE", "MODERADO", "ARRISCADO"] },
    overallSummary: { type: Type.STRING },
    actionableAdvice: { type: Type.ARRAY, items: { type: Type.STRING } },
    alerts: { type: Type.ARRAY, items: { type: Type.STRING } },
    bets: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          match: { type: Type.STRING },
          selection: { type: Type.STRING },
          odds: { type: Type.STRING },
          analysis: { type: Type.STRING },
          probability: { type: Type.STRING },
          riskLevel: { type: Type.STRING, enum: ["baixo", "médio", "alto"] },
          confidenceLevel: { type: Type.STRING },
          alternativeSuggestion: { type: Type.STRING },
          justification: { type: Type.STRING },
        },
        required: ["match", "selection", "analysis", "probability", "riskLevel", "confidenceLevel"]
      }
    },
    optimizedTicket: { type: Type.ARRAY, items: { type: Type.STRING } },
    hiddenInsights: { type: Type.ARRAY, items: { type: Type.STRING } },
    detailedAnalysis: { type: Type.STRING },
    topPlayers: {
      type: Type.OBJECT,
      properties: {
        attack: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              stats: { type: Type.STRING },
            },
            required: ["name", "stats"],
          },
        },
        defense: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              stats: { type: Type.STRING },
            },
            required: ["name", "stats"],
          },
        },
      },
    },
  },
  required: ["overallProbability", "riskScore", "expectedValue", "ticketVerdict", "overallSummary", "actionableAdvice", "alerts", "bets", "optimizedTicket", "hiddenInsights", "detailedAnalysis"],
};

export async function analyzeTicket(images: { mimeType: string; data: string }[]): Promise<DeepAnalysis> {
  const systemInstruction = `
    Você é um especialista sênior em análise esportiva, com mais de 30 anos de experiência, agora atuando como um módulo AVANÇADO dentro de um aplicativo chamado BetAnalyzer Pro.

    IMPORTANTE:
    - Este é um NOVO MÓDULO (ABA EXTRA) chamado "Análise Profunda + Inteligência Preditiva".
    - Sua função é realizar uma análise extremamente detalhada e inteligente de um bilhete de apostas a partir da imagem enviada.

    SIGA RIGOROSAMENTE:
    1. Liste cada aposta/seleção EXATAMENTE NA MESMA ORDEM em que aparecem no bilhete.
    2. Para cada aposta, forneça: match, selection, odds, analysis, probability, riskLevel, confidenceLevel.
    3. REGRA AVANÇADA DE SEGURANÇA: Se a probabilidade for MENOR que 75%, você DEVE fornecer alternativeSuggestion e justification. Se for 75% ou maior, deixe esses campos vazios.
    4. Calcule: overallProbability, riskScore, expectedValue.
    5. Gere um resumo estratégico: overallSummary (máx 2 frases), ticketVerdict ("FORTE", "MODERADO", "ARRISCADO").
    6. Gere recomendações práticas (actionableAdvice).
    7. Gere o "Bilhete Otimizado" (optimizedTicket).
    8. Análise Profunda (detailedAnalysis): Faça um cruzamento inteligente considerando últimos jogos, médias, tendências, H2H, força ofensiva/defensiva, odds e manipulação.
    9. Insights Ocultos (hiddenInsights).
    10. ALERTAS INTELIGENTES (alerts): Jogos perigosos, odds suspeitas, zebras.

    IMPORTANTE:
    - NÃO invente jogos inexistentes.
    - NÃO altere a ordem das apostas.
    - NÃO omita nenhuma seleção.
    - Responda 100% em português (PT-BR).
  `;

  const contents = { 
    parts: [
      ...images.map(img => ({ inlineData: img })),
      { text: "Analise este bilhete de apostas e os dados de jogos fornecidos para realizar o refinamento profundo conforme as instruções." }
    ] 
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: deepAnalysisSchema,
      },
    });

    const text = response.text;
    
    if (!text) throw new Error("Resposta vazia da IA");
    return JSON.parse(text);
  } catch (error) {
    console.error("Error in deep analysis:", error);
    throw error;
  }
}

export async function generateSmartTicket(images: { mimeType: string; data: string }[]): Promise<SmartTicket> {
  const systemInstruction = `
    Você é um Matemático e Analista Estatístico de Elite.
    Sua missão é criar uma MÚLTIPLA (Bilhete) com assertividade surreal (beirando 100%) usando APENAS os dados fornecidos nos prints.

    REGRAS CRÍTICAS:
    1. NÃO use busca externa. Use apenas os dados dos prints.
    2. Realize cálculos matemáticos precisos baseados nas médias e tendências dos prints.
    3. Selecione as 3-5 melhores opções (Gols, Escanteios ou Cartões) que ofereçam a maior segurança.
    4. Justifique cada escolha matematicamente (ex: "Média de 10.5 cantos nos últimos 5 jogos + tendência de 80% over 8.5").
    5. Calcule a Odd Total aproximada.
    6. Forneça uma análise matemática geral do bilhete.
    
    Responda em Português (PT-BR).
  `;

  const contents = { 
    parts: [
      ...images.map(img => ({ inlineData: img })),
      { text: "Com base nestes prints de estatísticas, monte uma múltipla de alta assertividade. Use cálculos matemáticos precisos." }
    ] 
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: smartTicketSchema,
      },
    });

    const text = response.text;

    if (!text) throw new Error("Resposta vazia da IA");
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating smart ticket:", error);
    throw error;
  }
}

export async function verifyTicketResult(ticketText: string): Promise<VerificationResult> {
  const systemInstruction = `
    Você é um Verificador de Resultados de Apostas.
    O usuário enviará um texto formatado (como o enviado para WhatsApp/Telegram) contendo as seleções e, possivelmente, os resultados dos jogos.
    Sua tarefa é analisar o texto e determinar se o bilhete foi "GREEN" (vencido), "RED" (perdido) ou "PENDING" (ainda não finalizado).

    REGRAS:
    1. Identifique cada seleção no texto.
    2. Verifique se o resultado do jogo (se presente no texto ou via busca rápida se necessário para validar o status atual) confirma a seleção.
    3. Retorne o status geral e o detalhamento de cada item.
    
    Responda em Português (PT-BR).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: ticketText,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: verificationResultSchema,
      },
    });

    const text = response.text;

    if (!text) throw new Error("Resposta vazia da IA");
    return JSON.parse(text);
  } catch (error) {
    console.error("Error verifying ticket:", error);
    throw error;
  }
}
export async function analyzeGames(input: string | { mimeType: string; data: string }[]): Promise<MatchAnalysis[]> {
  const systemInstruction = `
    Foco em Futebol (mercados de gols OVER/UNDER, Ambos Marcam, Dupla Hipótese e Handicap) e Tênis (mercados de Games OVER/UNDER, Vencedor e Handicap de Games).
    
    REGRAS:
    - Use dados reais e atualizados.
    - Pense como um analista de casas de apostas.
    - IMPORTANTE: Todas as probabilidades devem ser números inteiros entre 0 e 100 (ex: use 78 em vez de 0.78).
    
    FUTEBOL:
    - Analise: últimos 10 jogos, médias de gols, ESCANTEIOS, CARTÕES, CHUTES e CHUTES NO GOL, frequências, desempenho mandante/visitante.
    - NOVOS DADOS (OBRIGATÓRIO EXTRAIR SE PRESENTE):
      - Médias e quantidades de gols (Total, Pró, Contra).
      - Estatísticas de 1º e 2º Tempo (Gols, Probabilidades Over 0.5/1.5).
      - Impedimentos (Offsides): Médias por time e probabilidades.
      - Chutes (Shots) e Chutes no Gol (Shots on Goal): Médias por time e probabilidades.
      - Juiz (Árbitro): Nome, média de cartões, faltas e estilo.
      - Confronto Direto (H2H): Últimos jogos entre os dois e estatísticas gerais.
    - BARRAS DE SEGURANÇA MÁXIMA (golden):
      - Para CADA categoria (Gols, Escanteios, Cartões, Impedimentos e CHUTES NO GOL), identifique OBRIGATORIAMENTE uma opção de OVER e uma opção de UNDER de segurança máxima (beirando 100%).
      - Exemplo: Over 0.5 Gols (100%) e Under 5.5 Gols (100%).
      - Preencha os campos golden.goals, golden.corners, golden.cards, golden.offsides e golden.shots com seus respectivos Over e Under, incluindo uma description justificando a segurança baseada nos dados.
    - BARRAS DE SEGURANÇA EXTRA (maxSecurityBars):
      - Além das duplas acima, identifique outras 3-5 oportunidades avulsas de "Segurança Máxima" (ex: "1º Tempo Over 0.5", "Juiz Méd. 3.5 Cartões", "Chutes no Gol Over 4.5").
    - NOVOS DADOS: Analise estatísticas de jogadores (Ataque: Gols, Assistências, Chutes; Defesa: Desarmes, Interceptações, Faltas, Cartões).
    - OBJETIVO: Encontrar as melhores opções de OVER e UNDER para cada modalidade (Gols, Cantos, Cartões, Chutes no Gol).
    - TOP 3 SELEÇÕES: Para Escanteios, Cartões e agora também CHUTES NO GOL, você deve identificar e retornar as TOP 3 melhores linhas de OVER e as TOP 3 melhores linhas de UNDER (totalizando 6 opções por modalidade). Escolha as linhas que ofereçam a maior probabilidade (beirando 100%).
    - BARRAS DOURADAS (GOLDEN BARS): Para CADA categoria (Gols, Escanteios, Cartões e CHUTES NO GOL), identifique a opção de OVER e a opção de UNDER mais segura de todas (as que beiram 100% de assertividade).
      - O "Golden Over" deve ser uma linha que bateu em 100% dos jogos analisados (ex: se em todos os jogos saiu pelo menos 1 gol, o Golden Over de Gols é "Over 0.5").
      - O "Golden Under" deve ser uma linha de segurança extrema que nunca foi atingida (ex: se o máximo de cantos foi 10, o Golden Under de Escanteios é "Under 12.5").
      - Você deve preencher obrigatoriamente os campos golden.goals, golden.corners, golden.cards e golden.shots com seus respectivos Over e Under.
    - ESTRATÉGIA DE LINHAS DINÂMICAS: Não use a mesma linha para Over e Under se isso resultar em baixa probabilidade. Busque linhas seguras e assertivas.
    - EXIBIÇÃO DE JOGADORES: No resumo da análise, destaque nominalmente os "Top Jogadores" que justificam as entradas (ex: "Entrada baseada no alto índice de desarmes de [Jogador X]").
    - Mercados: Over/Under Gols (1.5, 2.5, 3.5, 4.5), Ambos Marcam (BTTS), Dupla Hipótese, ESCANTEIOS, CARTÕES e CHUTES NO GOL (Over/Under dinâmicos).
    
    🔎 MÓDULO: ÚLTIMOS JOGOS (DADOS REAIS E VERIFICADOS)
    Sua tarefa é buscar e apresentar os últimos jogos reais de cada time informado (analise a quantidade que o usuário fornecer ou os últimos 5 se não especificado), com dados 100% corretos e atualizados de 2026.
    
    REGRAS OBRIGATÓRIAS:
    1. Busque os dados em fontes confiáveis: Google, Flashscore, SofaScore, Soccerway, ESPN.
    2. Os jogos devem ser: EXATAMENTE os últimos jogos disputados oficialmente, em ordem cronológica (do mais recente para o mais antigo).
    3. Para cada jogo, informe: Data, Nome dos times (Time A x Time B) e Placar exato.
    4. RESULTADO (MUITO IMPORTANTE): Use APENAS estas letras para o campo "result":
       - "V" para Vitória (Win)
       - "E" para Empate (Draw)
       - "D" para Derrota (Loss)
    5. CÁLCULO AUTOMÁTICO: Calcule o total de gols marcados, total de gols sofridos, média de gols marcados e média de gols sofridos (divida pelo número de jogos analisados).
    
    PROIBIDO: Inventar jogos ou placares, usar dados genéricos ou misturar temporadas sem critério.
    
    TÊNIS:
    - Analise: ranking ATP/WTA, desempenho no piso, H2H, fadiga e forma recente.
    - Mercados: Total de Games (Over/Under), Vencedor, Handicap de Games e Ambos vencem um set (equivalente ao BTTS).
    - Estatísticas: Siga a mesma lógica de buscar os últimos 5 jogos reais e calcular médias de games.
    
    SAÍDA:
    Retorne um array de objetos JSON seguindo o esquema fornecido.
    Para cada jogo, forneça probabilidades precisas e um resumo estratégico.
    No campo 'sport', use "Futebol" ou "Tênis".
    IMPORTANTE: Se o usuário enviar até 3 prints, eles representam: Time A, Time B e Confronto Direto (H2H). Extraia o máximo de informação de cada um.
  `;

  let contents: any;
  if (typeof input === "string") {
    contents = { parts: [{ text: input }] };
  } else {
    contents = { 
      parts: [
        ...input.map(media => ({ inlineData: media })),
        { text: "Analise os jogos nestas mídias (imagens ou vídeos). Se houver vídeos, eles podem ser gravações de tela mostrando estatísticas. Extraia todos os dados estatísticos (gols, escanteios, cartões, impedimentos, chutes, chutes no gol, juiz, etc.) para preencher as estatísticas e calcular as probabilidades de segurança máxima. Se houver 3 imagens, elas representam: Time Casa, Time Fora e Confronto Direto (H2H)." }
      ] 
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: systemInstruction + `
        
        IMPORTANT: Your response MUST be a valid JSON array of MatchAnalysis objects. 
        Do not include any other text, markdown backticks, or explanations.
        
        Expected JSON Structure:
        ${JSON.stringify(analysisSchema)}

        📊 MÓDULO: PROCESSAMENTO DE ÚLTIMOS JOGOS (SEM BUSCA)
        
        ⚠️ ATENÇÃO:
        - Você NÃO deve buscar dados na internet se o usuário fornecer os jogos no prompt ou via imagens.
        - Você NÃO deve inventar dados.
        - Você deve trabalhar APENAS com os dados fornecidos pelo usuário (texto ou imagens).
        - Analise a quantidade de jogos que o usuário fornecer (se mandar 3, analise 3; se mandar 10, analise 10).
        
        🎯 ENTRADA ESPERADA:
        O usuário pode fornecer os últimos jogos no formato: [Time A] x [Time B] – X-X ou através de prints de tela de sites como Sofascore/Flashscore.
        
        🎯 SUA FUNÇÃO:
        1. Identificar quais jogos pertencem ao time analisado e extrair OBRIGATORIAMENTE todos os dados estatísticos disponíveis (Data, Confronto, Placar Exato, Escanteios, Cartões, Impedimentos, Chutes, Chutes no Gol, Juiz, H2H, etc.) diretamente dos prints fornecidos.
        2. Processar estatísticas de jogadores fornecidas EXCLUSIVAMENTE nos prints.
           - Top jogadores ataque: Jogado - Gols - Assistências - Chutes no Gol - Chutes totais - Cartão amarelos.
           - Top jogadores defesa: Jogador - cartões amarelo - desarmes - interceptações - faltas.
        3. Somar e calcular médias para: Gols (Total, HT/FT), Escanteios, Cartões, Impedimentos, Chutes e Chutes no Gol.
        4. Identificar o Juiz e suas tendências se disponível.
        5. Extrair o histórico de Confronto Direto (H2H) se disponível.
        6. RESULTADO: Use "V" (Vitória), "E" (Empate), "D" (Derrota).
        7. BARRAS DE SEGURANÇA MÁXIMA: Identifique as 5-8 melhores oportunidades de "Segurança Máxima" entre todas as categorias e preencha o campo 'maxSecurityBars'.
        8. BARRAS DOURADAS (GOLDEN): Para Gols, Escanteios, Cartões, Impedimentos e CHUTES NO GOL, preencha obrigatoriamente as duplas Over/Under mais seguras.
        9. MENCIONAR JOGADORES: Cite os jogadores de destaque dos prints no campo 'summary' para validar a análise.
        10. Usar esses dados para preencher TODOS os campos do JSON, garantindo que a lista 'lastMatches' contenha os placares reais extraídos.
        
        🚫 PROIBIDO: Buscar dados externos quando os dados são fornecidos, inventar jogos ou alterar placares.
        
        ⚠️ SE O USUÁRIO NÃO FORNECER OS DADOS:
        Use o "MÓDULO: BUSCA INTELIGENTE VIA IA DO GOOGLE" configurado anteriormente para obter os dados reais via Google Search (buscando os últimos 5 jogos).
        `,
      },
    });

    let text = response.text || "";
    
    // Clean up markdown if present
    if (text.includes("```json")) {
      text = text.split("```json")[1].split("```")[0].trim();
    } else if (text.includes("```")) {
      text = text.split("```")[1].split("```")[0].trim();
    }

    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Error analyzing games:", error);
    throw error;
  }
}
