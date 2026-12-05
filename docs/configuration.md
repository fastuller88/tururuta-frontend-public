# Client configuration reference

[README](../README.md)

`src/app.config.js` contains the historical client configuration and explicit `EXAMPLE_*_NOT_VALID` placeholders for provider keys and technical tokens. They do not grant access to a service. The UI, request contracts and business calculations are preserved.

Browser configuration is public to anyone who receives the application bundle. A frontend build-time environment variable is not a place to protect a privileged backend credential. Configure only public, restricted provider keys or isolated demo credentials appropriate for a browser.

The original Webpack configuration does not automatically load an arbitrary `.env` file. Do not assume that adding such a file changes the values used by the application. Local configuration files are excluded from Git; any future configuration-loading mechanism should be documented when introduced.

Prepare an isolated demonstration with sample data and controlled API responses before adding runtime screenshots. No working integration credentials are supplied with this repository.
