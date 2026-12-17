import type { IInputs, IOutputs } from "./generated/ManifestTypes";
import { classifyStage } from "./StageState";
import type { StageState } from "./StageState";

export class RequestStageCard implements ComponentFramework.StandardControl<IInputs, IOutputs> {
  private root?: HTMLDivElement;
  private title?: HTMLParagraphElement;
  private status?: HTMLParagraphElement;
  private help?: HTMLParagraphElement;

  public init(
    context: ComponentFramework.Context<IInputs>,
    _notifyOutputChanged: () => void,
    _state: ComponentFramework.Dictionary,
    container: HTMLDivElement
  ): void {
    if (this.root) throw new Error("RequestStageCard is already initialized.");
    const document = container.ownerDocument;
    this.root = document.createElement("div");
    this.root.className = "learning-stage-card";
    this.root.setAttribute("role", "group");
    this.title = document.createElement("p");
    this.title.className = "learning-stage-card__title";
    this.status = document.createElement("p");
    this.status.className = "learning-stage-card__state";
    this.status.setAttribute("role", "status");
    this.status.setAttribute("aria-live", "polite");
    this.status.setAttribute("aria-atomic", "true");
    this.help = document.createElement("p");
    this.help.className = "learning-stage-card__help";
    this.root.append(this.title, this.status, this.help);
    container.appendChild(this.root);
    this.updateView(context);
  }

  public updateView(context: ComponentFramework.Context<IInputs>): void {
    if (!this.root || !this.title || !this.status || !this.help) {
      throw new Error("Initialize RequestStageCard before updateView.");
    }
    const stage = context.parameters.requestStage;
    const access = stage.security;
    let state: StageState;
    if (stage.error || access?.readable === false ||
        (access?.secured === true && access.readable !== true)) {
      state = "unavailable";
    } else if (context.parameters.openValue.error ||
               context.parameters.inProgressValue.error ||
               context.parameters.resolvedValue.error) {
      state = "setup";
    } else {
      state = classifyStage(stage.raw, {
        open: context.parameters.openValue.raw,
        inProgress: context.parameters.inProgressValue.raw,
        resolved: context.parameters.resolvedValue.raw
      });
    }
    if (this.root.dataset.state !== state) {
      this.root.dataset.state = state;
      this.status.textContent = "";
      this.help.textContent = "";
    }
    const name = this.text(context, "ControlDisplayName");
    const label = this.text(context, "State_" + state);
    const helpKey = state === "open" || state === "inProgress" || state === "resolved"
      ? "ReadOnlyNote" : "Help_" + state;
    const help = this.text(context, helpKey);
    if (this.root.getAttribute("aria-label") !== name) this.root.setAttribute("aria-label", name);
    if (this.title.textContent !== name) this.title.textContent = name;
    if (this.status.textContent !== label) this.status.textContent = label;
    if (this.help.textContent !== help) this.help.textContent = help;
  }

  public getOutputs(): IOutputs {
    return {};
  }

  public destroy(): void {
    this.root?.remove();
    this.root = undefined;
    this.title = undefined;
    this.status = undefined;
    this.help = undefined;
  }

  private text(context: ComponentFramework.Context<IInputs>, key: string): string {
    const value = context.resources.getString(key);
    if (!value || value === key || value.trim() === "") {
      throw new Error("Missing RequestStageCard resource: " + key);
    }
    return value;
  }
}
