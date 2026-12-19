import type { PcbComponent } from "circuit-json"

export const isExcludedFromPlacement = (pcb: PcbComponent): boolean =>
  pcb.do_not_place === true ||
  pcb.metadata?.kicad_footprint?.attributes?.exclude_from_pos_files === true
