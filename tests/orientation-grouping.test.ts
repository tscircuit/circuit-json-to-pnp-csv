import { expect, test } from "bun:test"
import type { AnyCircuitElement, PcbComponent } from "circuit-json"
import { populatePartOrientationMetadata } from "../src"
import fixture from "./assets/sk9822-routed-without-orientation.circuit.json"

test("groups interleaved pads by component even when pads come before parts", async () => {
  const first = structuredClone(fixture) as AnyCircuitElement[]
  const second = structuredClone(first)
  const findPcb = (rows: AnyCircuitElement[]) =>
    rows.find((v): v is PcbComponent => v.type === "pcb_component")!
  const a = findPcb(first)
  const b = findPcb(second)
  const input: AnyCircuitElement[] = []
  for (const item of second) {
    if (item.type === "pcb_smtpad") {
      item.pcb_component_id = "pcb_second"
      item.pcb_smtpad_id += "_second"
      if (item.shape !== "polygon") item.x += 30
    }
    if (item.type === "source_component") {
      item.source_component_id = "source_second"
    }
  }
  b.pcb_component_id = "pcb_second"
  b.source_component_id = "source_second"
  b.center.x += 30
  b.rotation = (a.rotation + 180) % 360
  for (const part of [a, b]) {
    part.supplier_pin1_location_map = { jlcpcb: "bottomside_left" }
  }
  for (let i = 0; i < first.length; i++) {
    if (first[i]!.type === "pcb_smtpad") input.push(first[i]!, second[i]!)
  }
  input.push(
    b,
    a,
    ...[...first, ...second].filter((v) => v.type === "source_component"),
  )
  const before = structuredClone(input)
  const result = await populatePartOrientationMetadata(input, {
    partsEngineDisabled: true,
  })
  expect(result.filter((v) => v.type === "pcb_component")).toEqual([
    { ...b, pin1_location: "rightside_bottom" },
    { ...a, pin1_location: "leftside_top" },
  ])
  expect(input).toEqual(before)
})
