#!/usr/bin/env bash
# shellcheck shell=bash
# shellcheck disable=SC2034,SC2320

set +u
#
# Is Set
echo "==================================="
#
var=hello
echo 'var eq hello'
echo "..................................."
#
echo "'var'             '${var}'"
echo "$var"
var=hello
var_word=hello2
echo "'var_word'         '${var}_word' "
echo "$var"
var=hello
echo "'var:-word'       '${var:-word}'"
echo "$var"
var=hello
echo "'var-word'        '${var-word}'"
echo "$var"
var=hello
echo "'var:=word'       '${var:=word}'"
echo "$var"
var=hello
echo "'var=word'        '${var=word}'"
echo "$var"
var=hello
echo "'var:?message'    '${var:?message}'"
echo "$var"
var=hello
echo "'var?message'     '${var?message}'"
echo "$var"
var=hello
echo "'var?'            '${var?}"
echo "$var"
var=hello
echo "'var:+word'       '${var:+word}'"
echo "$var"
var=hello
echo "'var+word'        '${var+word}'"
echo "==================================="
#
unset var
echo 'var is unset'
echo "..................................."
#
echo "'var'             ${var}"
echo "$var"
unset var
echo "'var_word'         ${var}_word"
echo "$var"
unset var
echo "'var:-word'       ${var:-word}"
echo "$var"
unset var
echo "'var-word'        ${var-word}"
echo "$var"
unset var
echo "'var:=word'       ${var:=word}"
echo "$var"
unset var
echo "'var=word'        ${var=word}"
echo "$var"
unset var
# echo "'var:?message'    ${var:?message}"
# echo "'var?message'     ${var?message}"
echo "$var"
unset var
# echo "'var?'            ${var?}"
echo "$var"
unset var
echo "'var:+word'       ${var:+word}"
echo "$var"
unset var
echo "'var+word'        ${var+word}"
echo "$var"
unset var
echo "==================================="
#
var=""
echo 'var is empty'
echo "..................................."
#
echo "'var'             ${var}"
echo "$var"
var=""
var_word=""
echo "'var_word'         ${var}_word"
echo "$var"
var=""
echo "'var:-word'       ${var:-word}"
echo "$var"
var=""
echo "'var-word'        ${var-word}"
echo "$var"
var=""
echo "'var:=word'       ${var:=word}"
echo "$var"
var=""
echo "'var=word'        ${var=word}"
echo "$var"
var=""
# echo "'var:?message'    ${var:?message}"
echo "$var"
var=""
echo "'var?message'     ${var?message}"
echo "$var"
var=""
echo "'var?'            ${var?}"
echo "$var"
var=""
echo "'var:+word'       ${var:+word}"
echo "$var"
var=""
echo "'var+word'        ${var+word}"
echo "==================================="
