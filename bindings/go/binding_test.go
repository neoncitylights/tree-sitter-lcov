package tree_sitter_lcov_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_lcov "github.com/neoncitylights/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_lcov.Language())
	if language == nil {
		t.Errorf("Error loading lcov grammar")
	}
}
