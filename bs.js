

/**
 * @typedef {string | { toString(): string }} Renderable
 * @typedef {"replace" | "prepend" | "append"} InsertMode
 */

class _base {
    /** @type {string | null} */
    _id = null
    /** @type {string[]} */
    classes = []
    /** @type {string[]} */
    attributes = []
    /** @type {string[]} */
    styles = []

    /**
     * Set the element's `id` attribute.
     * @param {string} str
     * @returns {this}
     */
    id = (str) => {
        this._id = str
        return this
    }

    /** @returns {string} */
    idStr = () => this._id === null ? "" : `id="${this._id}"`

    /**
     * Add a CSS class name to the element.
     * @param {string} str
     * @returns {this}
     */
    class = (str) => {
        this.classes.push(str)
        return this
    }

    /** @returns {string} */
    classStr = () => `class="${this.classes.join(" ")}"`

    /**
     * Add a raw HTML attribute string (e.g. `loading="lazy"` or `"seamless"`).
     * @param {string} str
     * @returns {this}
     */
    attr = (str) => {
        this.attributes.push(str)
        return this
    }

    /**
     * Add multiple HTML attributes from key-value pairs.
     * @param {Record<string, string>} obj
     * @returns {this}
     */
    attrs = (obj) => {
        for (const [k, v] of Object.entries(obj)) {
            this.attr(`${k}=${v}`)
        }
        return this
    }

    /** @returns {string} */
    attributesStr = () => this.attributes.join(" ")

    /**
     * Add an inline CSS declaration.
     * @param {string} k CSS property name (e.g. `"padding-left"`)
     * @param {string} v CSS property value
     * @returns {this}
     */
    style = (k, v) => {
        this.styles.push(`${k}: ${v}`)
        return this
    }

    /**
     * Add multiple inline CSS declarations from a map of property names to values.
     * @param {Record<string, string>} stylemap
     * @returns {this}
     */
    styleMulti = (stylemap) => {
        for (let [k, v] of Object.entries(stylemap)) {
            this.style(k, v)
        }
        return this
    }

    /** @returns {string} */
    styleStr = () => {
        if (this.styles.length == 0) return "";
        return `style="${this.styles.join("; ") + "; "}"`
    }

    /** @returns {string} */
    tagBoilerPlate = () => [this.idStr(), this.classStr(), this.attributesStr(), this.styleStr()]
        .join(" ")
}

class _textBase extends _base {
    /** @param {Renderable} text */
    constructor(text) {
        super()
        /** @type {Renderable} */
        this.text = text
    }
}
class _A extends _textBase {
    /** @type {string} */
    _href = ""
    /** @param {Renderable} text */
    constructor(text) {
        super(text)
    }

    /**
     * Set the anchor's `href` attribute.
     * @param {string} href
     * @returns {this}
     */
    href = (href) => {
        this._href = href
        return this
    }

    /** @returns {string} */
    toString = () => `
        <a href="${this._href}" ${this.tagBoilerPlate()}> ${this.text}</a>
    `

}
/**
 * Create an `<a>` element builder.
 * @param {Renderable} text
 * @returns {_A}
 */
const a = (text) => new _A(text)


class _Hn extends _textBase {
    /** @type {1 | 2 | 3 | 4 | 5 | 6} */
    _n;
    /**
     * @param {1 | 2 | 3 | 4 | 5 | 6} n Heading level (1–6)
     * @param {Renderable} text
     */
    constructor(n, text) {
        super(text)
        if (n > 6 || n <= 0 || !Number.isInteger(n)) throw new Error("_Hn class must have n as an integer in [1, 6]");
        this._n = n;
    }

    /** @returns {string} */
    toString = () => `
        <h${this._n} ${this.tagBoilerPlate()}>${this.text}</h${this._n}>
    `
}
/**
 * Create an `<h1>` element builder.
 * @param {Renderable} text
 * @returns {_Hn}
 */
const h1 = (text) => new _Hn(1, text)
/**
 * Create an `<h2>` element builder.
 * @param {Renderable} text
 * @returns {_Hn}
 */
const h2 = (text) => new _Hn(2, text)
/**
 * Create an `<h3>` element builder.
 * @param {Renderable} text
 * @returns {_Hn}
 */
const h3 = (text) => new _Hn(3, text)
/**
 * Create an `<h4>` element builder.
 * @param {Renderable} text
 * @returns {_Hn}
 */
const h4 = (text) => new _Hn(4, text)
/**
 * Create an `<h5>` element builder.
 * @param {Renderable} text
 * @returns {_Hn}
 */
const h5 = (text) => new _Hn(5, text)
/**
 * Create an `<h6>` element builder.
 * @param {Renderable} text
 * @returns {_Hn}
 */
const h6 = (text) => new _Hn(6, text)

class _Div extends _base {

    /** @param {...Renderable} items */
    constructor(...items) {
        super()
        /** @type {Renderable[]} */
        this.items = items
    }

    /** @returns {string} */
    toString = () => `
    <div ${this.tagBoilerPlate()}>
        ${this.items.join("\n")}
    </div>
`
}
/**
 * Create a `<div>` element builder.
 * @param {...Renderable} items
 * @returns {_Div}
 */
const div = (...items) => new _Div(...items)

class _Header extends _base {

    /** @param {...Renderable} items */
    constructor(...items) {
        super()
        /** @type {Renderable[]} */
        this.items = items
    }

    /** @returns {string} */
    toString = () => `
    <header ${this.tagBoilerPlate()}>
        ${this.items.join("\n")}
    </header>
`
}
/**
 * Create a `<header>` element builder.
 * @param {...Renderable} items
 * @returns {_Header}
 */
const header = (...items) => new _Header(...items)

class _Img extends _base {
    /** @type {string} */
    _src = ""
    /** @type {string} */
    _alt = ""
    /**
     * @param {string} [src=""]
     * @param {string} [alt=""]
     */
    constructor(src = "", alt = "") {
        super()
        this._src = src
        this._alt = alt
    }

    /**
     * Set the image `src` attribute.
     * @param {string} src
     * @returns {this}
     */
    src = (src) => {
        this._src = src
        return this
    }

    /**
     * Set the image `alt` attribute.
     * @param {string} alt
     * @returns {this}
     */
    alt = (alt) => {
        this._alt = alt
        return this
    }

    /** @returns {string} */
    toString = () => `
        <img src="${this._src}" alt="${this._alt}" ${this.tagBoilerPlate()}>
    `
}
/**
 * Create an `<img>` element builder.
 * @param {string} [src=""]
 * @param {string} [alt=""]
 * @returns {_Img}
 */
const img = (src = "", alt = "") => new _Img(src, alt)

class _Iframe extends _base {
    /** @type {string} */
    _src = ""
    /** @param {string} [src=""] */
    constructor(src = "") {
        super()
        this._src = src
    }

    /**
     * Set the iframe `src` attribute.
     * @param {string} src
     * @returns {this}
     */
    src = (src) => {
        this._src = src
        return this
    }

    /** @returns {string} */
    toString = () => `
        <iframe src="${this._src}" ${this.tagBoilerPlate()}></iframe>
    `
}
/**
 * Create an `<iframe>` element builder.
 * @param {string} [src=""]
 * @returns {_Iframe}
 */
const iframe = (src = "") => new _Iframe(src)

class _Video extends _base {
    /** @type {string | null} */
    _src = null
    /** @param {...Renderable} items */
    constructor(...items) {
        super()
        /** @type {Renderable[]} */
        this.items = items
    }

    /**
     * Set the video `src` attribute.
     * @param {string} src
     * @returns {this}
     */
    src = (src) => {
        this._src = src
        return this
    }

    /** @returns {string} */
    toString = () => `
        <video ${this._src === null ? "" : `src="${this._src}"`} ${this.tagBoilerPlate()}>
            ${this.items.join("\n")}
        </video>
    `
}
/**
 * Create a `<video>` element builder.
 * @param {...Renderable} items
 * @returns {_Video}
 */
const video = (...items) => new _Video(...items)

/**
 * Replace `document.body` contents with the rendered object(s).
 * @param {Renderable | Iterable<Renderable>} objs
 */
const doc = (objs) => {
    insertIn(document.body, objs)
}

/**
 * Insert rendered element(s) into a DOM container.
 * @param {HTMLElement} elem
 * @param {Renderable | Iterable<Renderable>} objs
 * @param {InsertMode} [mode="replace"]
 */
const insertIn = (elem, objs, mode = "replace") => {
    let objsCopy = objs;
    if (!(Symbol.iterator in objsCopy)) {
        objsCopy = [objsCopy]
    }
    switch (mode) {
        default:
            elem.innerHTML = `${Array.of(...objsCopy).map(x => x.toString()).join("\n")}`
            break;
        case "prepend":
            elem.innerHTML = `${Array.of(...objsCopy, elem.innerHTML).map(x => x.toString()).join("\n")}`
            break;
        case "append":
            elem.innerHTML = `${Array.of(elem.innerHTML, ...objsCopy).map(x => x.toString()).join("\n")}`
            break;
        case "replace":
            elem.innerHTML = `${Array.of(...objsCopy).map(x => x.toString()).join("\n")}`
            break;
    }
}