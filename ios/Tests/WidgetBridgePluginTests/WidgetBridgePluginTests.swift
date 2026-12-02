import Capacitor
import Foundation
import XCTest

@testable import WidgetBridgePlugin

final class WidgetBridgePluginTests: XCTestCase {
    func testStoresAndRemovesTextInTheRequestedSuite() throws {
        let plugin = WidgetBridgePlugin()
        let suite = "WidgetBridgePluginTests.\(UUID().uuidString)"
        let defaults = try XCTUnwrap(UserDefaults(suiteName: suite))
        defer { defaults.removePersistentDomain(forName: suite) }

        let options = ["key": "widgetText", "group": suite]
        let value = "Hello, widget!"
        var result: Any?
        func call(_ method: String, options: [String: String]) -> CAPPluginCall {
            CAPPluginCall(callbackId: "test", methodName: method, options: options) { response, _ in
                result = response?.data?["results"]
            } error: { error in
                XCTFail("Unexpected plugin rejection: \(error?.message ?? "Unknown error")")
            }
        }

        plugin.getItem(call("getItem", options: options))
        XCTAssertTrue(result is NSNull)

        plugin.setItem(call("setItem", options: options.merging(["value": value]) { _, new in new }))
        XCTAssertEqual(result as? Bool, true)
        XCTAssertEqual(defaults.string(forKey: "widgetText"), value)

        plugin.getItem(call("getItem", options: options))
        XCTAssertEqual(result as? String, value)

        plugin.removeItem(call("removeItem", options: options))
        XCTAssertEqual(result as? Bool, true)
        XCTAssertNil(defaults.string(forKey: "widgetText"))
    }
}
