# Publish Checklist

Run this before each push to `main`.

1. Confirm file has boundary framing where needed.
2. Confirm high-risk claims are tagged as observation/interpretation/hypothesis.
3. Remove any implied medical instruction or treatment wording.
4. Keep raw measurements unchanged when present.
5. Verify links resolve and use canonical URLs.
6. Ensure filename is clear and stable.
7. Confirm page fits intended lane: public, community, or private.
   See `ACCESS_BOUNDARIES.md`; frontmatter is not access control.
8. Run `python3 tools/site_frame.py`, which keeps link previews and the shared
   frame the same on every page (the Golden Document *Site Frame*).
9. Check spelling/typos in titles and key sections.
10. Add the release's entry at the top of the release log.
11. Commit with a clear message describing scope.
