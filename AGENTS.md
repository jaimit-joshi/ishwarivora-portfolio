# Frontend layout

- Keep navigation centered above the desktop menu and align sticky category filters below the header so gallery controls remain visible.
- Use the shared Button for collection triggers and object-contain inside stable gallery image areas so keyboard access and complete-image viewing are preserved.
- Load external font stylesheets through a document-head link at startup, not CSS imports, so the CSS compiler does not resolve remote URLs as local files.
