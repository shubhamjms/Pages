---
title: 06 - Register an image
summary: Add a pre-image, post-image, or both, and include only the columns the step reads.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## Why an image exists

An Update request contains the columns the caller sent. It does not contain the previous value of a column that was omitted. A **pre-image** is a snapshot of selected columns as they were before the operation. A **post-image** is a snapshot of selected columns after the operation. The plug-in reads the snapshot by the **entity alias** you register.

Do not retrieve the whole row from `IOrganizationService` merely to recover one previous value. Register the image instead. Do not accept the default of every column. Microsoft warns that all columns hurt performance.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Choose an image type
    accDescr: Use a pre-image when the step needs values from before the operation. Use a post-image when it needs the row after the operation. Use both only when the same step needs both snapshots. Select columns explicitly.
    NEED{"Which snapshot does the code read?"}
    NEED -->|"Values before the change"| PRE["Pre Image"]
    NEED -->|"Values after the change"| POST["Post Image"]
    NEED -->|"Both, in one step"| BOTH["Both"]
    PRE --> ALIAS["Name and entity alias match the code"]
    POST --> ALIAS
    BOTH --> ALIAS
    ALIAS --> COLS["Select only required columns"]
    COLS --> SAVE["Register Image"]
```

## Image fields

| Field | What it means | How to set it |
| --- | --- | --- |
| **Image Type** / **Pre Image** | Snapshot taken before the operation. | Use it for an Update or Delete step that must see the previous row. Create has no previous row, so a pre-image is not the tool for a new record. |
| **Post Image** | Snapshot taken after the operation. | Use it when the step needs columns that were not in the request but exist after the platform operation. |
| **Both** | Registers the before and after snapshots for this step. | Use it only when the same step reads both. The dialog stores the same name and alias for both snapshots. The code looks up that alias in `PreEntityImages` and `PostEntityImages`. |
| **Name** | The image name stored on the step. | Use a stable name such as `Before` or `After`. Changing it later breaks code that looks up that name. |
| **Entity Alias** | The key in `PreEntityImages` or `PostEntityImages`. | Match the alias in the plug-in exactly, including case. `Before` and `before` are not interchangeable if the code looks up one of them. |
| **Parameters** / attribute list | Columns copied into the snapshot. | Clear **All Attributes**. Select only columns the step reads. |
| **All Attributes** | Copies every available column. | Leave it cleared. It is the default behavior Microsoft says not to use. |
| **Register Image** | Saves the image under the selected step. | Confirm the parent step before selecting it. |

## Messages that can have an image

Microsoft documents image support for these messages: `Assign`, `Create`, `Delete`, `DeliverIncoming`, `DeliverPromote`, `Merge`, `Route`, `Send`, `SetState`, and `Update`. Other messages do not gain image support because a dialog still opens. If the message is not in that list, do not plan the plug-in around an image.

| Message | What the image represents |
| --- | --- |
| `Create` | The created row. A post-image is the meaningful snapshot. |
| `Update` | The updated row. Use a pre-image for previous values and a post-image for the resulting row. |
| `Delete` | The row being deleted. Use a pre-image. There is no row to snapshot afterward. |
| `Assign` | The assigned row. |
| `SetState` | The row whose state is being set. |
| `Merge` | The parent target or the subordinate row being merged. |
| `Send` | The fax, email, or template being sent. |
| `Route` | The item being routed. |
| `DeliverIncoming`, `DeliverPromote` | The delivered email. |

## Register it

1. Right-click the step, not the assembly, and select **Register New Image**.
2. Choose **Pre Image**, **Post Image**, or **Both**.
3. Set **Name** and **Entity Alias** to the values the code expects.
4. Select the required columns. Leave the primary name, status, and audit columns unselected unless the code reads them.
5. Select **Register Image** and confirm the image node under that step.

```screenshot-callouts
image: ../images/prt-image-dialog.png
title: Register a selected image
caption: Microsoft Learn image dialog. The example selects one column, name. Do not copy account or the alias a. Select only the columns your step reads.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in#define-entity-images
labelsExpanded: true
callouts:
  - y: 168
    title: Parent step
    detail: The image belongs to this step, not to the assembly.
  - y: 530
    title: Pre Image
    detail: Snapshot before the operation. Post Image is the other box.
  - y: 565
    title: Name
    detail: A label for the image. The alias is the key the code uses.
  - y: 610
    title: Entity Alias
    detail: This exact value is the key in PreEntityImages or PostEntityImages.
  - y: 648
    title: Parameters
    detail: Select only the columns the step reads. Do not select all.
  - y: 694
    title: Register Image
    detail: Save the image under the step you selected.
```

The alias is not a display label. It is the dictionary key the plug-in uses. A readable name with a mismatched alias still fails at runtime.

## Still to capture

The image dialog above is labeled. The attribute picker, with All Attributes cleared, and the image node under the step still need a live capture.

Source: [Define entity images](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in#define-entity-images).
