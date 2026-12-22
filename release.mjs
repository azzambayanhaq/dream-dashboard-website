export const releases =
  "https://github.com/azzambayanhaq/dream-dashboard-releases/releases";

export function releaseInfo(data) {
  if (data === null)
    return { version: "", bytes: 0, hash: "", url: releases, checksum: "" };
  const { version, bytes, hash } = data;
  if (
    typeof version !== "string" ||
    !/^\d+\.\d+\.\d+$/.test(version) ||
    !Number.isSafeInteger(bytes) ||
    bytes <= 0 ||
    typeof hash !== "string" ||
    !/^[a-f0-9]{64}$/i.test(hash)
  )
    throw Error("Metadata rilis tidak valid");
  const base = releases + "/download/v" + version + "/";
  return {
    version,
    bytes,
    hash: hash.toUpperCase(),
    url: base + "Dream-Dashboard-" + version + "-x64-setup.exe",
    checksum: base + "SHA256SUMS.txt",
  };
}
