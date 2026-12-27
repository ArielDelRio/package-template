# Reference: `@arieldrio/example`

Everything the main entry exports. For tasks that use it, see the [guides](../../README.md#guides).

## `slugify`

```ts
function slugify(text: string): string;
```

Turns `text` into a lowercase slug of letters, digits and single hyphens.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` | Any text. Accents are removed; other characters outside `a-z` and `0-9` become hyphens. |

Returns the slug, without leading or trailing hyphens. Returns `""` when `text` has no letters or digits. Never throws.

```ts
slugify("Crème Brûlée!"); // "creme-brulee"
```
