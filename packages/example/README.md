# @arieldrio/example

Replace with one paragraph: what the package does, for whom and why. Follow [docs/standards/documentation.md](../../docs/standards/documentation.md).

| | |
| --- | --- |
| **Does** | Turns any text into a URL slug |
| **Runs on** | Any JavaScript runtime; no dependencies |

## Install

```sh
pnpm add @arieldrio/example
```

npm and other package managers work too. Node `>=22.18`. List any peers here, with their ranges.

## Quickstart

1. Install the package (above).
2. Make a slug:

   ```ts
   import { slugify } from "@arieldrio/example";

   slugify("Hello World"); // "hello-world"
   ```

## Interface

| Entry | Exports | Reference |
| --- | --- | --- |
| `@arieldrio/example` | `slugify()` | [index.md](docs/reference/index.md) |

## Guides

- [Slugify user input](docs/guides/slugify-user-input.md): build URLs from titles typed by users.

## Update

Versions follow SemVer on the package's exports. While the version is `0.x`, a minor release may break: read the [changelog](CHANGELOG.md) before you upgrade.
