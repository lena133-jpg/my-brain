#!/bin/sh
# Concatenates the parts into one artifact page. Order matters.
cd "$(dirname "$0")/src"
cat a.css.html c.kit.html e.form.html d.store.html b.body.html f.chat.html g.threads.html h.voice.html r-*.html x.fullpage.html y.diag.html z.boot.html > ../my-brain-house.html
wc -c ../my-brain-house.html
