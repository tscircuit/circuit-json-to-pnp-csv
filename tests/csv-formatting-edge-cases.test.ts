import { expect, test } from "bun:test"
import type { AnyCircuitElement } from "circuit-json"
import {
  convertCircuitJsonToPickAndPlaceCsv,
  convertCircuitJsonToPickAndPlaceRows,
} from "../src"
import { mountingHoleCircuit } from "./fixtures/mounting-hole-circuit"

test("preserves CSV header when no placeable components remain", () => {
  const onlyMountingHoles = mountingHoleCircuit.slice(0, 3)
  expect(convertCircuitJsonToPickAndPlaceCsv(onlyMountingHoles)).toBe(
    "Designator,Mid X,Mid Y,Layer,Rotation",
  )
  expect(convertCircuitJsonToPickAndPlaceCsv([])).toBe(
    "Designator,Mid X,Mid Y,Layer,Rotation",
  )
})

test("normalizes -0 and -0.000 coordinates when exporting rows and CSV", () => {
  const circuit: AnyCircuitElement[] = [
    {
      type: "source_component",
      source_component_id: "source_r1",
      ftype: "simple_resistor",
      name: "R1",
      resistance: 1000,
    },
    {
      type: "pcb_component",
      pcb_component_id: "pcb_r1",
      source_component_id: "source_r1",
      center: { x: -1e-7, y: 0 },
      width: 1,
      height: 0.5,
      layer: "top",
      rotation: 0,
      obstructs_within_bounds: true,
    },
  ]

  const rows = convertCircuitJsonToPickAndPlaceRows(circuit, {
    flip_y_axis: true,
  })
  expect(Object.is(rows[0]?.mid_y, -0)).toBe(false)
  expect(rows[0]?.mid_y).toBe(0)
  expect(
    convertCircuitJsonToPickAndPlaceCsv(circuit, { flip_y_axis: true }),
  ).toBe("Designator,Mid X,Mid Y,Layer,Rotation\r\nR1,0.000,0.000,top,0")
})
