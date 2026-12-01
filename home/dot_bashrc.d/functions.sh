#!/usr/bin/env bash
# shellcheck disable=SC1091
# shellcheck source=./fns/nothing
for f in ~/.bashrc.d/fns/*; do source "${f}"; done
