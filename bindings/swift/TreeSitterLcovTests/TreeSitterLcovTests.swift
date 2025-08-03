import XCTest
import SwiftTreeSitter
import TreeSitterLcov

final class TreeSitterLcovTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_lcov())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading lcov grammar")
    }
}
