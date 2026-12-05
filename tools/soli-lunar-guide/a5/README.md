# The A5 edition

Builds the A5 PDF that Kit sends (form 10224590) from the same `../source.html`.

    python3 a5.py ../source.html m.html 13 "$(cat extra.css)"
    node meas.cjs $PWD/m.html guide.pdf

`meas.cjs` prints the height each page needs (210mm fits A5) and prints the PDF.
`extra.css` lets the longest pages run onto a second A5 page at a heading;
add a page there when the guide grows. Root 13px keeps the type readable in print.
2026-12-05: 25 A5 pages.
