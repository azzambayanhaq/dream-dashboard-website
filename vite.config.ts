import { defineConfig } from "vite";
import { readFileSync } from "node:fs";
import { releaseInfo } from "./release.mjs";
import metadata from "./release.json" with { type: "json" };

const account =
  process.env.PUBLIC_APP_URL || "https://dreamapp.nicedream.my.id";
if (
  account &&
  (!account.startsWith("https://") || new URL(account).origin !== account)
)
  throw Error(
    "PUBLIC_APP_URL harus berupa origin HTTPS tanpa garis miring akhir.",
  );
export default defineConfig({
  envDir: false,
  publicDir: false,
  define: {
    __RELEASE__: JSON.stringify({ ...releaseInfo(metadata), account }),
  },
  plugins: [
    {
      name: "font-license",
      apply: "build",
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "font-license.txt",
          source: readFileSync(
            "node_modules/@fontsource-variable/plus-jakarta-sans/LICENSE",
          ),
        });
      },
    },
  ],
});
