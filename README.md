# bs.js

Simple, stupid, html-as-js single file JavaScript library

to use: include this in the HTML 
```HTML
<script src="https://cdn.jsdelivr.net/gh/RainMa22/bs.js@<commit_hash>/bs.js"></script>
```

## Basic usage

The library provides element builders such as `div`, `h1`, and `a`. Pass their
rendered result to `insertIn` to replace a container's contents:

```html
<main id="app"></main>
<script src="https://cdn.jsdelivr.net/gh/RainMa22/bs.js@<commit_hash>/bs.js"></script>
<script>
const app = document.querySelector("#app");
insertIn(app, div(
    h1("Hello from bs.js").class("title"),
    a("Visit the home page").href("/")
).class("card"));
</script>
```

## Adding simple Single-Page App routing

Append the following code in a script block/js file after running inserting the above script:

```js 
const render = (path = location.pathname) => {
    switch (path.toLowerCase()) {
        default:
        case "":
        case "/":
        case "index":
        case "index.htm":
        case "index.html":
            // DOM manipulation for index here
            break;
    }
}
document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;

    // Leave modified clicks and new-tab links to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey ||
        event.altKey || link.target === "_blank") return;

    const url = new URL(link.href);
    if (url.origin !== location.origin) return;

    event.preventDefault();
    history.pushState({}, "", url.pathname);
    render(url.pathname);
});

// Handle browser Back and Forward.
window.addEventListener("popstate", () => {
    render(location.pathname);
});
```

