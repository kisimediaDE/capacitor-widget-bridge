require 'json'

package = JSON.parse(File.read(File.join(__dir__, 'package.json')))

Pod::Spec.new do |s|
  s.name = 'CapacitorWidgetBridge'
  s.version = package['version']
  s.summary = package['description']
  s.license = package['license']
  s.homepage = package['repository']['url'].sub(/\Agit\+/, '')
  s.author = package['author']
  s.source = { :git => s.homepage, :tag => "v#{s.version}" }
  s.source_files = 'ios/Sources/**/*.{swift,h,m,c,cc,mm,cpp}'
  s.resource_bundles = { 'CapacitorWidgetBridge' => ['ios/Sources/WidgetBridgePlugin/PrivacyInfo.xcprivacy'] }
  s.ios.deployment_target = '16.0'
  s.dependency 'Capacitor', '~> 9.0'
  s.swift_version = '5.7'
end
