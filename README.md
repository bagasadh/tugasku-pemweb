# TugasKu

TugasKu is a minimal browser-based coursework task tracker built with HTML, CSS, JavaScript, and Local Storage.

- Supports full CRUD operations (create, read, update, and delete tasks) with two fields: `Judul Tugas` and `Mata Kuliah`.
- Persists data in browser `localStorage` under the `'tugasku'` key without any backend or database setup.
- Renders user entries with `textContent`, provides keyboard-accessible controls, and adapts cleanly to mobile screens.

## Run

Open directly in a browser:

```bash
xdg-open index.html
```

Or serve locally:

```bash
python3 -m http.server 8000
```
