import {
  convertCircuitJsonToPickAndPlaceRows,
  type PickAndPlaceConversionOptions,
  type PickAndPlaceRow,
} from "@tscircuit/circuit-json-util"
import type { AnyCircuitElement } from "circuit-json"
import Papa from "papaparse"

export {
  convertCircuitJsonToPickAndPlaceRows,
  type PickAndPlaceConversionOptions,
  type PickAndPlaceRotationWarning,
  type PickAndPlaceRow,
} from "@tscircuit/circuit-json-util"

/** @deprecated Import orientation preparation from @tscircuit/circuit-json-util. */
export {
  populatePartOrientationMetadata,
  type PartOrientationOptions,
} from "@tscircuit/circuit-json-util"

/** Serialize prepared rows as supplied; coordinates use three decimal places. */
export const convertPickAndPlaceRowsToCsv = (
  rows: readonly PickAndPlaceRow[],
): string =>
  Papa.unparse(
    rows.map((row) => ({
      Designator: row.designator,
      "Mid X": row.mid_x.toFixed(3),
      "Mid Y": row.mid_y.toFixed(3),
      Layer: row.layer,
      Rotation: row.rotation,
    })),
  )

/** Compatibility entry point. Circuit JSON preparation belongs to circuit-json-util. */
export const convertCircuitJsonToPickAndPlaceCsv = (
  circuitJson: readonly AnyCircuitElement[],
  opts: PickAndPlaceConversionOptions = {},
): string =>
  convertPickAndPlaceRowsToCsv(
    convertCircuitJsonToPickAndPlaceRows(circuitJson, opts),
  )
