#!/usr/bin/env -S usage bash
# shellcheck shell=bash
# !/usr/bin/env bash
#MISE description="Check files with HK"
#USAGE arg "[files]" var=#true help="Files to check"
#USAGE flag "--fix" help="Run fix commands instead of check commands for this invocation"
#USAGE flag "--all" negate="--staged"  help="Select all tracked and eligible untracked files, then apply step filters"
#USAGE flag "--plan" help="Print the plan instead of running the hook"
#USAGE flag "--stage" help="Enable auto-staging of fixed files"
#USAGE flag "--staged" negate="--all" negate="[files]" help="Run on staged files only without stashing unstaged changes"

if [[ ${usage_fix:-false} == "true" ]]; then usage_fix="--fix"; fi
if [[ ${usage_all:-false} == "true" ]]; then usage_all="--all"; fi
if [[ ${usage_plan:-false} == "true" ]]; then usage_plan="--plan"; fi
if [[ ${usage_stage:-false} == "true" ]]; then usage_stage="--stage"; fi
if [[ ${usage_staged:-false} == "true" ]]; then usage_staged="--staged"; fi

hk check --junit-xml ./output/tests/hk-check.junit.xml \
	"$usage_fix" \
	"$usage_all" \
	"$usage_plan" \
	"$usage_stage" \
	"$usage_staged" \
	--no-fail-fast

# if [[ "${usage_all:-#false}" = "#true" ]]; then
# hk check --junit-xml ./output/tests/hk-check.junit.xml \
#     --all "${usage_all:-#false}" \
#     --plan "${usage_plan:-#false}" \
#     --stage "${usage_stage:-#false}" \
#     "${usage_files:-null}"
# elif [[ "${usage_staged:-#false}" = "#true" ]]; then
# hk check --junit-xml ./output/tests/hk-check.junit.xml \
#     --plan "${usage_plan:-#false}" \
#     --stage "${usage_stage:-#false}" \
#     --staged "${usage_staged:-#false}" \
#     "${usage_files:-null}"
# elif [[ "${usage_plan:-#false}" = "#true" ]]; then
# hk check --junit-xml ./output/tests/hk-check.junit.xml \
#     --plan "${usage_plan:-#false}" \
#     --stage "${usage_stage:-#false}" \
#     --staged "${usage_staged:-#false}" \
#     "${usage_files:-null}"
# fi

# if [[ "${usage_clean:-false}" = "false" && "${usage_new:-false}" = "false"  ]]; then

# fi

# run="hk check --junit-xml ./output/tests/hk-check.junit.xml"
# run="mise run HK-Check --plan"
