# Bubblee LinkedIn Post

The problem wasn't that I didn't have notes apps. The problem was that my thoughts kept disappearing before they ever made it there.

I built **Bubblee**, a macOS desktop app designed to solve a problem I personally deal with: forgetting quick thoughts before I can act on them.

Bubblee lets you capture a thought and turn it into a floating, always-on-top bubble on your screen. Instead of burying reminders in another notes app, Bubblee keeps important thoughts visually present until they are handled.

For this project, I built a full desktop app stack using:

- **Tauri** for the native macOS desktop shell
- **Rust** for native window management and backend commands
- **JavaScript** for app logic and state handling
- **HTML** for the app structure
- **CSS** for the interface, dark mode, and floating bubble design
- **Vite** for frontend bundling
- **Node.js** and **npm** for tooling and package management
- **macOS WebView** for rendering the desktop UI
- **localStorage** for persistent local thought storage
- **GitHub Actions** for automated macOS release builds
- **DMG packaging** for macOS distribution
- **Git** and **GitHub** for version control and deployment

A few things I focused on while building it:

- Creating separate floating windows for each thought
- Keeping bubbles always visible above normal windows
- Making the bubbles draggable with a clear grab handle
- Saving and restoring thoughts between app launches
- Building a modern dark-mode control panel
- Packaging a real distributable `.app` and `.dmg`

This was a great way to learn more about desktop app development, native macOS packaging, and how web technologies can be used to build polished local tools.

Excited to keep improving Bubblee with keyboard shortcuts, better customization, launch-at-login, and sync in the future.

#SoftwareEngineering #Tauri #Rust #JavaScript #macOS #DesktopApps #FrontendDevelopment #GitHubActions #BuildInPublic #OpenSource
