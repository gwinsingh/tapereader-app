Small checks for the page. Run from `tapereader-app`.

- `python scripts/yearreview/tools/pagetext.py` prints every visible word of the built page, for a read as a stranger.
- `python scripts/yearreview/tools/links.py urls.txt` fetches each address in a list into `pages/` (make that folder first) and prints the answer code. 403 and 429 are bot walls; 404 and 410 are dead links.
