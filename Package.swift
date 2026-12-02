// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "CapacitorWidgetBridge",
    platforms: [.iOS(.v16)],
    products: [
        .library(
            name: "CapacitorWidgetBridge",
            targets: ["WidgetBridgePlugin"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor.git", from: "9.0.0")
    ],
    targets: [
        .target(
            name: "WidgetBridgePlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor")
            ],
            path: "ios/Sources/WidgetBridgePlugin",
            resources: [.copy("PrivacyInfo.xcprivacy")]),
        .testTarget(
            name: "WidgetBridgePluginTests",
            dependencies: [
                "WidgetBridgePlugin",
                .product(name: "Capacitor", package: "capacitor")
            ],
            path: "ios/Tests/WidgetBridgePluginTests")
    ],
    swiftLanguageModes: [.v5]
)
