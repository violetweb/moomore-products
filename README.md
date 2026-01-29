# Moomore Products

WordPress plugin providing custom Gutenberg blocks for product display (Product Blocks).

## Requirements

- WordPress 5.0+
- Node.js and npm (for development/build)

## Installation

1. Upload the plugin folder to `wp-content/plugins/`
2. Activate the plugin in the WordPress admin
3. For development: run `npm install` then `npm run build` (or `npm run start` for watch mode)

## Development

```bash
npm install
npm run build    # One-time build
npm run start    # Watch mode (rebuilds on change)
```

## Setting up GitHub

To put this project on GitHub and push your first commit, run from this directory:

**PowerShell:**
```powershell
.\setup-github.ps1
```

Then follow the on-screen steps to create the repo on github.com and add the remote + push.

**Or manually:**
```bash
git init
git add .
git commit -m "Initial commit: moomore-products WordPress plugin"
# Create repo at https://github.com/new (name: moomore-products, do not add README)
git remote add origin https://github.com/YOUR_USERNAME/moomore-products.git
git branch -M main
git push -u origin main
```

## License

GPL-2.0-or-later
