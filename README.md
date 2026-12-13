# CV / Ferilskrá

Simple, fast, and reliable CV hosting using GitHub Pages, Cloudflare, and the browser's built-in PDF viewer.

## 🌐 Live Sites

- **English**: [sveinbjorn.dev](https://sveinbjorn.dev)
- **Íslenska**: [sveinbjörn.is](https://sveinbjörn.is)

## 📁 Repository Structure

```
├── index.html          # Full-screen iframe around the PDF
├── SveinbjornGeirsson.pdf  # CV document
├── CNAME               # Custom domain configuration
├── .well-known/        # webfinger, security.txt, humans.txt, etc.
└── README.md           # This file
```

## 🏗️ Architecture

This setup provides a **zero-cost, highly available** CV hosting solution:

### GitHub Pages
- Hosts static files (HTML + PDF)
- Provides baseline availability and global CDN
- Automatic HTTPS for `*.github.io` domains

### Cloudflare
- **CNAME Flattening**: Enables root domain (`sveinbjorn.dev`) to point to GitHub Pages
- **Global CDN**: Worldwide caching and edge delivery
- **Enhanced HTTPS**: SSL/TLS termination and security features
- **Analytics & Performance**: Real-time insights and optimization

### Browser-native PDF viewer
- Client-side PDF rendering by the browser itself
- No third-party hosts or scripts, no server-side processing required
- Navigation, zoom, and search come from the browser's viewer

## 🔧 Technical Details

The `index.html` file is a minimal wrapper that:
1. Loads `SveinbjornGeirsson.pdf` (relative path) into a full-screen `<iframe>`
2. Shows a loading message until the iframe loads
3. Shows an error message if loading fails

The PDF filename is hard-coded in `index.html`; replace the PDF in place to update the CV.

## 🌍 Benefits

- **Zero hosting costs** (GitHub Pages + Cloudflare free tiers)
- **Maximum uptime** (dependent only on GitHub + Cloudflare)
- **Global performance** (CDN edge caching worldwide)
- **Automatic HTTPS** (SSL/TLS encryption)
- **No maintenance** (static files, no server management)
- **Professional features** (custom domains, analytics)

## 🔄 Deployment

1. Push changes to the `main` branch
2. GitHub Pages automatically deploys updates
3. Cloudflare invalidates cache and serves new content globally
4. Changes are live within minutes

## 🌐 Domain Configuration

The CNAME file in this repo contains `sveinbjorn.dev`, so GitHub Pages serves the English version there.

The Icelandic version (`sveinbjörn.is`) is served from a separate repository.

Cloudflare DNS is configured with CNAME flattening to point the root domains to the respective GitHub Pages URLs.

---

*This architecture demonstrates a modern, cost-effective approach to hosting professional documents with enterprise-grade reliability and performance.*