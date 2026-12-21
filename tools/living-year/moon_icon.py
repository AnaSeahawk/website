import math
def moon_icon(e, cls="sky-moon"):
    """The Moon as it looks at lunation e (degrees), as sky-v1.js draws it on the home page."""
    r, c = 6, 7
    k = math.cos(math.radians(e)); waxing = e < 180; rx = abs(k) * r
    s1 = 1 if waxing else 0; s2 = 0 if ((k > 0) == waxing) else 1
    return (f'<svg class="{cls}" viewBox="0 0 14 14" aria-hidden="true">'
            f'<circle cx="7" cy="7" r="6" fill="currentColor" opacity="0.28"/>'
            f'<path d="M7 1 A6 6 0 0 {s1} 7 13 A{rx:.2f} 6 0 0 {s2} 7 1 Z" fill="currentColor"/>'
            f'<circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" stroke-width="0.8"/></svg>')
