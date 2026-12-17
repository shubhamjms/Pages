---
title: 10 - Solutions and updates
summary: Add the registration to a solution, update code without losing steps, and use the capture list for the screenshot pass.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## Registration and solution are separate

The tool does not ask for your unmanaged solution when you register an assembly or a step. Each new registration is added to the system Default Solution. That is not the solution you export.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Move a registration into your solution
    accDescr: Register the assembly and steps in the tool. Then, in Power Apps, add the existing plug-in assembly and each step to the unmanaged solution. Export that solution, not the Default Solution.
    PRT["Register in the tool"] --> DEFAULT["Records land in the Default Solution"]
    DEFAULT --> MAKER["Power Apps, your unmanaged solution"]
    MAKER --> ADDASM["Add existing plug-in assembly"]
    MAKER --> ADDSTEP["Add each step separately"]
    ADDASM --> EXPORT["Export your solution"]
    ADDSTEP --> EXPORT
```

In Power Apps, open the unmanaged solution and use **Add existing > More > Developer > Plug-in assembly**. Adding the assembly does not add the steps. Add each step separately. A later step registration is also not added automatically. Repeat the add after every new step.

Secure configuration is not included with an exported step. If a step depends on it, record the deployment step that sets the value in the target environment. Do not assume the managed solution carries that secret.

## Update, disable, or unregister

| Intent | Action | What you keep |
| --- | --- | --- |
| Deploy a new build of the same assembly | **Update** on the assembly or package. | Existing steps and images remain attached to the types that still exist. |
| Stop a step without deleting it | Disable the step. | The registration remains and can be enabled again. |
| Remove one step or image | **Unregister** on that node. | The assembly and its other steps remain. |
| Remove the code and every step under it | **Unregister** on the assembly. | Nothing under that assembly remains. Do this only when the registration should be deleted. |
| Replace an endpoint secret or URL | Open the endpoint registration and update its stored values. | Steps on that endpoint remain. Do not recreate the endpoint unless the contract itself must change. |

Read the organization tab before any of these actions. Update and unregister apply to the connected environment, not to every environment that has imported the solution.

## Check the result

1. In the tool, confirm the node is under the parent you selected.
2. In Power Apps, confirm the assembly and every step are in the unmanaged solution you will export.
3. Perform the message in the same environment. A Create step is tested by creating the target row, not by opening the tool again.
4. For an asynchronous step, endpoint, or webhook, open **Settings > System > System Jobs** and read the job named for that registration.
5. For a synchronous plug-in, a failed save returns the exception to the caller. Fix the code or the step. Do not register a duplicate step to see whether the first one failed.

## Screenshot pass

The diagrams and field tables are the course base. The next pass adds the captured screens and places these labels on them. Crop secrets, keys, and environment URLs before saving an image.

| Screen | Required labels |
| --- | --- |
| Login | Office 365 or Microsoft 365; Show Advanced; Sign-in as current user; Display list of available organizations; Login |
| Organization list | Organization name; URL; second Login |
| Main window | Organization tab; assembly; type; step; image; service endpoint; webhook |
| Register menu | All five register commands |
| Assembly dialog | Path; Load Assembly; type list; Sandbox; Database; Register Selected Plugins |
| Step dialog | Message; Primary Entity; Secondary Entity; Filtering Attributes; Event Handler; Step Name; user context; Execution Order; stage; mode; Server; configuration; async cleanup |
| Image dialog | Pre Image; Post Image; Both; Name; Entity Alias; selected columns; All Attributes cleared |
| Service endpoint | Name; namespace; path; contract; user information; message format; SAS fields |
| Webhook | Name; Endpoint URL; each authentication type; value area with the secret cropped |
| Package import | Command caption and `.nupkg` file |
| Solution add | Add existing plug-in assembly; separate add for the step |

When a captured caption differs from a label in this course, keep the captured caption on the image and update the field table to match. Do not relabel a live control to fit the draft.
