# Contributing

## Development

Use Node.js 24 or later and install the locked dependencies with `npm ci`.

- `npm run build` generates the API reference and builds the ESM, CommonJS, and browser bundles.
- `npm run lint` checks TypeScript and formatting. On macOS, install SwiftLint with `brew install swiftlint` to include Swift.
- `npm run verify` builds the plugin for iOS, Android, and web. iOS requires Xcode 27 or later. Android requires JDK 21, the Android SDK 37 platform and Build Tools 37.0.0.
- Follow the [example app instructions](./example-app/README.md) to test storage and widget refresh on each platform.

## Publishing

1. Set the release version in `package.json`, update both npm lockfiles, and add the release notes to [CHANGELOG.md](./CHANGELOG.md).
2. Run `npm pack --dry-run` and check that the bundle, native sources, Android consumer rules, and iOS privacy manifest are included. Packing and publishing build the package automatically.
3. After CI passes, push a `v<version>` tag that matches `package.json`. The release workflow reruns the platform checks before publishing to npm.
4. Use the corresponding changelog entry for the GitHub release notes.

The npm publish job authenticates with OpenID Connect. In the npm package settings, authorize GitHub Actions for `kisimediaDE/capacitor-widget-bridge` and `release.yml`, leave the environment name blank, and enable **Allow npm publish**. [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/#for-github-actions)
