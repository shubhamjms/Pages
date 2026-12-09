---
title: Columns
summary: "Compare Dataverse column types, formats, min/max limits, and precision beside labeled Power Apps screenshots."
updated: "2026-12-05"
---

## What it is

**A column defines one piece of information on a table.** Priority is a column; High is a value on SR-001; a dropdown is the control the app uses to present it. A control can change how a value is shown without changing its storage type.

Compare the [form fields](#/learn/dynamics-365-crm/application-components/columns#what-users-see) with their [maker properties](#/learn/dynamics-365-crm/application-components/columns#maker-portal-property-panes), or jump straight to the [illustrated column types and formats](#/learn/dynamics-365-crm/application-components/columns#column-types-and-formats). Use **Read the labels** below each screenshot or expand an image to zoom in.

| Need | Choose | Example |
|---|---|---|
| Readable words | **Text** | Request title |
| A count | **Whole Number** | Number of devices affected |
| One option from a list | **Choice** | Priority: Low, Normal or High |
| A reference to a row | **Lookup** | An Account row for the customer |
| A date or appointment time | **Date and Time** | Follow-up date; verify display and time zone behavior |

## What users see

```screenshot-callouts
image: ../../images/part07-learn-command-runtime.png
title: Recognize fields on a form
caption: Microsoft Learn screenshot of a Course record in the Contoso School sample app. The Course fields above the Students subgrid belong to the Course, not to the selected Student.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/the-power-apps-grid-control
callouts:
  - y: 361
    title: Open Course record
    detail: Algebra 1 is the readable name of the row on this form.
  - y: 657
    title: Credits field
    detail: Credits is the field label. 5 is the value shown for this Course.
  - y: 896
    title: Teacher lookup
    detail: The lookup is empty here. It can point to a Teacher record.
  - y: 1140
    title: Student grid columns
    detail: Name and Grade show values from Student rows, not from Algebra 1.
```

A field can be read-only or absent on one form and still exist on the table. A required marker is a cue for the current app, not proof that all integrations enforce the same rule.

## What makers configure

### Maker portal property panes

At [make.powerapps.com](https://make.powerapps.com), open **Solutions → your solution → Tables → your table → Columns**. Select a column name to inspect an existing definition. The **New column** pane shows creation-time options; a saved column may lock settings such as the schema name or data type.

The figures marked **Power Apps training capture** show the actual pane in **P07 Lab Service Request**, an isolated training table. Each shows part of an unsaved draft, sometimes scrolled to **Advanced options**. No columns were created. The values and checkbox states are examples, not recommendations. For individual panes, jump to [text length](#/learn/dynamics-365-crm/application-components/columns#text-formats), [number ranges and precision](#/learn/dynamics-365-crm/application-components/columns#numbers-and-formats), [date settings](#/learn/dynamics-365-crm/application-components/columns#date-and-time), [choice settings](#/learn/dynamics-365-crm/application-components/columns#yesno-and-choices), [lookup targets](#/learn/dynamics-365-crm/application-components/columns#lookups-and-customer), [File and Image storage](#/learn/dynamics-365-crm/application-components/columns#file-and-image), or [Formula](#/learn/dynamics-365-crm/application-components/columns#calculated-and-generated-values).

This Microsoft Learn image gives an overview of the common properties. The newer training panes below use **Enabled for Advanced Find** where the older screenshot says **Searchable**.

```screenshot-callouts
image: ../../images/part06-learn-column-properties.png
title: Read the column definition
caption: Microsoft Learn maker screenshot showing properties for a Text column. Other types can have different settings.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-manage-fields
railSide: right
callouts:
  - y: 207
    title: Display name
    detail: The readable label makers and users can see.
  - y: 407
    title: Technical name
    detail: Includes a publisher prefix. Verify the logical name for API use.
  - y: 589
    title: Data type
    detail: Defines what the column can store. This example uses Text.
  - y: 766
    title: Required
    detail: This example is Optional. Check validation in each entry path.
  - y: 882
    title: Searchable
    detail: Makes the column available when configuring views and Advanced Find.
  - y: 1542
    title: Advanced options
    detail: Look here for details such as Text length, depending on type.
```

- **Name and type:** pick the business meaning first. A number stored as text is not automatically suitable for calculations.
- **Required and default:** a requirement asks for a value in the supported path; a default supplies a starting value. Neither proves product-wide validation.
- **Searchable:** this is not the same as adding the column to a Quick Find view's **Find by** columns. See [Views and grids](#/learn/dynamics-365-crm/application-components/views#system-views-and-their-jobs).
- **Limits and behavior:** inspect length, ranges, choices, lookup target or date behavior only where applicable. Review [Part 06's field-settings gallery](#/learn/dynamics-365-crm/data-components#recognize-column-properties) for the full type-by-type reference.

### Column types and formats

**Type** is what the column stores. **Format** affects how supported apps display or accept it. **Behavior** can change how a value is produced or interpreted, such as a rollup or time-zone conversion. Some designer menus show a format as a named choice under the type.

The tables below distinguish **supported limits**, **settings you can choose**, and **example values**. Choose a tighter range or size when the business needs one. A client, control, or import can impose additional limits. For example, **Decimal places = 2** in the screenshot is a setting, not the Decimal type's maximum of **10**.

| What you need | Compare the illustrated cases |
|---|---|
| Plain, long, linked, or formatted text | [Text formats](#/learn/dynamics-365-crm/application-components/columns#text-formats) |
| A generated reference | [Autonumber](#/learn/dynamics-365-crm/application-components/columns#autonumber) |
| Counts, intervals, measurements, or money | [Numbers and formats](#/learn/dynamics-365-crm/application-components/columns#numbers-and-formats) |
| A calendar date or an appointment time | [Date and time](#/learn/dynamics-365-crm/application-components/columns#date-and-time) |
| A yes/no answer or a list of options | [Yes/No and choices](#/learn/dynamics-365-crm/application-components/columns#yesno-and-choices) |
| A link to another record | [Lookups and Customer](#/learn/dynamics-365-crm/application-components/columns#lookups-and-customer) |
| A document or picture | [File and Image](#/learn/dynamics-365-crm/application-components/columns#file-and-image) |
| A value calculated or generated for you | [Calculated and generated values](#/learn/dynamics-365-crm/application-components/columns#calculated-and-generated-values) |
| Fields supplied by Dataverse or set outside the maker picker | [System columns and API formats](#/learn/dynamics-365-crm/application-components/columns#system-columns-and-api-formats) |

Each illustration pairs a maker setting with a labeled example. The example controls are drawings, not editable fields or screenshots. Actual controls, date displays, and available settings can differ by app, table type, designer, and locale.

#### Text formats

| Column or format | Allowed maximum-length setting | Default or example | What to check |
|---|---|---|---|
| **Single line of text**: Text, Text Area, Email, Phone, URL, Ticker Symbol, or supported Rich Text | **1–4,000 characters** | Plain Text and Text Area default to **100**; the Text draft below shows **100**. | Choose the format and **Maximum character count** separately. Text Area allows line breaks but does not raise the storage ceiling. |
| **Multiline Text**: Text, Text Area, or supported Rich Text | **1–1,048,576 characters** | Documented default: **150**. | Set a practical **Maximum character count**. Rich-text markup also takes space; check the editor and saved value. |

The minimum of **1** is for the *maximum-length setting*, not a rule that an optional field must contain text. See [Dataverse text defaults](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields#text-columns), [single-line length settings](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.metadata.stringattributemetadata), and [multiline length settings](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.metadata.memoattributemetadata).

```column-formats
id: text
title: Text formats
examples:
  - name: Text
    setting: Single line of text / Text
    value: Laptop Wi-Fi issue
    note: A short, plain title.
  - name: Text Area
    setting: Single line of text / Text Area
    value: |-
      Wi-Fi drops after sign-in.
      Happens on two laptops.
    note: Allows line breaks within the shorter text limit.
  - name: Multiline Text
    setting: "Multiline Text; format: Text"
    value: Troubleshooting history and next steps
    note: The longer-storage type for extended notes.
  - name: Multiline Text Area
    setting: "Multiline Text; format: Text Area"
    value: |-
      1. Check the connection.
      2. Record the error details.
    note: Use a multiline editor for longer text.
  - name: Email
    setting: Single line of text / Email
    value: alex@example.com
    note: Opens the mail client where supported.
    kind: link
  - name: Phone
    setting: Single line of text / Phone
    value: +1 (202) 555-0142
    note: A click-to-call control can use this text.
    kind: link
  - name: URL
    setting: Single line of text / URL
    value: https://example.com/help
    note: Displays a link where supported.
    kind: link
  - name: Ticker Symbol
    setting: Single line of text / Ticker Symbol
    value: MSFT
    note: Can link to stock information in supported clients.
    kind: link
  - name: Rich Text
    setting: Text with a supported Rich Text format
    value: "Next step: confirm the error details"
    note: A rich-text editor can display headings, bold and lists.
    kind: rich-text
```

Email, Phone, and URL still store text. Use Rich Text only where the app needs formatting and the chosen control supports it.

```screenshot-callouts
image: ../../images/part07-maker-column-text.png
title: Text column advanced properties
caption: Power Apps training capture. The single-line Text draft is scrolled to Advanced options.
callouts:
  - y: 313
    title: Schema name
    detail: The publisher supplies the prefix. This field is blank in the draft.
  - y: 470
    title: Maximum character count
    detail: The draft shows 100. This is the column limit, not the type maximum.
  - y: 549
    title: IME mode
    detail: Input method setting, not a change to the stored text format.
  - y: 634
    title: Enable column security
    detail: Use supported column security profiles, not form visibility, to control access.
```

```screenshot-callouts
image: ../../images/part07-learn-column-rich-text.png
title: Text type and Rich text format
caption: Microsoft Learn maker screenshot showing the type and format as separate selections.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/rich-text-editor-control
callouts:
  - y: 857
    title: Data type
    detail: The column is based on text.
  - y: 1049
    title: Format
    detail: Rich text supports formatted content in a compatible editor.
  - y: 1244
    title: Behavior
    detail: Simple is selected here. The format does not calculate the value.
```

#### Autonumber

| Maker property | Setting or limit | Example or caveat |
|---|---|---|
| **Autonumber type** | String prefixed number, Date prefixed number, or Custom. | A date prefix uses the row creation time in UTC. |
| **Minimum number of digits** | Sequence padding starts at **1** digit; it is not a maximum. | With three digits, `001` pads the starting value, but `1000` still needs four digits. |
| **Random string length** in a custom pattern | **1–6 characters** per random placeholder. | This is not the length of the entire reference. |
| **Seed value** | Default starting sequence: **1,000**. | Set the seed in each environment as needed. Solution import does not carry it over. |
| **Maximum character count** | The generated value is text. Keep the whole pattern within the configured text limit (**up to 4,000 characters**). | Allow space for the prefix, dates, and a growing sequence. |

See [Autonumber patterns and placeholder lengths](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-auto-number-attributes#autonumberformat-options) and [seed behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/autonumber-fields#seed-values).

```column-formats
id: autonumber
title: Three Autonumber formats
examples:
  - name: String prefixed number
    setting: "Prefix: SR-; minimum digits: 3"
    value: SR-001
    note: A short, readable case or request reference.
    kind: result
  - name: Date prefixed number
    setting: Date format plus sequence
    value: "20261204-1000"
    note: The date prefix uses the creation time in UTC.
    kind: result
  - name: Custom
    setting: Combine text, sequence, date or random text
    value: SR-20261204-1000
    note: Preview the pattern. Include only the parts you need.
    kind: result
```

**Autonumber generates text**, not a number for arithmetic or a Dataverse row ID. Sequences can have gaps, and the seed is set per environment. `SR-001` is an example of a readable format, not a value created by this lesson.

```screenshot-callouts
image: ../../images/part07-learn-column-autonumber.png
title: Configure an Autonumber
caption: Microsoft Learn maker screenshot. The example has a blank prefix and a seed of 1000, so its preview differs from SR-001.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/autonumber-fields#create-an-autonumber-column
railSide: right
callouts:
  - y: 385
    title: Data type
    detail: The maker selects Autonumber under Text.
  - y: 891
    title: Autonumber type
    detail: Choose a string prefix, a date prefix or a custom pattern.
  - y: 1189
    title: Minimum digits
    detail: Sets the minimum length of the sequence portion.
  - y: 1483
    title: Seed value
    detail: Starting sequence in this environment, not part of solution import.
  - y: 1706
    title: Preview
    detail: Check the generated text before using it as a reference.
```

#### Numbers and formats

Set **Minimum value** and **Maximum value** in **Advanced options** where the type supports them. The bounds below are for the Dataverse column type, not a suggested business range. **Decimal places** is the number of digits after the decimal separator.

| Number type | Supported minimum | Supported maximum | Decimal places or precision setting |
|---|---:|---:|---|
| **Whole Number (Normal)** | -2,147,483,648 | 2,147,483,647 | **0**; integer only. |
| **Large integer (BigInt), where supported** | -9,223,372,036,854,775,808 | 9,223,372,036,854,775,807 | **0**; integer only. Check client support before relying on the full range. |
| **Decimal Number** | -100,000,000,000 | 100,000,000,000 | **0–10**. The maker draft below shows **2**; use **3** to keep a value like `12.375`. |
| **Floating Point Number (Float)** | -100,000,000,000 | 100,000,000,000 | **0–5**. The stored value is approximate. |
| **Currency** | -922,337,203,685,477 | 922,337,203,685,477 | **0–4** when set on the column. **Precision source** can instead use organization pricing precision or the row's transaction currency. |

| Whole Number format | What you configure | What the app stores or shows |
|---|---|---|
| **None (Whole Number)** | Choose an integer range. For **Affected devices**, a course example is **0–100**. | Stores a count, such as **5**. |
| **Duration** | Treat any configured bounds as whole minutes. | **1 hour** stores **60** minutes. The suggested durations in the picker are not minimum or maximum values. |
| **Timezone** | Use the supported time-zone list rather than choosing an arbitrary numeric range. | Stores a time-zone code, not a time of day. |
| **Language code** | Choose from the languages enabled in the environment. | Stores a numeric locale identifier (LCID). |

See [Whole Number formats](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal#whole-number), [BigInt bounds](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.metadata.bigintattributemetadata), [Decimal bounds](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.metadata.decimalattributemetadata), [Float bounds](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.metadata.doubleattributemetadata), and [Currency precision](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields#using-currency-columns).

```column-formats
id: numbers
title: Numbers and formats
examples:
  - name: Whole Number
    setting: "Format: None"
    value: "5"
    note: Use for a count, such as devices affected.
  - name: Duration
    setting: Whole Number / Duration
    value: 1 hour
    note: The stored number is 60 minutes.
    kind: picker
  - name: Timezone
    setting: Whole Number / Timezone
    value: Pacific Time
    note: Stores a time-zone code, not a timestamp.
    kind: picker
  - name: Language
    setting: Whole Number / Language code
    value: English (United States)
    note: Stores an LCID. Available choices depend on the environment.
    kind: picker
  - name: Decimal Number
    setting: Set precision and a valid range
    value: "12.375"
    note: Use for a fixed-precision measurement.
  - name: Floating Point Number
    setting: Set precision and a valid range
    value: "0.01372"
    note: An approximate value for suitable measurements.
  - name: Currency
    setting: Currency and precision settings
    value: USD 129.95
    note: A money amount with a transaction currency.
```

Use **Decimal Number** when exact decimal precision matters and **Currency** when money and exchange rates matter. **Floating Point Number** represents approximate values. Phone numbers and identifiers that must preserve leading zeroes are usually text, not numeric quantities.

```screenshot-callouts
image: ../../images/part07-maker-column-whole.png
title: Whole number advanced properties
caption: Power Apps training capture. A Whole number draft with the Normal number size selected. The range shown is not a suggested business range.
callouts:
  - y: 435
    title: Size of number
    detail: Normal is selected for this draft. Check size before setting a range.
  - y: 513
    title: Minimum value
    detail: Lower bound. A device count might instead start at zero.
  - y: 592
    title: Maximum value
    detail: Upper bound. Choose a limit that makes sense for the data.
```

```screenshot-callouts
image: ../../images/part07-maker-column-decimal.png
title: Decimal advanced properties
caption: Power Apps training capture. The Decimal draft shows numeric limits and two decimal places. Float has its own supported range and precision.
callouts:
  - y: 457
    title: Minimum value
    detail: The lowest accepted decimal value for this column.
  - y: 535
    title: Maximum value
    detail: The highest accepted decimal value for this column.
  - y: 613
    title: Decimal places
    detail: Two places are shown here. Use three if you need values like 12.375.
```

```screenshot-callouts
image: ../../images/part07-maker-column-currency.png
title: Currency advanced properties
caption: Power Apps training capture. The Currency draft shows amount bounds and how decimal precision is chosen.
callouts:
  - y: 392
    title: Minimum value
    detail: The lower amount allowed for this money column.
  - y: 470
    title: Maximum value
    detail: The upper amount allowed for this money column.
  - y: 548
    title: Precision source
    detail: This draft uses the precision of the record's transaction currency.
```

```screenshot-callouts
image: ../../images/part07-learn-column-duration.png
title: Duration on a form
caption: Microsoft Learn running-app screenshot of a Whole Number column shown in Duration format.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal#whole-number
railSide: right
callouts:
  - y: 327
    title: Typed duration
    detail: The example enters 1.2 hours, equivalent to 72 minutes.
  - y: 575
    title: Suggested durations
    detail: Pick a suggested interval or enter a supported duration.
```

#### Date and time

| Maker property | Available settings or limit | What to check |
|---|---|---|
| **Date range** | Earliest documented Dataverse value: **1753-01-01 at 00:00**. The maker pane does not expose a configurable minimum or maximum date. | For a business window such as the earliest allowed follow-up, use appropriate validation and test time-zone conversion. |
| **Format** | **Date and time** or **Date only**. | Date only *format* hides the time; it does not by itself remove stored time or stop conversion. |
| **Time zone adjustment** | **User local**, **Time zone independent**, or **Date Only** behavior, where offered. | User local converts for the viewer. Time zone independent keeps the same clock reading. Date Only behavior stores a date without a time. |

See [date behavior and format](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field) and [the documented earliest date](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/behavior-format-date-time-attribute).

```column-formats
id: dates
title: Date display and time-zone behavior
examples:
  - name: Date and Time / User local
    setting: Show the time; convert for each user
    value: Dec 4, 11:00 in Casey's time zone
    note: A colleague can see another time for the same instant.
  - name: Date and Time / Independent
    setting: Time zone independent; show time
    value: Dec 4, 15:00 for every user
    note: Use for a wall-clock time that should not shift.
  - name: Date Only behavior
    setting: Date Only format; no stored time
    value: Dec 4, 2026
    note: Use for a day such as an anniversary.
  - name: Date Only / Independent
    setting: Date Only format; Time zone independent
    value: Dec 4, 2026 for every user
    note: Hides the time. This behavior can still hold a time.
  - name: Date Only / User local
    setting: Date Only format; User local behavior
    value: Dec 4 for one user; Dec 3 for another
    note: Avoid this if the date must stay the same everywhere.
    kind: result
```

**Format controls what you see; behavior controls time-zone handling.** A follow-up at a real instant and a birthday are different requirements. Check date behavior before changing any existing column and test with users in different time zones.

```screenshot-callouts
image: ../../images/part07-maker-column-date.png
title: Date and time with User local
caption: Power Apps training capture. Format and Time zone adjustment are visible together in the Date and time draft.
callouts:
  - y: 122
    title: Format
    detail: Date and time shows both parts of the value on supported screens.
  - y: 201
    title: Behavior
    detail: Simple controls how the value is produced, not its time zone.
  - y: 645
    title: Time zone adjustment
    detail: User local displays the same instant in each user's time zone.
```

```screenshot-callouts
image: ../../images/part07-maker-column-date-only.png
title: Date only display settings
caption: Power Apps training capture. This draft shows Date only format with Time zone independent adjustment, not Date Only behavior.
callouts:
  - y: 122
    title: Date only format
    detail: The app shows only the date. This alone does not remove stored time.
  - y: 407
    title: Advanced options
    detail: Open this section to inspect the separate time zone setting.
  - y: 645
    title: Time zone independent
    detail: The draft shows no conversion. This setting can still store a time.
```

```screenshot-callouts
image: ../../images/part06-settings-datetime.png
title: Date and Time maker pane
caption: Microsoft Learn screenshot of a Review Date column. The Advanced options panel is closed; the time-zone behavior is not visible in this image.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-manage-fields
railSide: right
callouts:
  - y: 604
    title: Date and Time
    detail: The value includes a date and time in this example.
  - y: 1557
    title: Advanced options
    detail: Check the time-zone behavior separately from the format.
```

#### Yes/No and choices

| Column type | Selections per row | Other maker settings and limits |
|---|---|---|
| **Yes/No** | One of **2** Boolean values. | Set the two labels and the **Default choice**. The draft below uses **No** (`0`) and **Yes** (`1`), with **No** as the default. |
| **Choice** | **0 or 1** option if optional; at most **1**. | Use local options or sync with a global choice. Review the labels, numeric values, and default. |
| **Choices (multi-select)** | **0–150 selected options** per column value. | **150** is not a limit on the number of defined options. Dataverse does not support a column default for multi-select Choices. |

See [local and global Choice settings](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/custom-picklists) and [Choices selection and default limits](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/multi-select-picklist).

```column-formats
id: choices
title: Yes/No and choices
examples:
  - name: Yes/No
    setting: Two options; labels and default
    value: Needs follow-up? Yes
    note: A Boolean answer. A toggle is one possible control.
    kind: toggle
  - name: Choice
    setting: One option; local or shared choice list
    value: "Priority: High"
    note: Select one of Low, Normal or High.
    kind: picker
  - name: Choices
    setting: Multi-select; local or shared choice list
    value: Wi-Fi, Warranty
    note: Select several options. The options are not records.
    kind: picker
```

A **local choice** belongs to a column. A **global choice** can reuse the same options across columns. Those are option-source settings, not single-select versus multi-select. When code uses option values, check the actual numeric values; do not guess them from their labels.

```screenshot-callouts
image: ../../images/part07-maker-column-yes-no.png
title: Yes/No labels and default
caption: Power Apps training capture. This Yes/No draft shows both labels and the starting default.
callouts:
  - y: 126
    title: Yes/No data type
    detail: Two possible values, not an open list of choices.
  - y: 491
    title: Labels and values
    detail: No maps to 0 and Yes to 1 here. A label is not the stored value.
  - y: 592
    title: Default choice
    detail: No is the draft's starting value, not a response already saved.
```

```screenshot-callouts
image: ../../images/part07-maker-column-choice.png
title: Choice selection and option source
caption: Power Apps training capture. This unsaved Choice draft shows the selection and sync controls. Some controls are unavailable in the state shown.
callouts:
  - y: 125
    title: Choice data type
    detail: Set up a list of options for this column.
  - y: 405
    title: Allow multiple selections
    detail: This setting controls whether a row can select more than one option.
  - y: 477
    title: Sync with global choice
    detail: Yes reuses a shared list. No keeps the options local to this column.
```

```screenshot-callouts
image: ../../images/part06-settings-choice.png
title: Set up a multi-select Choice
caption: Microsoft Learn maker screenshot of Multi Select Choice with a shared Choice picker. Use the illustration above to compare it with single Choice and Yes/No.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal#choice-column-options
railSide: right
callouts:
  - y: 587
    title: Multi Select Choice
    detail: This type lets the user select more than one option.
  - y: 754
    title: Choice list
    detail: Select the options this column will use.
  - y: 942
    title: Required
    detail: Optional is selected here. It does not change the option list.
```

#### Lookups and Customer

| Column type | How many rows a value can reference | Target or limitation |
|---|---|---|
| **Lookup** | **0 or 1** if optional. | Choose **one target table**. The course's Customer field targets Account. |
| **Customer type** | **0 or 1** if optional. | **Account or Contact**, not one of each. The two target types are fixed. |
| **Owner** | **1** owner on a user- or team-owned row. | System lookup to a user or eligible team. |
| **Regarding** | **0 or 1** row, depending on the activity's requirements. | The target can be drawn from multiple eligible tables. |
| **PartyList** | Multiple participants, where the system field allows it. | Used for fields such as Email **To**. Not a custom multi-select Choice. |
| **Custom multi-table lookup** | One related row per populated value. | The target can come from several configured tables. See the [developer configuration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/multitable-lookup); it is not a multi-select list. |

The count is about links **on one row**, not how many requests can link back to the same Account. See [Dataverse lookup types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields#different-types-of-lookups).

```column-formats
id: lookups
title: Lookups and Customer
examples:
  - name: Lookup
    setting: One row from one target table
    value: "Customer on SR-001: Contoso Ltd"
    note: Our Customer field targets Accounts only.
    kind: picker
  - name: Customer type
    setting: One Account or one Contact
    value: Contoso Ltd OR Alex Taylor
    note: The chosen row comes from one of those two tables.
    kind: picker
  - name: Owner
    setting: System lookup to User or Team
    value: "Owner: Casey"
    note: Ownership is not the same as a contact or participant.
    kind: result
  - name: Regarding
    setting: One row from an eligible table
    value: "Phone Call regarding SR-001"
    note: Identifies what the activity is about.
    kind: picker
  - name: PartyList
    setting: System-managed participant lookup
    value: "Email To: Alex Taylor, Casey"
    note: Can hold several recipients; not a custom Choices column.
    kind: picker
  - name: Custom multi-table lookup
    setting: Developer configuration across target tables
    value: One Book or one Video record
    note: One row per value, with several target tables possible.
    kind: result
```

The field label **Customer** does not tell you what type it is. Inspect the maker definition to see if it is an Account-only **Lookup** or the **Customer** type. See [the labeled relationship pane](#/learn/dynamics-365-crm/application-components/records-and-relationships#what-makers-configure) and [the running lookup picker](#/learn/dynamics-365-crm/application-components/related-records#lookup-and-row-selection).

```screenshot-callouts
image: ../../images/part07-maker-column-lookup.png
title: Lookup column properties
caption: Power Apps training capture. This unsaved Lookup draft has no related table selected. The course example would target Account.
callouts:
  - y: 345
    title: Lookup data type
    detail: A simple Lookup references a row from one target table.
  - y: 422
    title: Required
    detail: Decide whether users must fill this lookup in supported forms.
  - y: 583
    title: Related table
    detail: Select the target table, not a particular row such as Contoso Ltd.
```

```screenshot-callouts
image: ../../images/part07-maker-column-customer.png
title: Customer column properties
caption: Power Apps training capture. Compare this Customer draft with the Lookup draft above.
callouts:
  - y: 345
    title: Customer data type
    detail: The built-in Customer type can reference an Account or a Contact.
  - y: 422
    title: Required
    detail: Optional is selected in this draft; it is not a recommendation.
  - y: 521
    title: No related table picker
    detail: The target types are built in. There is no single table to select here.
```

#### File and Image

| Column or setting | Configurable limit or default | What to check |
|---|---|---|
| **File — Maximum file size** | Default **32,768 KB** (32 MB); maker designer ceiling **131,072 KB**. | Choose the size before creating the column; the maker designer locks it after creation. One file per row per File column. The standard Required setting does not enforce an upload. |
| **File — API and client limits** | API metadata ceiling **10,485,760 KB** (10 GB) with chunked transfer for large files. Power Apps file controls support up to **128 MB**. | The column limit, client limit, and organization restrictions all apply. A larger API limit does not raise the app control limit. |
| **Image — Maximum image size** | **1–30,720 KB**; default **10,240 KB**. | Check the image size and allowed types: JPG/JPEG, GIF, BMP, and PNG. |
| **Image — Can store full images** | On or off. The generated thumbnail is at most **144 × 144 pixels**. | Turn it on when users need the full image as well as a thumbnail. |
| **Primary image** | At most **1** primary image column per table. | Choose it separately from the form's **Show image** setting. |

See [File and Image maker limits](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields#image-columns) and [upload and client limits](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/files-images-overview).

```column-formats
id: media
title: File and Image
examples:
  - name: File
    setting: File column; maximum file size
    value: wifi-check-notes.pdf
    note: Stores one file for that column on a row.
    kind: file
  - name: Image
    setting: Image column; size and full-image options
    value: Device photo thumbnail
    note: A supported control can show the image on the form.
    kind: image
  - name: Primary image
    setting: Point the table to an Image column
    value: Device photo in the form header
    note: A table setting for presentation, not a new column type.
    kind: image
```

A **File** column is not the file attached to a [Timeline note](#/learn/dynamics-365-crm/application-components/timeline#notes-and-attachments). **Full image** storage, the table's **Primary image** selection, and whether a form **shows** that image are separate settings.

```screenshot-callouts
image: ../../images/part07-maker-column-file.png
title: File column advanced properties
caption: Power Apps training capture. The File draft is scrolled to Advanced options. The maker designer locks the maximum file size after creation.
callouts:
  - y: 36
    title: File data type
    detail: Stores one file for this column on each row.
  - y: 481
    title: Maximum file size (KB)
    detail: The draft shows 32768 KB. Set the intended size before creating the column.
  - y: 566
    title: Column security
    detail: Check access separately from the allowed file size.
```

```screenshot-callouts
image: ../../images/part07-maker-column-image.png
title: Image column advanced properties
caption: Power Apps training capture. The Image draft shows the primary-image, size and full-image options together.
callouts:
  - y: 278
    title: Primary image
    detail: Identifies the table image a supported form can show in its header.
  - y: 556
    title: Maximum image size (KB)
    detail: The draft shows 10240 KB. Review the limit for your use case.
  - y: 603
    title: Can store full images
    detail: Retains a full image as well as a thumbnail when enabled.
```

#### Calculated and generated values

| Type or behavior | Setting or limit | What to check |
|---|---|---|
| **Simple** | Range, length, and precision come from the selected type. | Use the corresponding table above for the column's supported settings. |
| **Formula (Power Fx)** | Expression: up to **1,000 characters**. Dependency depth: up to **10**. | No configurable **Minimum value** or **Maximum value**. A decimal result supports **0–10 decimal places**, default **2**. |
| **Calculated** | At most **5 chained calculated columns**. | Inspect the rule and its result type. Do not assume Power Fx Formula limits apply to it. |
| **Rollup** | Default limits: **50 per table**, **200 per environment**. Manual refresh: up to **50,000 related rows** and **10** hierarchy levels. | The manual-refresh limits do not apply to automatic system jobs. A rollup may not reflect a just-saved change. |
| **Prompt** | Up to **5 prompt columns per table**, where available. | Check environment and licensing prerequisites. Review generated content before relying on it. |

See [Formula limits](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/formula-columns#guidelines-and-limitations), [Calculated columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-calculated-fields), [Rollup limits](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-rollup-fields), and [Prompt prerequisites and limits](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/prompt-column).

```column-formats
id: derived
title: How a column gets its value
examples:
  - name: Simple
    setting: A stored value entered or supplied
    value: "Estimated parts: 25.00"
    note: This is a behavior, not a numeric format.
  - name: Formula
    setting: Power Fx formula; compatible result type
    value: "Estimated total: 45.00"
    note: Computes an output from configured inputs.
    kind: result
  - name: Calculated
    setting: Calculated behavior where supported
    value: "Days open: 5"
    note: An existing calculated column can use supported rules.
    kind: result
  - name: Rollup
    setting: Aggregate related rows with a filter
    value: "Open requests on Contoso: 2"
    note: Recalculates separately; it can lag behind row changes.
    kind: result
  - name: Prompt
    setting: AI prompt column, where available
    value: Suggested request summary
    note: Generated output needs review. Verify support and limits.
    kind: result
```

The **Formula result type** is not a display format. For example, a formula returning a number can have different supported settings from one returning a date. **Prompt** availability and behavior vary; it is not a regular free-text box or a substitute for checking the source values.

```screenshot-callouts
image: ../../images/part07-maker-column-formula.png
title: Formula column properties
caption: Power Apps training capture. This Formula draft has no expression and was not saved.
callouts:
  - y: 268
    title: Formula data type
    detail: A Power Fx expression produces the value instead of manual entry.
  - y: 374
    title: Formula editor
    detail: Write and validate the expression here. The draft is empty.
  - y: 509
    title: Format
    detail: Disabled in this draft. The formula result type affects the options.
```

For a worked example, see Part 09's [Calculated estimate for one request](#/learn/dynamics-365-crm/dataverse-data-modeling#calculated-estimated-minutes-on-one-request) and [Rollup count across related requests](#/learn/dynamics-365-crm/dataverse-data-modeling#rollup-count-open-requests-on-an-account).

#### System columns and API formats

| Column or format | Limit or supported setting |
|---|---|
| **Unique Identifier** | One system-generated GUID per row. No numeric min/max or decimal-place setting. |
| **Status / Status Reason** | A typical custom table uses **Active** and **Inactive** as states. Status Reason options must belong to a state; check the table's valid reasons and transitions. |
| **Version Number / Time Stamp** | System-managed, not a date/time or a business sequence. Do not set a range for it in the maker pane. |
| **Locale / JSON / RichText metadata / internal Memo formats** | Not all formats in developer metadata appear in the maker picker. Limits depend on the underlying type, supported storage, and API. Do not apply a generic min/max to these fields. |

```column-formats
id: technical
title: System and developer examples
examples:
  - name: Unique Identifier
    setting: System-managed row identifier (GUID)
    value: "…a12f"
    note: Abbreviated row ID, not the readable request reference.
    kind: result
  - name: Status
    setting: System state column
    value: Active
    note: A broad state on a typical custom table.
    kind: result
  - name: Status Reason
    setting: System options tied to Status
    value: In progress
    note: Could be a configured reason under Active.
    kind: result
  - name: Version Number / Time Stamp
    setting: System-managed row version
    value: "Version: 105240"
    note: Supports change handling. This is not a date/time.
    kind: result
  - name: Locale
    setting: Whole Number / Locale, API only
    value: Locale code in metadata
    note: Not in the normal maker format picker.
    kind: result
  - name: JSON
    setting: Text or Memo on supported non-SQL stores
    value: '{"category":"Wi-Fi"}'
    note: API format; not a general maker column option.
    kind: result
  - name: RichText metadata
    setting: Text or Memo format metadata
    value: "FormatName: RichText"
    note: Developer metadata can differ from older Format labels.
    kind: result
  - name: Internal Memo formats
    setting: Email and InternalExtentData
    value: No maker selection
    note: Listed for internal use, not ordinary column design.
    kind: result
```

See [Owner and activity lookups](#/learn/dynamics-365-crm/application-components/columns#lookups-and-customer) above, and [Commands and record state](#/learn/dynamics-365-crm/application-components/commands#owner-status-and-status-reason) for how Status and Status Reason relate. The [format metadata reference](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/data-type-format-conversions#supported-formats-by-data-type) lists API-only and system formats separately from maker choices.

## Example

### Worked settings example

SR-001 uses a **Text** title, **Choice** priority and an **Account Lookup** for Contoso. High is the request's current priority, not a new Choice option. It is also not the request's Status or Status Reason. If the **Customer** lookup is populated, follow it to a specific Account rather than reading the label as plain text. See [Records and relationships](#/learn/dynamics-365-crm/application-components/records-and-relationships#worked-settings-example).

| Property | Example for Priority |
|---|---|
| **Display name / technical name** | Priority / `learn_Priority` (example schema name). |
| **Type and choices** | Single Choice; Low, Normal, High. Check the actual option values if code needs them. |
| **Default and requirement** | The fictional design might default to Normal on creation. Check what happens when the user or an integration supplies a value instead. |

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Column definition, control and row value
    accDescr: The Priority column defines the allowed choices. A form dropdown presents the choices. High is the value saved on SR-001.
    COLUMN["Column: Priority, single Choice"] --> CONTROL["Form control: dropdown"]
    COLUMN --> VALUE["SR-001 value: High"]
```

## Questions and answers

#### Is a field label its technical name?

No. A label helps people read the screen. Check the table's column definition for the name that code or integration uses.

#### Should the customer name be copied into a text field instead of a lookup?

Not when the requirement is to link and reuse the customer record. Choose a lookup to the intended row.

## References

- [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields)
- [Column settings in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal)
- [Date format and time-zone behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field) · [Autonumber patterns and seeds](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/autonumber-fields)
- [Format and FormatName metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/format-and-formatname-columns) · [Custom multi-table lookups](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/multitable-lookup)
- [Formula columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/formula-columns) · [Prompt columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/prompt-column)
- [File column size settings](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/file-attributes) · [Image column size and full-image storage](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/image-attributes)
- [Part 06 - Field properties, images and limits](#/learn/dynamics-365-crm/data-components#recognize-column-properties)
- [Part 09 - Define and verify request columns](#/learn/dynamics-365-crm/dataverse-data-modeling#step-3-define-and-verify-the-request-columns)
