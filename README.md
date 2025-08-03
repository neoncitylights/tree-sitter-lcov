# tree-sitter-lcov

An unofficial [lcov](https://github.com/linux-test-project/lcov/) grammar for tree-sitter. **lcov** is a code coverage tool that also has its own file format, which is commonly produced as `lcov.info`.

- Lcov repository: [linux-test-project/lcov](https://github.com/linux-test-project/lcov/)
- Manpage: [geninfo(1) manpage](https://manpages.debian.org/unstable/lcov/geninfo.1.en.html)

## Developing
1. Install the `tree-sitter` CLI. ([Instructions available](https://tree-sitter.github.io/tree-sitter/creating-parsers/1-getting-started.html#installation))
1. Run `npm install`.
1. Make any needed changes to `grammar.js`.
1. Run `tree-sitter generate` to generate the grammar; ensure there are no ambiguity errors.
1. [Write parser tests](https://tree-sitter.github.io/tree-sitter/creating-parsers/5-writing-tests.html) in the path `test/corpus`, either in existing files or new files.
1. Run `tree-sitter test`; ensure parser tests pass.
1. Repeat steps 3-6 as needed.

> [!TIP]
> To run a playground locally, prefer running `make playground` (instead of just `tree-sitter playground`). This command also runs `tree-sitter generate` + `tree-sitter build --wasm` beforehand to guarantee the playground will be up-to-date.

## License
This software is licensed under the MIT license ([`LICENSE`](./LICENSE) or <https://opensource.org/license/mit/>).

### Contribution
Unless you explicitly state otherwise, any contribution intentionally submitted for inclusion in the work by you, as defined in the MIT license, shall be licensed as above, without any additional terms or conditions.
