import { preview } from "astro";
process.env.STUDIO_PREVIEW = "1";
await preview({ server: { host: "127.0.0.1", port: 4337 } });
