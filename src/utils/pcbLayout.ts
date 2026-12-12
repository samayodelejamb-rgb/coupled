/**
 * Reference boards offered in the start dialog.
 *
 * The 3D scene always renders the converted board in `public/models/board.*`;
 * these presets only supply the labels and rule summary shown in the UI.
 */
export interface PcbBoardPreset {
  id: 'sensor-node' | 'usb-pd';
  name: string;
  fileName: string;
  rulesSummary: {
    minClearanceMm: number;
    traceWidthMm: number;
    drcViolations: number;
  };
}

export const BOARD_PRESETS: Record<PcbBoardPreset['id'], PcbBoardPreset> = {
  'sensor-node': {
    id: 'sensor-node',
    name: 'STM32 Sensor Node',
    fileName: 'sensor-node-rev2.kicad_pcb',
    rulesSummary: { minClearanceMm: 0.15, traceWidthMm: 0.2, drcViolations: 0 },
  },
  'usb-pd': {
    id: 'usb-pd',
    name: 'USB-C PD Controller',
    fileName: 'usbc-pd-100w.kicad_pcb',
    rulesSummary: { minClearanceMm: 0.2, traceWidthMm: 0.35, drcViolations: 0 },
  },
};

export const BOARD_PRESET_LIST: PcbBoardPreset[] = Object.values(BOARD_PRESETS);
