import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Release license gate. Publishing is blocked until the public SDK license
// (MIT) is accepted and in place: package.json says MIT and a LICENSE file exists.

const root = dirname(
  fileURLToPath(new URL("../package.json", import.meta.url)),
);

const manifest = JSON.parse(
  await readFile(join(root, "package.json"), { encoding: "utf8" }),
);

if (manifest.license !== "MIT") {
  throw new Error(
    `Publication is blocked: package.json license is ${JSON.stringify(manifest.license)}, but a release requires "MIT".`,
  );
}

const license = await readFile(join(root, "LICENSE"), {
  encoding: "utf8",
}).catch(() => "");

if (license.trim().length === 0) {
  throw new Error(
    "Publication is blocked: a non-empty LICENSE file must exist at the repository root.",
  );
}

if (!/\bMIT License\b/i.test(license)) {
  throw new Error(
    "Publication is blocked: the LICENSE file must contain the MIT License text.",
  );
}

process.stdout.write("Release license gate passed (MIT).\n");
