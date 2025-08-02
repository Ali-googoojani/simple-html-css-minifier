export function minifyCSS(css) {
        const minify = css.replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\s*([{}:;,])\s*/g, '$1')
        .replace(/\s+/g, ' ')
        .replace(/;}/g, '}')
        .trim();
    return {
        "Size": css.length,
        "mainSource": css,
        "minifySize": minify.length,
        "minifySource": minify
    }
}

export function minifyHTML(html) {
    const minify = html
    .replace(/>\s+</g, '><')
    .replace(/<!--[\s\S]*?-->/g, '').trim();

    return {
        "Size": html.length,
        "mainSource": html,
        "minifySize": minify.length,
        "minifySource": minify
    }
}
