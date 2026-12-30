<p align="right"><a href="./README.md"><img alt="Tiếng Việt" src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge"></a> <a href="./README.en.md"><img alt="English" src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge"></a></p>

# NhaGiaoVN
<p align="center"><strong>Interactive Teachers' Day card with 3D gift box and personal wishes.</strong></p>
<p align="center">[Open application / release](https://duongdvh.github.io/NhaGiaoVN/) · [GitHub](https://github.com/duongdvh/NhaGiaoVN)</p>
<p align="center"><img src="images/nhagiaoVN.jpg" width="880" alt="NhaGiaoVN"></p>
<p align="center"><sub>Existing project image.</sub></p>

| Highlight | Details |
|---|---|
| 01 | 3D gift box |
| 02 | Editable message in config.js |
| 03 | Optional background music |

---


Interactive Teachers' Day card with 3D gift box and personal wishes.

## Features

- 3D gift box
- Editable message in config.js
- Optional background music

## Getting started

Open [the application or release page](https://duongdvh.github.io/NhaGiaoVN/). Read [the Vietnamese documentation](README.md) for setup, usage and important notes.


---

## Overview

NhaGiaoVN is an interactive greeting card celebrating Vietnamese Teachers' Day (November 20). It combines a tech-inspired night scene, a 3D gift box, a personal message and optional audio. The design is intended for desktop and mobile browsers.

## How to use

Open [the card](https://duongdvh.github.io/NhaGiaoVN/), touch or click the gift box, or choose **Mở lời nhắn** (Open message). Keyboard users can focus the gift box and activate it with Enter or Space. Background music starts only when the viewer enables it.

## Customize the greeting

Edit `config.js`:

| Variable | Purpose |
|---|---|
| `nameGirl` | Recipient name |
| `eventName` | Event text displayed on the gift |
| `titleCard` | Greeting title |
| `contentCard` | Personal message |
| `giftImage` | Path to a displayed image |

Project assets are in `images/`, and the optional music file is `nhacnen.mp3`. Main styles are in `index.css`; gift behavior is in `present.js`, and background effects are in `canvas.js`.

## Technology and deployment

Built with HTML, CSS and JavaScript. The website is published through GitHub Pages; test modifications locally and verify the case-sensitive paths before pushing.

## Privacy and assets

Review your message and recipient name before publishing, because the static website content is visible to anyone who visits it. Only use audio and imagery that you have the right to publish.

