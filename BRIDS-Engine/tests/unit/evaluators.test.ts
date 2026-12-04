import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { scanCliches } from '../../evaluators/anti-cliche-filter.ts';
import {
  evaluateDeliverable,
  auditDeliverableText,
  auditSpecDocument,
  evaluateLegalFinancialInvariants,
  SDD_THRESHOLD
} from '../../evaluators/sdd-4d-rubric.ts';

describe('Evaluator Engine & Anti-Cliché Filters (@spec SPEC-ARCH-002)', () => {

  it('@spec REQ-001-F should detect banned LLM clichés and calculate penalty', () => {
    const roboticText =
      'En resumen, esta solución juega un papel crucial en el vertiginoso mundo de la tecnología. ' +
      'En conclusión, es importante destacar que lideramos un cambio de paradigma sin duda alguna.';

    const result = scanCliches(roboticText);

    assert.strictEqual(result.hasCliches, true, 'Must detect presence of clichés');
    assert.ok(result.detected.length >= 4, `Expected at least 4 clichés, found ${result.detected.length}`);
    assert.ok(result.totalPenalty >= 1.5, `Total penalty should be >= 1.5, got ${result.totalPenalty}`);
    assert.ok(result.cleanScore < 1.0, `Clean score must be heavily penalized, got ${result.cleanScore}`);
  });

  it('@spec REQ-001-G should award full score (2.0) to authentic, clean technical prose', () => {
    const cleanText =
      'BRIDS estructura cada inmueble mediante una SPV LLC en Delaware independiente de la C-Corp tecnológica. ' +
      'Las participaciones se emiten sobre Solana usando Metaplex Core con plugins de Freeze y Recovery.';

    const result = scanCliches(cleanText);

    assert.strictEqual(result.hasCliches, false, 'Clean text must have no clichés');
    assert.strictEqual(result.detected.length, 0, 'No phrases should be flagged');
    assert.strictEqual(result.totalPenalty, 0, 'Penalty must be 0');
    assert.strictEqual(result.cleanScore, 2.0, 'Full originality score (2.0) must be awarded');
  });

  it('@spec REQ-001-H should mark deliverable as passed when score >= 8.5/9.0', () => {
    const dimensions = {
      goalIcp: 2.4,            // / 2.5
      techRigor: 2.4,          // / 2.5
      founderVoice: 1.9,       // / 2.0
      originalityLexicon: 1.9  // / 2.0
    };
    const penalty = 0.1; // 2.4 + 2.4 + 1.9 + 1.9 - 0.1 = 8.5

    const report = evaluateDeliverable(dimensions, penalty, ['Excelente rigor técnico RWA']);

    assert.strictEqual(report.score, 8.5, 'Final score must accurately reflect sum minus penalty');
    assert.strictEqual(report.passed, true, 'Score >= 8.5 must pass the quality gate');
    assert.strictEqual(report.threshold, SDD_THRESHOLD);
  });

  it('@spec REQ-001-H should reject deliverable when score < 8.5/9.0', () => {
    const dimensions = {
      goalIcp: 2.1,
      techRigor: 2.0,
      founderVoice: 1.6,
      originalityLexicon: 1.5
    }; // Total: 7.2

    const report = evaluateDeliverable(dimensions, 0, ['Faltan anclas on-chain de Solana']);

    assert.strictEqual(report.score, 7.2);
    assert.strictEqual(report.passed, false, 'Score < 8.5 must be rejected');
  });

  it('@spec REQ-001-CLEF should evaluate with Clef System One and guarantee SHA-256 idempotence', () => {
    const draft =
      'Eliminamos la intermediación en sindicaciones inmobiliarias mediante contratos inteligentes sobre Solana y Metaplex Core ' +
      'con plugins de Freeze y Recovery. Cada activo opera bajo una SPV LLC en Delaware con verificación KYC en Stripe Identity ' +
      'para Real Estate Sponsors que requieren liquidez y costos de estructuración predecibles. Agenda una demo técnica hoy.';
    const spec = { intent: { target_icp: 'Real Estate Sponsors' } };

    const firstEval = auditDeliverableText(draft, spec);
    const secondEval = auditDeliverableText(draft, spec);

    assert.ok(firstEval.clef_decision, 'Report must include clef_decision metadata');
    assert.match(firstEval.clef_decision.cache_key, /^[a-f0-9]{64}$/, 'Cache key must be a 64-char SHA-256 hex digest');
    assert.strictEqual(firstEval.clef_decision.cache_key, secondEval.clef_decision.cache_key, 'SHA-256 key must be identical');
    assert.deepEqual(firstEval.clef_decision.probabilities, secondEval.clef_decision.probabilities, 'Clef probabilities must be 100% idempotent');
    assert.strictEqual(firstEval.total_score, secondEval.total_score, 'Total 4D score must be 100% idempotent');
  });

  it('@spec REQ-001-FALLBACK should block heuristic-fallback from auto-passing >= 8.5 and flag manual/LLM review', () => {
    const prevDisable = process.env.CLEF_DISABLE_NETWORK;
    process.env.CLEF_DISABLE_NETWORK = '1';
    try {
      const cleanDraft =
        'BRIDS estructura cada proyecto inmobiliario mediante una SPV LLC en Delaware independiente de BRIDS Inc. ' +
        'Los activos se emiten sobre Solana usando Metaplex Core con plugins de Freeze y Recovery vinculados a Stripe Identity ' +
        'para Real Estate Sponsors que requieren costos fijos y trazabilidad institucional. Agenda una demo técnica en sponsors@brids.io.';
      const spec = { intent: { target_icp: 'Real Estate Sponsors' } };

      const report = auditDeliverableText(cleanDraft, spec);

      assert.strictEqual(report.clef_decision.engine, 'heuristic-fallback');
      assert.strictEqual(report.clef_decision.needs_llm_or_manual_review, true);
      assert.strictEqual(report.needs_llm_or_manual_review, true);
      assert.ok(report.total_score <= 8.4, `Expected fallback score <= 8.4, got ${report.total_score}`);
      assert.strictEqual(report.passed, false, 'heuristic-fallback must never auto-pass >= 8.5');
    } finally {
      if (prevDisable === undefined) {
        delete process.env.CLEF_DISABLE_NETWORK;
      } else {
        process.env.CLEF_DISABLE_NETWORK = prevDisable;
      }
    }
  });

  it('@spec REQ-001-INVARIANTS should fail deliverables and specs on legal/financial invariant violations', () => {
    const pctFeeAndNonBd =
      'BRIDS.io opera como software Non-Broker-Dealer bajo Exchange Act §15(a)(1), cobrando 1.5% success fee sobre el capital levantado en Solana. Agenda una demo.';
    const finraNoBd =
      'Pagaremos comisiones a promotores externos en LatAm usando la exención Foreign Finders de FINRA Rule 2040(c) desde nuestra Delaware C-Corp tecnológica. Agenda una demo.';
    const phase1Liquidity247 =
      'En Fase 1 bajo Reg D 506(c) y Reg S con lock-up estatutario, los inversores disfrutan de liquidez secundaria P2P 24/7 en Solana desde el día uno. Agenda una demo.';

    const d1 = evaluateLegalFinancialInvariants(pctFeeAndNonBd);
    const d2 = evaluateLegalFinancialInvariants(finraNoBd);
    const d3 = evaluateLegalFinancialInvariants(phase1Liquidity247);

    assert.ok(d1.some((d) => d.includes('critical_defect')), 'Must flag % fee + Non-Broker-Dealer claim');
    assert.ok(d2.some((d) => d.includes('critical_defect')), 'Must flag FINRA Rule 2040(c) without active FINRA BD');
    assert.ok(d3.some((d) => d.includes('critical_defect')), 'Must flag Phase 1 24/7 P2P liquidity under Reg D/S');

    for (const badText of [pctFeeAndNonBd, finraNoBd, phase1Liquidity247]) {
      const report = auditDeliverableText(badText, { intent: { target_icp: 'Real Estate Sponsors' } });
      assert.strictEqual(report.passed, false, 'Invariant violation must fail deliverable');
      assert.ok(report.total_score <= 6.0, `Invariant violation must cap score <= 6.0, got ${report.total_score}`);
      assert.ok((report.critical_defects?.length ?? 0) > 0, 'Report must include critical_defects');

      const specReport = auditSpecDocument(
        `## Desglose Estructural (Outline)\n- copywriting\n- Solana & Delaware SPV\n\n${badText}`,
        {
          execution_engine: 'native_squad',
          subagents: ['business-consultant'],
          approved_skills: ['copywriting'],
          validation_contract: {
            acceptance_criteria: ['c1', 'c2', 'c3'],
            required_technical_anchors: ['Solana', 'Delaware SPV'],
          },
        }
      );
      assert.strictEqual(specReport.passed, false, 'Invariant violation must fail spec audit');
      assert.ok(specReport.defects.some((d) => d.includes('critical_defect')));
    }
  });

});
