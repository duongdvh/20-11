<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# NhaGiaoVN · 20/11

Interactive Vietnamese Teachers’ Day greeting card with a 3D gift box.


## Demo

<p align="center"><img src="images/nhagiaoVN.jpg" width="880" alt="NhaGiaoVN · 20/11"></p>

Existing project image.

[Open demo / view releases](https://duongdvh.github.io/NhaGiaoVN/)

## Table of contents

- [Introduction](#introduction)
- [Features](#features)
- [Technology](#technology)
- [System requirements and installation](#system-requirements-and-installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Directory structure](#directory-structure)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [FAQ](#faq)
- [License and contact](#license-and-contact)

## Introduction

A digital card for students and anyone wishing to thank their teachers.

## Features

- 3D gift box and Canvas background.
- Custom greeting and image.
- Optional audio activated by the viewer; keyboard and touch interaction.

## Technology

HTML, CSS, JavaScript, Canvas.

## System requirements and installation

Requires a modern browser; no npm or build. For a local HTTP preview, install Git and Python 3, then run:

```bash
git clone https://github.com/duongdvh/NhaGiaoVN.git
cd NhaGiaoVN
python -m http.server 8080
```

Open http://localhost:8080/. On Windows, use `py -m http.server 8080` if needed.

## Usage

Click the gift box or **Open message**. Use Enter/Space when focused; enable music if desired.

## Configuration

Edit `nameGirl`, `eventName`, `titleCard`, `contentCard`, `giftImage` in `config.js`. The `docs/` copy has its own `docs/config.js`; edit the deployed version. Use authorized images/audio only.

## Directory structure

- `index.html`
- `config.js`
- `present.js`
- `canvas.js`
- `index.css`
- `images/`
- `docs/`

## Testing

Open the UI on desktop and mobile, exercise the primary flow, inspect console and asset paths.

## Roadmap

[CẦN BỔ SUNG] — official roadmap not confirmed.

## Contributing

Dedicated `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Open an issue or PR, keep the scope focused, verify changes and do not commit tokens or private data.

## FAQ

**Are greetings private?** No; static content is public. Audio may require interaction.

## License and contact

See the terms and scope in the [existing LICENSE](LICENSE). This documentation does not modify licensing or asset rights.

Repository owner / contact: [@duongdvh](https://github.com/duongdvh). Report issues via [Issues](https://github.com/duongdvh/NhaGiaoVN/issues).

**Detailed documentation before standardization:** [README.en.md](https://github.com/duongdvh/NhaGiaoVN/blob/c5f3b7786079ddaa4d52ae6af6e3a2106228d838/README.en.md). Retained for advanced instructions and prior conventions; recheck against current source.
