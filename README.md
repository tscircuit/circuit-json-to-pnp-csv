# circuit-json-to-pnp-csv

Serialize prepared pick-and-place rows as CSV.

## Installation

```sh
bun add circuit-json-to-pnp-csv @tscircuit/circuit-json-util
```

## Usage

Prepare placement rows with `@tscircuit/circuit-json-util`, then serialize them:

```ts
import { convertCircuitJsonToPickAndPlaceRows } from "@tscircuit/circuit-json-util"
import { convertPickAndPlaceRowsToCsv } from "circuit-json-to-pnp-csv"

const rows = convertCircuitJsonToPickAndPlaceRows(circuitJson, {
  supplier: "jlcpcb",
})
const csv = convertPickAndPlaceRowsToCsv(rows)
```

`convertPickAndPlaceRowsToCsv(rows)` writes `Designator`, `Mid X`, `Mid Y`,
`Layer` and `Rotation`. Coordinates use three decimal places; rotations are
written as supplied, including bottom-side angles. It does not fetch parts,
analyze pads, change metadata or calculate rotations.

For prebuilt Circuit JSON, use `populatePartOrientationMetadata` from
`@tscircuit/circuit-json-util` before preparing rows when orientation metadata is
missing or stale. Core and the shared utility recover the same canonical
pin-1 frame without changing the board's geometry or component rotation.
See the [utility documentation](https://github.com/tscircuit/circuit-json-util#pick-and-place-preparation)
for supplier conventions, strict CAD-alignment checks, optional factory offsets
and diagnostics.

## Compatibility API

`convertCircuitJsonToPickAndPlaceCsv(circuitJson, options)` remains available.
It delegates row preparation to `@tscircuit/circuit-json-util`, then calls the
rows serializer. `convertCircuitJsonToPickAndPlaceRows` and its types are
re-exported for existing consumers. The legacy
`populatePartOrientationMetadata` re-export is deprecated; import it directly
from the utility package.

No orientation implementation lives in this package. `pcb_component.rotation`
is preserved in the input Circuit JSON throughout preparation and serialization.

## Testing

```sh
bun test
```

## License

[MIT License](LICENSE)
