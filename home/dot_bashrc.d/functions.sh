#!/usr/bin/env bash

shopt -s nullglob

# shellcheck source=./fns/cls2
for f in "$HOME"/.bashrc.d/fns/*; do source "$f"; done
