# The guide

One folder per language, the same pages in each: `<page>.md` is what a page
says, `_sidebar.md` its menu, `img/` its pictures. The pages people open are
made of them:

```sh
node guide/build.mjs
```

Run it after an edit and commit what it wrote. What each page may say, and why
it is made this way, stands at the top of `build.mjs`.
