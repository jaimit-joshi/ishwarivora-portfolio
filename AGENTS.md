# Frontend layout

- Keep navigation centered above the desktop menu and align sticky category filters below the header so gallery controls remain visible.
- Use the shared Button for collection triggers and object-contain inside stable gallery image areas so keyboard access and complete-image viewing are preserved.
- Load external font stylesheets through a document-head link at startup, not CSS imports, so the CSS compiler does not resolve remote URLs as local files.
- Render uploaded project PDFs as ordered CDN page-image collections using the shared lightbox; keep thumbnail navigation horizontally scrollable so long documents remain usable on small screens.
- Keep the homepage composed of the cover section within the shared layout; portfolio collections remain on the Portfolio page to avoid reintroducing removed homepage sections.
- Serve the current resume through a CDN asset pointer in the embedded Resume viewer; this keeps the displayed document aligned with the latest uploaded resume without storing a duplicate binary in source.
- Submit the contact form directly to the owner's chosen FormSubmit service using a native POST; let the service handle validation, spam checks, and delivery feedback instead of simulating success.
