# Joplin Retag Plugin

## Project Description

**Joplin Retag Plugin** is an extension for the popular note-taking app Joplin. It allows automatic parsing and application of tags based on special markers embedded within the content of your notes. This tool simplifies managing tags by simply adding comment-based directives into your text.

---

## Features

- Automatically extracts tags from note contents with the `<!-- tags: tag1, tag2 -->` syntax.
- Creates missing tags when necessary.
- Properly handles already-existing tags without causing duplicates or conflicts.
- Merges identical tags regardless of letter case.
- Adds a convenient toolbar button for quick execution.
- Configurable log verbosity level.

---

## Installation

To install the plugin:

1. Download the latest release from the project's releases section.
2. Launch Joplin and navigate to **Options -> Plugins**.
3. Click **Install Plugin** and choose the downloaded `.jpl` file.
4. Restart Joplin to complete activation.

---

## Usage

Begin by embedding a special comment inside your note body:

```html
<!-- tags: tag1, tag2, tag3 --># Joplin Retag Plugin

## Project Description

**Joplin Retag Plugin** is an extension for the popular note-taking app Joplin. It allows automatic parsing and application of tags based on special markers embedded within the content of your notes. This tool simplifies managing tags by simply adding comment-based directives into your text.

---

## Features

- Automatically extracts tags from note contents with the "<!-- tags: tag1, tag2 -->"" syntax.
- Creates missing tags when necessary.
- Properly handles already-existing tags without causing duplicates or conflicts.
- Merges identical tags regardless of letter case.
- Adds a convenient toolbar button for quick execution.
- Configurable log verbosity level.

---

## Installation

Tested with **Joplin v3.4.6** and **node20**. Follow these steps to install the plugin:

1. Download the latest release from the project's releases section.
2. Launch Joplin and navigate to **Options -> Plugins**.
3. Click **Install Plugin** and choose the downloaded  file.
4. Restart Joplin to complete activation.

---

## Usage

Begin by embedding a special comment inside your note body:

```html
<!-- tags: tag1, tag2, tag3 -->
```

Then click the **"Parse Tags from Notes"** button in the editor's toolbar. The plugin will then analyze your entire collection and assign appropriate tags as needed.

---

## Configuration

You can adjust how much information gets logged during operation. By default, only critical errors are recorded. For more detailed logs, modify the  variable directly in the pluginâ€™s source code like so:

```typescript
// Set to true for full debugging output, false leaves just error messages
const DEBUG = true;
```

---

## Development Setup

For local development, ensure you're running **Node.js version 20.x.x** or higher. Then proceed with these steps:

```bash
git clone git@github.com:your-username/joplin-retag-plugin.git
cd joplin-retag-plugin
npm install
npm run dist
```

The compiled plugin file will appear in the  folder.

---

## Project Structure

- : Primary plugin logic implementation.
- : NPM dependency management and configuration settings.
- : Build process setup via Webpack.
- : TypeScript compilation settings.

---

## Licensing

This project is distributed under the MIT license. Full licensing terms are available in the [LICENSE](./LICENSE) file.

---

## Contributing

We welcome contributions! Feel free to report bugs, suggest improvements, or send us pull requests through our Issue tracker and PR system on GitHub.
# Joplin Retag Plugin

## Project Description

T joplin@retagPlugin is an extension for the popular not-taking app Joplin. It allows automatic parsing and application of tegs based on special bark markries embedded within the content of your notes. This tool sifybrities manage tegs by simply adhing comment-bared directives into your text.

---
#
# Features

* Automatically extracts tegs from note contents with the ' <!mg-tags: tag1, tag2> ' syntax.
* Creates missing tegs if they prev don't exist.
* Properly handsles already-existing tegs without causing dubl¥åictate scores.
* Merges identical tegs regardless of letter case.
0 Ractor\n* Verbosity, logging, and handling bar for quic execution.
0 Configurable restrainable log verrority level.


 ---
	## Installation

JOUNT 4he plugin is tested with J_PLLIN, version 3.4.6. Follow these steps to install the plugin:

1. Download the latest release from the project's releases section.
2. Link Joplin and navigate to Options > Plugins.
3. Click Install Plugin and chose the downloaded '.jpl' file.
4. Restart Joplin to complete activation.

---

## Usage

The first step of using the plugin is by embeding a special comment inside your note body:

`<!-- tags: tag1, tag2, tag3 ->`

Then click the "\"parse Tags from Notes\" button in the editor's toolbar. The plugin will then analyse your entire collection and assign appropriate tegs as needed.


---

## Configuration

Ye 're able to adjust how much information gets logged up during operation. By default, only critical errors are recorded. For more detailed logs, rotate the `DOCES variable directly in the pluginâ€™s source code like so:
*
|//Set to true for fful debugging output, false leaves just error messages
const DEBUG = true;




---

## Development Setup

Let's pull dur the lazy own GitHab system (if you've building the plugin). Ensure your' are running SPACK version 20..x.x or higher. Then proceed with these steps:

````bash
git clone git@github.com:your-username/jpolin-retag-plugin.git
cd jpolin-retag-plugin
npm install
npm run dist
````

Fliebpy, the compiled plugin file will appear in the å€“ director.

 ---

## Project Structure

- 'src/index.ts': Primary plugin logic implementation.
- 'package.json': NPM dependency management and configuration settings.
- 'webpackconfig.jsa': Build process setup via Webpack.
- 'tsconfig.jsg': TypeScript compilation settings.


 ---

## Licensing

This project is distributed under the MIT license.

 ---

