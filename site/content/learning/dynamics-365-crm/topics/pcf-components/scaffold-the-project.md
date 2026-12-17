---
title: Create the PCF project in VS Code
summary: See which PAC and npm commands to use, which files to edit, and what the generated project settings control.
updated: "2026-12-17"
---

## Create an isolated project

`pac` is the command you type to run the **Microsoft Power Platform CLI**. It creates PCF and solution projects and can work with an approved Dataverse environment. **npm** is the JavaScript package manager; it installs dependencies and runs the scripts in `package.json`. You use both, but for different jobs.

Use VS Code, a supported Node.js LTS/npm version, and the Power Platform CLI. Create a new practice folder and open a terminal in it. A local scaffold and build do **not** require a Dataverse sign-in.

```powershell
pac pcf init --namespace Learning --name RequestStageCard --template field --framework none
npm.cmd install
```

| Flag | Why we use it |
|---|---|
| `--namespace Learning` | Groups this teaching component. This is not the solution publisher prefix. |
| `--name RequestStageCard` | Names the class and component folder. Keep the name consistent with the manifest. |
| `--template field` | Starts a component that works with one bound column. Use `dataset` for a collection instead. |
| `--framework none` | Uses the standard control with plain TypeScript and DOM. React isn't needed for three lines of text. |

Use `--framework react` only if you intend to start with the platform React template. That is a separate choice from **field** versus **dataset**, which determines what kind of data the component receives.

```screenshot-callouts
image: ../../images/part22-learn-pcf-vscode.png
title: Find the project files and terminal
caption: Microsoft Learn shows the DataSetGrid sample in VS Code. Your project is RequestStageCard and uses the field template. Versions and output sizes from the screenshot are not lab requirements.
labelsExpanded: true
callouts:
  - y: 211
    title: Project and component folder
    detail: Open the project root. Find your named component folder in Explorer.
  - y: 486
    title: PCF project file
    detail: The .pcfproj identifies the project. It is not a solution ZIP.
  - y: 578
    title: Package manifest
    detail: Run npm from the folder that contains package.json.
  - y: 747
    title: Build output
    detail: Look for manifest validation and a bundle, not just a running terminal.
  - y: 1110
    title: Local test address
    detail: The harness uses a local URL. This is not a deployed app.
```

## Put the lab files in the right folders

Keep the generated `.pcfproj`, `package.json`, lockfile, and build configuration. Use **Save as** if a download opens as text. These files come from the [full technical workshop](#/learn/dynamics-365-crm/pcf-components#full-technical-workshop); there isn't a separate version of the control to maintain.

| Save as | Role in the project |
|---|---|
| [`RequestStageCard\ControlManifest.Input.xml`](./content/labs/request-stage-card/ControlManifest.Input.xml) | Describes the component, its inputs, and which resources are bundled. |
| [`RequestStageCard\index.ts`](./content/labs/request-stage-card/index.ts) | Connects Power Apps to the UI. Keep the exported class name `RequestStageCard` the same as the manifest constructor. This card sends no changed value back to the form. |
| [`RequestStageCard\StageState.ts`](./content/labs/request-stage-card/StageState.ts) | Compares the incoming Choice number with the maker's three settings. Don't hard-code fixture numbers in this file. |
| [`RequestStageCard\css\RequestStageCard.css`](./content/labs/request-stage-card/css/RequestStageCard.css) | Controls the layout and appearance. Keep selectors scoped to `.learning-stage-card` so nearby form controls are unaffected. |
| [`RequestStageCard\strings\RequestStageCard.1033.resx`](./content/labs/request-stage-card/strings/RequestStageCard.1033.resx) | Supplies English (US) labels and help. For example, `State_inProgress` contains `In Progress`. To edit the wording, change the text and keep the key the code looks up. |
| [`tests\stage-state.test.cjs`](./content/labs/request-stage-card/tests/stage-state.test.cjs) | Optional local classifier test. Put `tests` at the project root, not in the component folder. |

**Generated, not hand-edited:** `RequestStageCard\generated\ManifestTypes.d.ts`. The build tooling generates it from the manifest. If TypeScript doesn't recognize a property, fix the manifest and refresh the types rather than changing the generated file.

## Which generated settings matter?

These are examples from the **PAC 1.51 field scaffold**. Your version may generate different defaults. For this lab, edit the component source files above and keep the build configuration unless you have a reason to change it.

| File | Setting or value to recognize | What it controls |
|---|---|---|
| `package.json` | `build` → `pcf-scripts build`; `start` → `pcf-scripts start`; `refreshTypes` → `pcf-scripts refreshTypes` | These are the commands npm runs for the bundle, browser harness, and generated types. `devDependencies` declares tooling such as `pcf-scripts`, `pcf-start`, TypeScript, and PCF types. |
| `package-lock.json` | Resolved dependency versions from npm | Keep it with the project so another developer can install the same package versions. Don't edit it to try to fix a compile error. |
| `pcfconfig.json` | `"outDir": "./out/controls"` | Tells the PCF build scripts where to write generated artifacts. It doesn't select a Dataverse environment. |
| `tsconfig.json` | `extends` points to `./node_modules/pcf-scripts/tsconfig_base.json`; `typeRoots` includes `node_modules/@types` | Uses the PCF compiler defaults and installed type definitions. Keep the generated TypeScript settings for the lab. |
| `.pcfproj` | `OutputPath` points to `out\controls`; the generated `Name` and `ProjectGuid` identify the project | Connects the component to MSBuild and solution packaging. Leave its generated build settings alone. The code running in the browser is still JavaScript, not a C# plug-in. |

`out` contains **build results**, not source. If you see a bundle there, it means the build wrote files locally. It doesn't mean the component is in a solution ZIP or on a form.

## Which command do I run next?

**Stay local while learning:**

| Command | When to run it | Result |
|---|---|---|
| `pac pcf init` | Once, in a new project folder | Creates the starting files. It doesn't import or publish a control. |
| `npm.cmd install` | After scaffolding, or when dependencies change | Installs the packages declared by the project. |
| `npm.cmd run refreshTypes` | After editing manifest properties | Regenerates the types that the TypeScript code sees. |
| `npm.cmd run build -- --buildMode production` | When you want to check a production-mode build | Writes the component bundle locally. |
| `npm.cmd start` | To try the component with mock data | Starts the local browser harness. |

**For packaging or approved development work:**

| Command | What it does |
|---|---|
| `pac solution init` | Creates a **local** solution project (`.cdsproj`). Supply the approved publisher name and prefix with `--publisher-name` and `--publisher-prefix`. |
| `pac solution add-reference --path ..` | From a solution folder directly inside the PCF project, adds a reference to the parent `.pcfproj`. It doesn't build or import the ZIP. |
| `pac pcf version` | Updates the component's patch version according to the selected options. This is separate from the npm project's version and the solution's version. |
| `pac auth create --environment [ApprovedDevEnvironment]` | Signs in and creates a local profile. The bracketed value is a placeholder for the approved target. Use `pac auth list` and `pac org who` to verify your selected profile and environment before a write. |
| `pac pcf push` | **Imports into Dataverse** for development testing. It is not a local test command. After approval, specify the target with `--environment`, the correct `--publisher-prefix`, and the approved `--solution-unique-name`. Without a solution name, PAC can use a temporary solution. |

You don't need authentication or `push` for the local lab. See [Package, bind, and verify on a form](#/learn/dynamics-365-crm/pcf-components/add-to-a-form) for the reviewed solution route rather than using `push` as a release process.

**References:** [Create and build with the CLI](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/create-custom-controls-using-pcf) · [PAC PCF commands](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/pcf) · [PAC solution commands](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/solution) · [PAC authentication](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/auth) · [VS Code watch-mode reference](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/debugging-custom-controls).
