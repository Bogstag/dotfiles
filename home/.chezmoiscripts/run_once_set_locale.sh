#!/usr/bin/env bash

set -e

# Ensure script is run without sudo to avoid permission issues
userId="$(id -u)"
if [[ ${userId} == "0" ]]; then
	echo "Please do not run this script with sudo. Exiting."
	exit 1
fi
echo "Not sudo, good boy"

# LC_ALL=
if [[ ${LC_ALL=} != "" ]]; then
	echo "This cannot have a value, investigate what causing this"
	exit 1
fi
echo "LC_ALL is not set, perfect, now we can start!"

#########:- Vars -:############
echo "Setting vars"
score=0
correct_language="en_US:sv:en"
en="en_US.UTF-8"
sv="sv_SE.UTF-8"
###############################

# LANGUAGE=en_US:sv:en
if [[ ${LANGUAGE} != "$correct_language" ]]; then
	((score += 1))
	echo "[Wrong]: ${LANGUAGE} should be: LANGUAGE=${correct_language}"
fi
# LANG=en_US.UTF-8
if [[ ${LANG} != "$en" ]]; then
	((score += 1))
	echo "[Wrong]: ${LANG} should be: LANG=${en} | Score: ${score}"
fi
# LC_NUMERIC=sv_SE.UTF-8
if [[ ${LC_NUMERIC} != "$sv" ]]; then
	((score += 1))
	echo "[Wrong]: ${LC_NUMERIC} should be: LC_NUMERIC=${sv} | Score: ${score}"
fi
# LC_TIME=sv_SE.UTF-8
if [[ ${LC_TIME} != "$sv" ]]; then
	((score += 1))
	echo "[Wrong]: ${LC_TIME} should be: LC_TIME=${sv} | Score: ${score}"
fi
# LC_COLLATE=sv_SE.UTF-8
if [[ ${LC_COLLATE} != "$sv" ]]; then
	((score += 1))
	echo "[Wrong]: ${LC_COLLATE} should be: LC_COLLATE=${sv} | Score: ${score}"
fi
# LC_MONETARY=sv_SE.UTF-8
if [[ ${LC_MONETARY} != "$sv" ]]; then
	echo "[Wrong]: ${LC_MONETARY} should be: LC_MONETARY=${sv} | Score: ${score}"
	((score += 1))
fi
# LC_PAPER=sv_SE.UTF-8
if [[ ${LC_PAPER} != "$sv" ]]; then
	((score += 1))
	echo "[Wrong]: ${LC_PAPER} should be: LC_PAPER=${sv} | Score: ${score}"
fi
# LC_NAME=sv_SE.UTF-8
if [[ ${LC_NAME} != "$sv" ]]; then
	((score += 1))
	echo "[Wrong]: ${LC_NAME} should be: LC_NAME=${sv} | Score: ${score}"
fi
# LC_ADDRESS=sv_SE.UTF-8
if [[ ${LC_ADDRESS} != "$sv" ]]; then
	((score += 1))
	echo "[Wrong]: ${LC_ADDRESS} should be: LC_ADDRESS=${sv} | Score: ${score}"
fi
# LC_TELEPHONE=sv_SE.UTF-8
if [[ ${LC_TELEPHONE} != "$sv" ]]; then
	((score += 1))
	echo "[Wrong]: ${LC_TELEPHONE} should be: LC_TELEPHONE=${sv} | Score: ${score}"
fi
# LC_MEASUREMENT=sv_SE.UTF-8
if [[ ${LC_MEASUREMENT} != "$sv" ]]; then
	((score += 1))
	echo "[Wrong]: ${LC_MEASUREMENT} should be: LC_MEASUREMENT=${sv} | Score: ${score}"
fi
# LC_IDENTIFICATION=sv_SE.UTF-8
if [[ ${LC_IDENTIFICATION} != "$sv" ]]; then
	((score += 1))
	echo "[Wrong]: ${LC_IDENTIFICATION} should be: LC_IDENTIFICATION=${sv} | Score: ${score}"
fi

echo "${score} settings is wrong."

# Removed GB English locales too much work with spelling and so on.
# I give up, and I hate myself for it.

if [[ ${score} -gt 0 ]]; then
	echo "Setting settings for user locale..."

	userLocaleFile="/home/${USER}/.config/locale.conf"

	# ${XDG_CONFIG_HOME:-${HOME:-/home/${USER}}/.config}/locale.conf

	if [[ ! -f $userLocaleFile ]]; then
		echo "Creating ${userLocaleFile}"
		touch "$userLocaleFile"
	fi

	echo "Setting locale in ${userLocaleFile}"

	bash -c 'cat > /home/${USER:?}/.config/locale.conf <<EOF
# Do not set LC_ALL it overrides everything below!
# LC_ALL

# Primary language is British English.
# First fallback to Swedish, second fallback to generic English.
LANGUAGE=en_US:sv:en

# Global default fallback for everything else
LANG=en_US.UTF-8

# Localisable natural-language messages
# LC_MESSAGES inherits from LANG
# Character classification
# LC_CTYPE inherits from LANG

# String collation
# Sorting (Swedish: Z, Å, Ä, Ö)
LC_COLLATE=sv_SE.UTF-8

# Swedish regional formats
LC_ADDRESS=sv_SE.UTF-8

# Metadata describing the locale
LC_IDENTIFICATION=sv_SE.UTF-8

# Settings related to measurements
LC_MEASUREMENT=sv_SE.UTF-8

# Formatting of monetary values or im not allowed to play ABBA.
LC_MONETARY=sv_SE.UTF-8

# Formatting of salutations for persons.
# I want to receive some salutations.
LC_NAME=sv_SE.UTF-8

# Formatting of nonmonetary numeric values
LC_NUMERIC=sv_SE.UTF-8

# Settings related to the standard paper size
# We love the A4 (but it can improve), not that letter crap.
LC_PAPER=sv_SE.UTF-8

# Formats to be used with telephone services
LC_TELEPHONE=sv_SE.UTF-8

# Formatting of date and time values
# The correct smaller to bigger format, not that flip floping format.
LC_TIME=sv_SE.UTF-8
EOF'

	echo "User locale done. Reboot to apply changes. > sudo reboot"
fi

if [[ ${score} -gt 5 ]]; then
	echo "Setting settings for system locale..."

	# Add Swedish and US English locales,
	echo "Generating en_US.UTF-8 sv_SE.UTF-8 locales..."
	sudo locale-gen en_US.UTF-8 sv_SE.UTF-8

	# Write desired locales directly to /etc/locale.conf
	echo "Setting locale in /etc/locale.conf..."
	sudo bash -c 'cat > /etc/locale.conf <<EOF
# Do not set LC_ALL it overrides everything below!
# LC_ALL

# Primary language is British English.
# First fallback to Swedish, second fallback to generic English.
LANGUAGE=en_US:sv:en

# Global default fallback for everything else
LANG=en_US.UTF-8
# Localisable natural-language messages
# LC_MESSAGES inherits from LANG
# Character classification
# LC_CTYPE inherits from LANG

# String collation
# Sorting (Swedish: Z, Å, Ä, Ö)
LC_COLLATE=sv_SE.UTF-8

# Swedish regional formats
LC_ADDRESS=sv_SE.UTF-8
# Metadata describing the locale
LC_IDENTIFICATION=sv_SE.UTF-8
# Settings related to measurements
LC_MEASUREMENT=sv_SE.UTF-8
# Formatting of monetary values or im not allowed to play ABBA.
LC_MONETARY=sv_SE.UTF-8
# Formatting of salutations for persons.
# I want to receive some salutations.
LC_NAME=sv_SE.UTF-8
# Formatting of nonmonetary numeric values
LC_NUMERIC=sv_SE.UTF-8
# Settings related to the standard paper size
# We love the A4 (but it can improve), not that letter crap.
LC_PAPER=sv_SE.UTF-8
# Formats to be used with telephone services
LC_TELEPHONE=sv_SE.UTF-8
# Formatting of date and time values
# The correct smaller to bigger format, not that flip floping format.
LC_TIME=sv_SE.UTF-8
EOF'

	echo "Reboot to apply changes. > sudo reboot"
fi
