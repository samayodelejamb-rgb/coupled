import test from 'node:test';
import assert from 'node:assert/strict';
import { BOARD_PRESETS, BOARD_PRESET_LIST } from './pcbLayout';

test('every preset is keyed by its own id and has a KiCad file name', () => {
  for (const [key, preset] of Object.entries(BOARD_PRESETS)) {
    assert.equal(preset.id, key);
    assert.match(preset.fileName, /\.kicad_pcb$/);
  }
  assert.equal(BOARD_PRESET_LIST.length, Object.keys(BOARD_PRESETS).length);
});

test('presets report clean rule summaries', () => {
  for (const preset of BOARD_PRESET_LIST) {
    assert.equal(preset.rulesSummary.drcViolations, 0);
    assert.ok(preset.rulesSummary.minClearanceMm > 0);
    assert.ok(preset.rulesSummary.traceWidthMm > 0);
  }
});
