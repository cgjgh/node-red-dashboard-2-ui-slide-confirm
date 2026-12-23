# @cgjgh/node-red-dashboard-2-ui-slide-confirm

[![npm version](https://img.shields.io/npm/v/%40cgjgh%2Fnode-red-dashboard-2-ui-slide-confirm)](https://www.npmjs.com/package/@cgjgh/node-red-dashboard-2-ui-slide-confirm)
[![CI](https://github.com/cgjgh/node-red-dashboard-2-ui-slide-confirm/actions/workflows/ci.yml/badge.svg)](https://github.com/cgjgh/node-red-dashboard-2-ui-slide-confirm/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Dashboard 2.0](https://img.shields.io/badge/FlowFuse-Dashboard%202.0-4F46E5)](https://dashboard.flowfuse.com/)

A slide-to-confirm safety gate widget for **FlowFuse Dashboard 2.0** (`@flowfuse/node-red-dashboard`) that prevents accidental clicks and can lock/unlock sibling widgets in the same group.

![ui-slide-confirm dark theme preview](https://raw.githubusercontent.com/cgjgh/node-red-dashboard-2-ui-slide-confirm/main/assets/preview-dark.png)

## Previews

### Light Theme

![ui-slide-confirm light theme preview](https://raw.githubusercontent.com/cgjgh/node-red-dashboard-2-ui-slide-confirm/main/assets/preview-light.png)

### Node & Flow Overview

![ui-slide-confirm Node-RED flow overview](https://raw.githubusercontent.com/cgjgh/node-red-dashboard-2-ui-slide-confirm/main/assets/node-flow.png)

## Features

- **Slide-to-confirm gesture:** Prevents accidental taps on destructive or critical dashboard actions.
- **Sibling widget locking:** Select other `ui-*` widgets in the same Dashboard 2.0 group to automatically hide/disable on deploy until confirmed.
- **Configurable auto-reset timeout:** Re-locks the slider and controlled widgets after a configurable delay (`0`–`60` seconds).
- **Customizable appearance:** Adjust slider height, text size, idle/success labels, success icon (`mdi-*`), circular handle shape, and animation.
- **Dynamic runtime properties:** Override the widget label with `msg.ui_update.label` and append CSS classes with `msg.class`.
- **Theme-native & offline:** Bundles styles directly into `resources/ui-slide-confirm.umd.js` with zero CDN calls.

## Installation

You can install this node directly from the **Manage Palette** menu in the Node-RED editor.

Or, from your Node-RED user directory (usually `~/.node-red`):

```bash
npm install @cgjgh/node-red-dashboard-2-ui-slide-confirm
```

## Node Configuration

| Property | Default | Description |
| --- | --- | --- |
| **Group** | *(required)* | Dashboard 2.0 `ui-group` that hosts the widget. |
| **Label** | `slide-confirm` | Optional label property (supports dynamic `msg.ui_update.label`). |
| **Text** | `slide to confirm` | Prompt text shown before sliding. |
| **Success Text** | `confirmed` | Text shown after the slider reaches completion. |
| **Success Icon** | `mdi-check` | Material Design icon shown in the confirmed state. |
| **Slider Height** | `50` | Height of the slider track in pixels (`0`–`100`). |
| **Text Size** | `24` | Font size in pixels (`10`–`48`). |
| **Timeout** | `10` | Seconds before auto-resetting back to locked (`0`–`60`). |
| **Circle** | `true` | Render the slider handle as a circle. |
| **Animate** | `true` | Enable slide transition animation. |
| **Topic** | `msg.topic` | Configurable topic (`str`, `msg`, `flow`, or `global`). |
| **Class** | `""` | Optional CSS class name(s) appended to the widget. |
| **Controlled Widgets** | `[]` | Checkboxes for sibling `ui-*` widgets in the same group to lock/unlock. |

## Runtime Behavior & Messages

- **On deploy:** Selected `controlledWidgets` in the same group are immediately set to `visible: false` and `enabled: false` via Dashboard 2.0's state store. Shortly after startup, the node also emits `{ enabled: false, visible: false }`.
- **On slide completion:** Emits the widget action message downstream and unlocks controlled sibling widgets until the configured `timeout` expires.
- **Dynamic label:** Send `msg.ui_update = { label: "Arm Pump #2" }` to update the stored `label` property at runtime.
- **Dynamic CSS classes:** Send `msg.class` to append CSS classes in addition to those configured on the node.

## Development

Uses [`@cgjgh/node-red-dashboard-2-test-kit`](https://github.com/cgjgh/node-red-dashboard-2-test-kit) for unit, server, bundle, Vue component, workbench, and E2E workflows:

```bash
npm install
npm run build         # Builds resources/ui-slide-confirm.umd.js
npm test              # Runs unit + Vitest Vue component tests
npm run workbench     # Opens Vite HMR 5-theme UI sandbox (d2-workbench)
npm run dev:nodered   # Boots isolated local Node-RED (pass -- --docker for Docker backend)
npm run test:e2e      # Runs Playwright E2E tests (requires @playwright/test + node-red)
```

## Remote Access & Auth for Dashboard 2.0

All features in this widget work 100% standalone and offline. If you need secure remote access to your self-hosted Node-RED Editor and Dashboard 2.0 without port forwarding or `settings.js` edits—plus per-page RBAC and `msg._client.user` identity—check out **[NR Connect](https://nr-connect.com/)** (`@nr-connect/node-red`), a zero-config companion plugin I built.

## More Dashboard 2.0 Nodes

- **[ui-time-range](https://github.com/cgjgh/node-red-dashboard-2-ui-time-range)** — Grafana-style time range selector & auto-refresh toolbar
- **[ui-map](https://github.com/cgjgh/node-red-dashboard-2-ui-map)** — Native interactive Leaflet map with tracks, geofences, and heatmaps
- **[ui-media](https://github.com/cgjgh/node-red-dashboard-2-ui-media)** — Image, MJPEG, video, gallery/carousel, and AI/CV overlay viewer
- **[ui-svg](https://github.com/cgjgh/node-red-dashboard-2-ui-svg)** — Two-way interactive SVG & floorplan widget with declarative bindings
- **[ui-scheduler](https://github.com/cgjgh/node-red-dashboard-2-ui-scheduler)** — Multi-language Dashboard 2.0 schedule & solar/cron builder
- **[ui-state-timeline](https://github.com/cgjgh/node-red-dashboard-2-ui-state-timeline)** — State history timeline visualization

## Support

If you find this node useful, supporting my Node-RED Dashboard 2.0 development helps fund new widgets, features, and maintenance:

[![Buy Me A Coffee](https://cdn.buymeacoffee.com/buttons/v2/arial-blue.png)](https://www.buymeacoffee.com/cgjgh)

## License

Apache-2.0
