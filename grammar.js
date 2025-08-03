/**
 * @file lcov grammar for tree-sitter
 * @author Samantha Nguyen <contact@samanthanguyen.me>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
	name: "lcov",

	extras: $ => [
		$._whitespace,
		$.comment,
	],
	supertypes: $ => [
		$.coverage_record,
	],

	rules: {
		source_file: $ => repeat($.coverage_section),

		coverage_section: $ => seq(
			optional($.test_name_record),
			$.source_file_record,
			optional($.version_record),
			repeat($.coverage_record),
			$.end_of_record_record,
		),

		coverage_record: $ => choice(
			$.function_line_record,
			$.function_alias_record,
			$.function_name_record,
			$.function_data_record,
			$.functions_found_record,
			$.functions_hit_record,
			$.mcdc_record,
			$.mr_found_record,
			$.mr_hit_record,
			$.branch_data_record,
			$.branches_found_record,
			$.branches_hit_record,
			$.line_data_record,
			$.lines_found_record,
			$.lines_hit_record,
		),

		// TN:<test name>
		test_name_record: $ => seq(
			'TN',
			immColon(),
			field('test_name', $.string),
		),

		// SF:<path to the source file>
		source_file_record: $ => seq(
			token.immediate('SF'),
			immColon(),
			field('source_file', $.string),
		),

		// VER:<version ID>
		version_record: $ => seq(
			'VER',
			immColon(),
			field('version_id', $.string),
		),

		// function records
		// FNL:<index>,<line number of function start>[,line number of function end>]
		function_line_record: $ => seq(
			'FNL',
			immColon(),
			field('index', $.integer), immComma(),
			field('line_start', $.integer),
			optionalCommaRule('line_end', $.integer),
		),
		// FNA:<index>,<execution count>,<name>
		function_alias_record: $ => seq(
			'FNA',
			immColon(),
			field('index', $.integer), immComma(),
			field('execution_count', $.integer), immComma(),
			field('alias', $.string), ','
		),
		// FN:<line number of function start>,[<line number of function end>,]<function name>
		function_name_record: $ => seq(
			'FN',
			immColon(),
			field('line_start', $.integer),
			optionalCommaRule('line_end', $.integer), immComma(),
			field('function_name', $.string),
		),
		// FNDA:<execution count>,<function name>
		function_data_record: $ => seq(
			'FNDA',
			immColon(),
			field('execution_count', $.integer), immComma(),
			field('function_name', $.string),
		),
		// FNF:<number of functions found>
		functions_found_record: $ => seq(
			'FNF',
			immColon(),
			field('found', $.integer),
		),
		// FNH:<number of function hit>
		functions_hit_record: $ => seq(
			'FNH',
			immColon(),
			field('hit', $.integer),
		),

		// branch records
		// BRDA:<line_number>,[<exception>]<block>,<branch>,<taken>
		branch_data_record: $ => seq(
			'BRDA',
			immColon(),
			field('line', $.integer), immComma(),
			optional(field('exception', $.exception)),
			field('block', $.integer), immComma(),
			field('branch', $.integer), immComma(),
			field('taken', choice('-', $.integer)),
		),
		exception: _ => 'e',

		// BRF:<number of branches found>
		branches_found_record: $ => seq(
			'BRF',
			immColon(),
			field('found', $.integer),
		),
		// BRH:<number of branches hit>
		branches_hit_record: $ => seq(
			'BRH',
			immColon(),
			field('found', $.integer),
		),

		// modified condition/decision coverage records
		// MCDC:<line_number>,<groupSize>,<sense>,<taken>,<index>,<expression>
		mcdc_record: $ => seq(
			'MCDC',
			immColon(),
			field('line_number', $.integer), immComma(),
			field('group_size', $.integer), immComma(),
			field('sense', $.sense), immComma(),
			field('taken', $.integer), immComma(),
			field('index', $.integer), immComma(),
			field('expression', $.string), immComma(),
		),
		sense: _ => choice('f', 't'),

		// MRF:<number of conditions found>
		mr_found_record: $ => seq(
			'MRF',
			immColon(),
			field('found', $.integer),
		),

		// MRH:<number of condition hit>
		mr_hit_record: $ => seq(
			'MRH',
			immColon(),
			field('hit', $.integer),
		),

		// line records
		// DA:<line number>,<execution count>[,<checksum>]
		line_data_record: $ => seq(
			'DA',
			immColon(),
			field('line', $.integer),
			immComma(),
			field('count', $.integer),
			optionalCommaRule('checksum', $.string),
		),
		// LH:<number of lines with a non-zero execution count>
		lines_found_record: $ => seq(
			'LF',
			immColon(),
			field('found', $.integer),
		),
		// LF:<number of instrumented lines>
		lines_hit_record: $ => seq(
			'LH',
			immColon(),
			field('hit', $.integer),
		),

		// end of record marker
		end_of_record_record: _ => 'end_of_record',

		integer: _ => /\d+/,
		string: _ => /.+/,
		_whitespace: _ => /\s+/,
		comment: _ => /#[^\n\r]*/,
	},
})

/**
 * @param {RuleOrLiteral} rule
			* @returns
			*/
function immRule(rule) {
	return token.immediate(rule)
}

function immColon() {
	return immRule(':')
}

function immComma() {
	return immRule(',')
}

/**
 * @param {string} fieldName
			* @param {RuleOrLiteral} rule
			* @returns
			*/
function optionalCommaRule(fieldName, rule) {
	return optional(
		seq(
			immComma(),
			field(fieldName, rule),
		),
	)
}
