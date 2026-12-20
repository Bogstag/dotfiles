#!/usr/bin/env -S usage bash

set -e

# M ISE description="Check"
# M ISE alias="c"
# M ISE sources=["Cargo.toml", "src/**/*.rs"]
# M ISE outputs=["target/debug/mycli"]
# M ISE env={RUST_BACKTRACE = "1"}
# M ISE depends=["lint", "test"]
# M ISE tools={rust="1.90"}
# U SAGE flag "-c --clean" help="Clean the build directory before building"
# U SAGE flag "-p --profile <profile>" help="Build with the specified profile" default="dev" {
# U SAGE   choices "dev" "release"
# U SAGE }
# U SAGE flag "-u --user <user>" help="The user to build for"
# U SAGE complete "user" run="mycli users"
# U SAGE arg "<target>" help="The target to build"

echo "Under construction"
