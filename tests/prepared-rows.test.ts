import { expect, test } from "bun:test"
import { convertPickAndPlaceRowsToCsv, type PickAndPlaceRow } from "../src"

test("serializes prepared angles verbatim without supplier adjustment or normalization", () => {
  const rows: PickAndPlaceRow[] = [
    {
      designator: "U1",
      mid_x: 1.23456,
      mid_y: -4,
      layer: "top",
      rotation: 450,
    },
    { designator: "U2", mid_x: 2, mid_y: 3, layer: "bottom", rotation: -90 },
    { designator: "D,3", mid_x: 0, mid_y: 0, layer: "bottom", rotation: 270 },
  ]
  const original = structuredClone(rows)
  expect(convertPickAndPlaceRowsToCsv(rows)).toBe(
    'Designator,Mid X,Mid Y,Layer,Rotation\r\nU1,1.235,-4.000,top,450\r\nU2,2.000,3.000,bottom,-90\r\n"D,3",0.000,0.000,bottom,270',
  )
  expect(rows).toEqual(original)
})
