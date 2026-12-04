import { expect, test } from "bun:test"
import { createHash } from "node:crypto"
import { convertCircuitJsonToPickAndPlaceRows } from "@tscircuit/circuit-json-util"
import type { AnyCircuitElement } from "circuit-json"
import {
  convertCircuitJsonToPickAndPlaceCsv,
  convertPickAndPlaceRowsToCsv,
} from "../src"
import generatedCircuit from "./assets/real-supplier/generated-selected-parts.circuit.json"

test("serializes shared supplier rows once as the exact verified CSV", async () => {
  const circuit = structuredClone(generatedCircuit) as AnyCircuitElement[]
  const original = structuredClone(circuit)
  const options = {
    supplier: "jlcpcb" as const,
    onRotationWarning: () => {},
  }
  const rows = convertCircuitJsonToPickAndPlaceRows(circuit, options)
  const rowsBeforeSerialization = structuredClone(rows)
  const csv = convertPickAndPlaceRowsToCsv(rows)
  expect(csv).toBe(
    await Bun.file(
      new URL("./assets/real-supplier/jlcpcb-verified.csv", import.meta.url),
    ).text(),
  )
  expect(createHash("sha256").update(csv).digest("hex")).toBe(
    "a174e597838bee42edb4a260dc805e2f84ce4eb6ea9a5546a4c0c01d473f6361",
  )
  expect(convertCircuitJsonToPickAndPlaceCsv(circuit, options)).toBe(csv)
  expect(rows).toEqual(rowsBeforeSerialization)
  expect(circuit).toEqual(original)
})
