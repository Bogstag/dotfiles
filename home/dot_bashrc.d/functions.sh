#!/usr/bin/env bash
for f in "${HOME}"/.bashrc.d/fns/*; do source "${f}"; done
