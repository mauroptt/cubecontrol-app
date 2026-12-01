# CubeControl on macOS (fork)

Unofficial macOS build of [CubeControl](https://github.com/MrGariZack/cubecontrol-app).
The app code is unchanged; this fork only adds macOS packaging and a CI job.

## Install

1. Download the `.dmg` for your Mac from Releases (or the `cubecontrol-macos`
   artifact of the "Release (macOS)" workflow):
   - `mac-arm64` — Apple Silicon (M1/M2/M3/M4)
   - `mac-x64` — Intel
2. Drag **CubeControl** into **Applications**.
3. The build is not notarized by Apple, so clear the quarantine flag once:

   ```sh
   xattr -cr /Applications/CubeControl.app
   ```

   (Alternative: right-click the app → Open → Open.)
4. Connect the CUBE Baby over USB-C and close CubeSuite if it is open.

No driver or udev rule is needed — the pedal is class-compliant USB MIDI and
macOS exposes it through CoreMIDI.

## Build locally

```sh
git clone https://github.com/MrGariZack/cubecontrol Tonehub
git clone <this fork> tonehub-app
cd Tonehub && pnpm install && pnpm build
cd ../tonehub-app && pnpm install && pnpm desktop:dist:mac
# output: apps/desktop/out/*.dmg
```

Requires Node 22, pnpm 10 and the Xcode command line tools.

**Safety:** IR uploads overwrite the selected cabinet. Export your bank first.
See [apps/desktop/SAFETY.md](apps/desktop/SAFETY.md).
