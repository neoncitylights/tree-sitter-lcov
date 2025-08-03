// swift-tools-version:5.3

import Foundation
import PackageDescription

var sources = ["src/parser.c"]
if FileManager.default.fileExists(atPath: "src/scanner.c") {
    sources.append("src/scanner.c")
}

let package = Package(
    name: "TreeSitterLcov",
    products: [
        .library(name: "TreeSitterLcov", targets: ["TreeSitterLcov"]),
    ],
    dependencies: [
        .package(url: "https://github.com/tree-sitter/swift-tree-sitter", from: "0.8.0"),
    ],
    targets: [
        .target(
            name: "TreeSitterLcov",
            dependencies: [],
            path: ".",
            sources: sources,
            resources: [
                .copy("queries")
            ],
            publicHeadersPath: "bindings/swift",
            cSettings: [.headerSearchPath("src")]
        ),
        .testTarget(
            name: "TreeSitterLcovTests",
            dependencies: [
                "SwiftTreeSitter",
                "TreeSitterLcov",
            ],
            path: "bindings/swift/TreeSitterLcovTests"
        )
    ],
    cLanguageStandard: .c11
)
