#!/bin/sh
# Concatenates the parts into one artifact page. Order matters.
cd "$(dirname "$0")/src"
cat a.css.html c.kit.html b.body.html r-*.html > ../house-of-her.html
wc -c ../house-of-her.html
