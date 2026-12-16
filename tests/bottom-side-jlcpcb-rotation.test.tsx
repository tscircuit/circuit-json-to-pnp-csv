import { expect, test } from "bun:test"
import { Circuit } from "tscircuit"
import {
  convertCircuitJsonToPickAndPlaceCsv,
  convertCircuitJsonToPickAndPlaceRows,
} from "../src"

test("converts bottom-side SOD-123 and SOT-23 rotations for JLCPCB pick-and-place (#41)", async () => {
  const circuit = new Circuit()
  circuit.add(
    <board width="24mm" height="16mm" routingDisabled>
      <diode
        name="D1"
        footprint="sod123"
        pcbX={-9}
        pcbY={4}
        pcbRotation={0}
        layer="top"
      />
      <diode
        name="D2"
        footprint="sod123"
        pcbX={-3}
        pcbY={4}
        pcbRotation={90}
        layer="top"
      />
      <diode
        name="D3"
        footprint="sod123"
        pcbX={3}
        pcbY={4}
        pcbRotation={0}
        layer="bottom"
      />
      <diode
        name="D4"
        footprint="sod123"
        pcbX={9}
        pcbY={4}
        pcbRotation={90}
        layer="bottom"
      />
      <chip
        name="U1"
        footprint="sot23"
        pcbX={-9}
        pcbY={-4}
        pcbRotation={0}
        layer="top"
      />
      <chip
        name="U2"
        footprint="sot23"
        pcbX={-3}
        pcbY={-4}
        pcbRotation={90}
        layer="top"
      />
      <chip
        name="U3"
        footprint="sot23"
        pcbX={3}
        pcbY={-4}
        pcbRotation={0}
        layer="bottom"
      />
      <chip
        name="U4"
        footprint="sot23"
        pcbX={9}
        pcbY={-4}
        pcbRotation={90}
        layer="bottom"
      />
    </board>,
  )
  await circuit.renderUntilSettled()
  const circuitJson = circuit.getCircuitJson()

  const rows = convertCircuitJsonToPickAndPlaceRows(circuitJson, {
    supplier: "jlcpcb",
    onRotationWarning: () => {},
  })
  expect(rows.map((r) => [r.designator, r.layer, r.rotation])).toEqual([
    ["D1", "top", 0],
    ["D2", "top", 90],
    ["D3", "bottom", 0],
    ["D4", "bottom", 270],
    ["U1", "top", 0],
    ["U2", "top", 90],
    ["U3", "bottom", 0],
    ["U4", "bottom", 270],
  ])

  const csv = convertCircuitJsonToPickAndPlaceCsv(circuitJson, {
    supplier: "jlcpcb",
    onRotationWarning: () => {},
  })
  expect(csv).toContain("D3,3.000,4.000,bottom,0")
  expect(csv).toContain("D4,9.000,4.000,bottom,270")
  expect(csv).toContain("U3,3.000,-4.000,bottom,0")
  expect(csv).toContain("U4,9.000,-4.000,bottom,270")
})
