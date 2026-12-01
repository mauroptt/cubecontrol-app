// afterPack hook: ad-hoc sign the macOS app bundle (no Apple Developer ID).
// Apple Silicon refuses to run unsigned arm64 code; an ad-hoc signature is enough
// for local use. Users still need to clear the quarantine flag (see README-mac.md).
const { execFileSync } = require("node:child_process");
const path = require("node:path");

exports.default = async function afterPack(context) {
  if (context.electronPlatformName !== "darwin") return;
  const appName = `${context.packager.appInfo.productFilename}.app`;
  const appPath = path.join(context.appOutDir, appName);
  console.log(`[mac-adhoc-sign] codesign --sign - ${appPath}`);
  execFileSync("codesign", ["--force", "--deep", "--sign", "-", appPath], { stdio: "inherit" });
};
