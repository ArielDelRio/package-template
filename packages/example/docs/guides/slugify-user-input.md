# Slugify user input

Build a URL path from a title a user typed. Uses [`slugify`](../reference/index.md#slugify).

1. Make the slug:

   ```ts
   import { slugify } from "@arieldrio/example";

   const slug = slugify(title);
   ```

2. Reject titles that leave nothing, such as `"!!!"`:

   ```ts
   if (slug === "") {
     throw new Error("The title needs at least one letter or digit.");
   }
   ```

3. Use it in the URL: `` `/posts/${slug}` ``.
