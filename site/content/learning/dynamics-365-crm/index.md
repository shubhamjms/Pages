## Roadmap

Start with how a business uses CRM. Learn to configure a secure application before writing code, then progress to development, integration, architecture review, and verified delivery.

**This first path covers Dynamics 365 CRM/customer-engagement apps, Dataverse, and Power Platform.** Finance, Supply Chain Management, Commerce, Human Resources, and Business Central will need separate paths. Start with this overview, then open a part page for its current lesson content and practice. Reading a lesson is not evidence that an environment lab has been completed.

Short outlines for all 30 core parts stay below the diagram, grouped by stage. Choose a numbered box or lesson link to open that part's separate page. The common **Contents** control beside Home/Back lists stages, parts, sections and subsections; section links travel to the relevant heading within a part.

The nine optional application and AI topics remain click-to-show below the diagram. Select the same optional topic again, use **Close**, or press **Escape** in its details to collapse it.

The main diagram starts with Stage 1 centered. Use **Zoom in** or **Zoom out** to resize it; **Reset view** restores 100% and centers Stage 1 again. Scroll inside the diagram to explore other branches. The controls do not resize the focused diagrams below.

The roadmap keeps the original top-to-bottom diagram style. First understand the platform, then configure and automate, develop and integrate, and finally test and deliver a solution. Build the shared Customer Onboarding and Service-Request App as you learn, and prove each milestone rather than simply finishing the reading.

The optional application and AI groups sit side by side to the right of the main learning path. Cards stay vertical inside each group to keep the diagram compact. Dashed arrows branch from the same configuration foundation; their placement does not make the application tracks prerequisites for AI learning.

```mermaid
---
config:
  flowchart: {nodeSpacing: 20, rankSpacing: 30, curve: stepBefore}
---
flowchart TD
    accTitle: Microsoft Dynamics 365 beginner-to-advanced roadmap
    accDescr: Thirty numbered lessons cover four stages. Stage 1 contains 01 through 07, Stage 2 contains 08 through 15, Stage 3 contains 16 through 23, and Stage 4 contains 24 through 30. Select a numbered box to open its lesson. Six application branches and three AI topics remain optional.

    subgraph CORE_PATH[" "]
        direction TB
        subgraph FOUNDATION["Stage 1 - Understand CRM and the Platform"]
            direction LR
            B01["01 - What is CRM?"]
            B02["02 - Dynamics 365<br/>and Power Platform"]
            BAPP03["03 - Types of apps"]
            B03["04 - Accounts<br/>and environments"]
            B04["05 - What is Dataverse?"]
            B05["06 - Data components"]
            B06["07 - Application components"]
            B01 --> B02 --> BAPP03 --> B03 --> B04 --> B05 --> B06
        end
        subgraph CONFIGURATION["Stage 2 - Configure, Secure and Automate"]
            direction LR
            C["08 - Solutions and<br/>customization foundations"]
            D["09 - Dataverse<br/>data modeling"]
            E["10 - Model-driven<br/>application configuration"]
            F["11 - Security<br/>and administration"]
            G["12 - Business rules<br/>and validation"]
            P["13 - Business<br/>process flows"]
            Q["14 - Power Automate<br/>cloud flows"]
            CW["15 - Classic<br/>Dataverse workflows"]
            C --> D --> E --> F --> G --> P --> Q --> CW
        end
        subgraph DEVELOPMENT["Stage 3 - Develop and Integrate"]
            direction LR
            H["16 - Programming<br/>foundations"]
            I["17 - Client-side<br/>customization"]
            J["18 - Plug-ins and<br/>server-side logic"]
            CWA["19 - Custom workflow<br/>activities"]
            R["20 - Custom APIs and<br/>business operations"]
            K["21 - Dataverse APIs and<br/>external integration"]
            L["22 - PCF<br/>components"]
            S["23 - Canvas apps<br/>and custom pages"]
            H --> I --> J --> CWA --> R --> K --> L --> S
        end
        subgraph DELIVERY["Stage 4 - Test, Deploy and Design Solutions"]
            direction LR
            M["24 - Solution architecture<br/>and design"]
            U["25 - Data migration<br/>and quality"]
            V["26 - Reporting<br/>and analytics"]
            N["27 - Testing<br/>and quality assurance"]
            W["28 - ALM, deployment<br/>and releases"]
            X["29 - Operations<br/>and support"]
            O["30 - Capstone<br/>and handover"]
            M --> U --> V --> N --> W --> X --> O
        end
        FOUNDATION --> CONFIGURATION
        CONFIGURATION --> DEVELOPMENT
        DEVELOPMENT --> DELIVERY
    end
    subgraph OPTIONAL_PATH[" "]
        direction TB
        OPTIONAL_BRANCH(["Optional learning"])
        subgraph SPECIALIZATIONS["Application specializations<br/>- separate branches"]
            direction TB
            SALES["Dynamics 365 Sales"]
            SERVICE["Dynamics 365<br/>Customer Service"]
            FIELD["Dynamics 365<br/>Field Service"]
            INSIGHTS["Dynamics 365<br/>Customer Insights"]
            CONTACT["Dynamics 365<br/>Contact Center"]
            PROJECT["Dynamics 365<br/>Project Operations"]
            %% Layout only: these application tracks are independent.
            SALES ~~~ SERVICE ~~~ FIELD ~~~ INSIGHTS ~~~ CONTACT ~~~ PROJECT
        end
        subgraph AI_LEARNING["Copilot and AI agents<br/>- optional branch"]
            direction TB
            COPILOT["Dynamics 365 Copilot"]
            STUDIO["Copilot Studio"]
            HARNESS["AI agent harness"]
            %% Layout only: the prerequisite notes define the learning dependencies.
            COPILOT ~~~ STUDIO ~~~ HARNESS
        end
        OPTIONAL_BRANCH -. Application track .-> SPECIALIZATIONS
        OPTIONAL_BRANCH -. AI learning .-> AI_LEARNING
    end

    CONFIGURATION OPTIONAL_ROUTE@-.-> OPTIONAL_BRANCH
    OPTIONAL_ROUTE@{ curve: stepAfter }

    classDef foundation fill:#E8F1FF,stroke:#2563EB,color:#172554;
    classDef configuration fill:#E0F2F1,stroke:#0F766E,color:#134E4A;
    classDef development fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95;
    classDef delivery fill:#FEF3C7,stroke:#B45309,color:#78350F;
    classDef optional fill:#F3F4F6,stroke:#64748B,color:#1F2937;
    class B01,B02,BAPP03,B03,B04,B05,B06 foundation;
    class C,D,E,F,G,P,Q,CW configuration;
    class H,I,J,CWA,R,K,L,S development;
    class M,U,V,N,W,X,O delivery;
    class SALES,SERVICE,FIELD,INSIGHTS,CONTACT,PROJECT,COPILOT,STUDIO,HARNESS,OPTIONAL_BRANCH optional;
    style FOUNDATION fill:#F8FAFC,stroke:#94A3B8,color:#0F172A
    style CONFIGURATION fill:#F0FDFA,stroke:#5EEAD4,color:#134E4A
    style DEVELOPMENT fill:#FAF5FF,stroke:#C4B5FD,color:#4C1D95
    style DELIVERY fill:#FFFBEB,stroke:#FCD34D,color:#78350F
    style SPECIALIZATIONS fill:#F8FAFC,stroke:#94A3B8,color:#0F172A
    style AI_LEARNING fill:#F8FAFC,stroke:#94A3B8,color:#0F172A
    %% Transparent containers control placement; they are not extra learning stages.
    style CORE_PATH fill:none,stroke:none
    style OPTIONAL_PATH fill:none,stroke:none
```

Select a numbered box to open its part page, or an optional box to show its overview details here. Use the common Contents menu to navigate lesson sections and subsections. On narrower screens, scroll the diagram sideways. Optional branches are separate from the 30 core parts and are not mandatory gates before development; each topic's prerequisites define the actual dependencies.

## 1 - Understand CRM and the Platform

Understand the customer lifecycle, platform responsibilities, app/site types, and the difference between data and application components. Finish by inspecting an approved sample application and explaining what you observe, without making configuration changes.

### 01 - What is CRM?

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Customer Relationship Management fundamentals
    CRM["CRM"] --> CUSTOMERS["Customer relationships"]
    CUSTOMERS --> SALES["Sales"]
    CUSTOMERS --> SERVICE["Service"]
```

**Prerequisites:** basic computer skills. No Dynamics or programming experience is assumed.

**Planned topics:**

- **Understand the purpose:** CRM connects customer information, conversations, responsibilities and follow-up.
- **Follow one customer story:** Contoso buys ten laptops from Northstar Device Services, receives onboarding help, and later needs support.
- **Learn by doing:** work through small examples, complete a paper worksheet and check your understanding with explained answers.

**Lesson:** [Open Part 01 - What is CRM?](#/learn/dynamics-365-crm/what-is-crm). Sections, examples and exercises are on the lesson page.

### 02 - Dynamics 365 and Power Platform

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Dynamics 365 and its shared platform
    PLATFORM["Power Platform"] --> APPS["Power Apps"]
    PLATFORM --> DATA["Dataverse"]
    PLATFORM --> FLOWS["Power Automate"]
    DATA --> D365["Dynamics 365 CRM apps"]
```

**Prerequisites:** Part 01.

**Planned topics:**

- Dynamics 365 as a family of business applications.
- Sales, Customer Service, and Field Service; CRM versus ERP scope.
- Power Apps, Power Automate, Power BI, and Power Pages.
- How Dynamics 365 CRM apps, Dataverse, and model-driven apps relate.
- Standard functionality versus configuration, customization, and development.
- Identify the app/interface layer; compare model-driven, canvas, and Power Pages experiences in Part 03.
- **Responsibilities example:** Dynamics 365 Sales supplies a sales process; Dataverse stores and secures the business data; a model-driven app presents forms and views; Power Automate can assign work or notify users.
- **What each component is not:** Dataverse is not the form, a view is not a separate database, and Power Automate is not the application's user interface.
- **Understanding check:** match "store a customer", "edit a request", "send an approval", and "analyse service performance" to the appropriate platform component.

**Lesson:** [Open Part 02 - Dynamics 365 and Power Platform](#/learn/dynamics-365-crm/dynamics-365-and-power-platform). Sections, examples and exercises are on the lesson page.

### 03 - Types of Apps

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Power Apps types and Power Pages websites
    PLATFORM["Power Platform"] --> APPS["Power Apps"]
    PLATFORM --> PAGES["Power Pages"]
    APPS --> MODEL["Model-driven"]
    APPS --> CANVAS["Canvas"]
```

**Prerequisites:** Parts 01-02. No app creation, programming, or environment changes are required for this comparison.

**Planned topics:**

- **Model-driven apps:** start with Dataverse data and processes; configure forms, views, navigation, and business behavior. Dynamics 365 CRM apps use this model.
- **Canvas apps:** design screens and controls for a task, use Power Fx, and connect to Dataverse or other supported data sources. A canvas app does not have to use Dataverse.
- **Power Pages:** build business websites for browser-based audiences, including external users, with Dataverse integration and separate site authentication/authorization.
- **Correct terminology:** Power Apps has two app types, model-driven and canvas. Power Pages is a separate Power Platform website product, not a third Power Apps app type.
- **Business examples:** a service agent manages requests in a model-driven app; a technician uses a focused canvas screen; a customer uses an approved Power Pages website to submit or view a request.
- **Choosing an experience:** compare audience, task, data, layout, access, and licensing. Several experiences can use related business data without sharing identical permissions.
- **Security awareness:** app sharing, Dataverse roles, connection identity, and Power Pages web roles/table permissions are different controls. Hiding a field or page does not grant or deny underlying data access.

**Lesson:** [Open Part 03 - Types of Apps](#/learn/dynamics-365-crm/types-of-apps). Sections, examples and exercises are on the lesson page.

### 04 - Accounts and environments

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Organization accounts and isolated environments
    ACCOUNT["Work or school account"] --> TENANT["Tenant"]
    TENANT --> DEV["Learning environment"]
    TENANT --> TEST["Test environment"]
    TENANT --> PROD["Production"]
```

**Prerequisites:** Parts 01-02 and an approved access arrangement.

**Planned topics:**

- Work/school accounts, tenants, environments, and applications.
- Learning, development, test, and production purposes.
- Environment selection and checking where changes will happen.
- Licensing versus permissions; installed application availability.
- Maker, customizer, administrator, and ordinary user responsibilities.
- Maker/admin portals and access troubleshooting.
- **Access checklist:**
  - Confirm the work/school account and correct tenant.
  - Record the learning environment's name and purpose; check that it is not production.
  - Confirm Dataverse and the required application are available.
  - Check both licensing and permissions; neither automatically supplies the other.
  - Identify which actions are allowed and which require administrator assistance.
  - Stop and request help for missing access instead of granting blanket administrator rights.
- **Example:** a user may be able to sign in and open an app but still lack permission to create a table or read another owner's records.

**Lesson:** [Open Part 04 - Accounts and environments](#/learn/dynamics-365-crm/accounts-and-environments). Sections, examples and exercises are on the lesson page.

### 05 - What is Dataverse?

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Dataverse data and platform services
    DATA["Dataverse"] --> RECORDS["Business data"]
    DATA --> MODEL["Metadata"]
    DATA --> SECURITY["Security"]
    DATA --> LOGIC["Business logic"]
```

**Prerequisites:** Parts 01-04.

**Planned topics:**

- Dataverse as a managed platform for business data, metadata, relationships, security, and logic.
- Business data versus metadata.
- How applications and automation use shared data.
- Dataverse versus an app, spreadsheet, or solution.
- Standard/custom tables, ownership, auditing, and APIs at an introductory level.
- Older terminology: entity/table and attribute/column.
- **Data example:** a service-request record contains a customer reference, a title, and a current priority such as High.
- **Metadata example:** the Service Request table definition, its column types, the allowed Priority choices, and its relationship to a customer describe the structure rather than one customer's values.
- **Component comparison:** forms display records, apps organize the working experience, and solutions primarily package configuration. A solution is not a general backup of customer records.
- **Understanding check:** classify a request's current priority as data, and the permitted priority choices as metadata.

**Lesson:** [Open Part 05 - What is Dataverse?](#/learn/dynamics-365-crm/what-is-dataverse). Sections, examples and exercises are on the lesson page.

### 06 - Data components

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Tables, columns, records, and relationships
    TABLE["Table"] --> COLUMNS["Columns"]
    TABLE --> RECORDS["Records"]
    TABLE --> RELATIONSHIPS["Relationships"]
```

**Prerequisites:** Part 05.

**Planned topics:**

- **Tables:** structured kinds of information; standard versus custom tables.
- **Columns:** attributes, data types, required values, defaults, choices, and lookups.
- **Records:** individual rows and values; identifiers, ownership, and status.
- **Relationships:** one-to-many, many-to-one, many-to-many, and related-record references.
- Display names versus schema/logical names.
- Introductory keys, duplicate prevention, date/time behavior, and data quality.
- **Table / column / record:** Contact is a table, Email is a column, and one particular person's contact entry is a record.
- **Choice / lookup:** High is a Priority choice; the Customer lookup references an existing customer record.
- **Display / technical names:** users see a friendly label; developers use stable schema/logical identifiers. These names have different purposes.
- **Primary name / record identifier:** a readable name helps users recognize a record and is not necessarily unique; the record identifier distinguishes that individual entry.
- **Relationship example:** one customer can have many service requests, so each request references its customer instead of copying the entire customer profile.

**Lesson:** [Open Part 06 - Data components](#/learn/dynamics-365-crm/data-components). Sections, examples and exercises are on the lesson page.

### 07 - Application components

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Data records and application components
    TABLE["Table"] --> COLUMNS["Columns"]
    TABLE --> RECORDS["Records"]
    RECORDS --> FORMS["Forms"]
    RECORDS --> VIEWS["Views"]
```

**Prerequisites:** Parts 01-06. The screenshots are enough to study the lesson; live inspection requires approved app and environment access.

**What you'll cover:**

- **Start with data:** table types and properties, columns, records, keys and relationships.
- **Follow the same request through the app:** navigation, views and grids, forms, related records, activities and timeline, commands and record state, charts and dashboards.
- **Recognize connections:** connectors, authenticated connections, connection references and execution identity.
- **Recognize what comes later:** solutions, security, rules, processes, workflows, plug-ins, custom operations and other developer extensions. The build exercises stay in Parts 08-23.

**Lesson:** [Open Part 07 - Application components](#/learn/dynamics-365-crm/application-components). Twelve linked lessons start with Tables; the overview shows the coverage, the SR-001 example and the read-only observation log.

## Stage 1 beginner glossary

- **CRM:** Customer Relationship Management, a business approach supported by software.
- **Account:** usually a business organization in CRM; not the same as a Microsoft sign-in account.
- **Contact:** an individual person associated with customer information.
- **Tenant:** the organization's Microsoft identity/service boundary.
- **Environment:** a workspace that can contain applications, configuration, and Dataverse data.
- **Dataverse:** the managed business-data platform and its associated metadata, security, relationships, and logic.
- **Application:** the interface and navigation through which users perform work.
- **Model-driven app:** a Power Apps experience driven by Dataverse data, forms, views, and processes.
- **Canvas app:** a Power Apps experience designed through screens, controls, and Power Fx.
- **Power Pages:** a separate Power Platform product for business websites, not a third Power Apps app type.
- **Solution:** a package primarily containing configuration and customization components.
- **Table / entity:** a structured kind of information.
- **Column / attribute:** an attribute stored for that kind of information.
- **Record / row:** an individual entry with its own values and identifier.
- **Choice:** a defined set of selectable values.
- **Lookup:** a column referencing another record.
- **Relationship:** the defined connection between tables.
- **Form:** an interface for an individual record.
- **View:** a definition of a record list, its columns, and its filters.
- **Grid / subgrid:** a record-list display, either in a main list or within another record's form.
- **Primary name / record identifier:** a readable label versus the identifier of an individual record.
- **Security role:** a set of privileges and access levels, not merely a job title.

## Stage 1 completion exercise

Use an approved sample application and synthetic data. This exercise is an inspection task: do not create custom tables, change security, automate processes, or work in production.

1. Confirm and record the correct account, tenant, and learning environment.
2. Find an existing sample customer/contact and an associated service request.
3. Identify the table, three columns, the individual record, and one lookup or relationship.
4. Inspect the same record on a form and in a view; explain why they are not separate copies.
5. Identify a subgrid, timeline, navigation area, or command available in the sample app.
6. Classify one stored value as data and one structural definition as metadata.
7. Explain where the data lives, which interface displays it, and why another user may have different access.
8. Describe the enquiry-to-sale-to-support business story and match its needs to Dynamics 365, Dataverse, Power Apps, and Power Automate.
9. Match an agent workspace, a focused technician screen, and an external customer website to model-driven, canvas, and Power Pages experiences; explain their access differences.

**Completion evidence:** a short observation log listing each concept, the sample observation, and any unresolved access issue. Explain the observations in your own words before proceeding to Stage 2 configuration.

## 2 - Configure, Secure and Automate

Build the solution-contained service-request application, model its data, configure its interface, and prove agent/manager access. Learn which business rules, guided processes, and cloud flows fit each need, with explicit success and failure checks.

### 08 - Solutions and customization foundations

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Solution publisher and components
    PUBLISHER["Publisher"] --> SOLUTION["Solution"]
    SOLUTION --> TABLES["Tables"]
    SOLUTION --> APPS["Apps"]
    SOLUTION --> LOGIC["Automation"]
```

**Prerequisites:** Stage 1 (Parts 01-07) and appropriate customization permissions.

**Planned topics:**

- Publishers, prefixes, naming conventions, and component descriptions.
- Create a named unmanaged solution before substantial customization.
- Create and add components inside the intended solution.
- Dependencies, saving, and publishing.
- Managed versus unmanaged solutions, versioning, and solution layers.

**Lesson:** [Open Part 08 - Solutions and customization foundations](#/learn/dynamics-365-crm/solutions-and-customization-foundations). Sections, examples and exercises are on the lesson page.

### 09 - Dataverse data modeling

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Dataverse data components
    DATA["Dataverse"] --> TABLES["Tables"]
    DATA --> COLUMNS["Columns"]
    DATA --> RECORDS["Records"]
    DATA --> LINKS["Relationships"]
```

**Prerequisites:** Part 08 and the project's business scenario.

**Planned topics:**

- **Tables**
  - Standard/custom tables, ownership, primary columns, and identifiers.
  - Alternate keys, display/schema names, and duplicate prevention.
- **Columns**
  - Text, numbers, currency, yes/no, date/time, files, and images.
  - Required values, defaults, choices, and lookup columns.
  - Formula, calculated, and rollup columns, including their limitations.
  - Date/time behavior and time zones.
- **Records**
  - Rows, values, ownership, and status.
  - Map sample-data imports, resolve lookup references, and reconcile accepted/rejected records.
  - Correct invalid values and inspect duplicates without introducing advanced migration tooling.
- **Relationships**
  - One-to-many, many-to-one, and many-to-many.
  - Lookup references, related records, and cascading behavior.

**Lesson:** [Open Part 09 - Dataverse data modeling](#/learn/dynamics-365-crm/dataverse-data-modeling). Sections, examples and exercises are on the lesson page.

### 10 - Model-driven application configuration

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Model-driven application components
    APP["Application"] --> NAV["Navigation"]
    APP --> FORMS["Forms"]
    APP --> VIEWS["Views"]
    FORMS --> RELATED["Related records"]
    VIEWS --> CHARTS["Charts"]
    CHARTS --> DASH["Dashboards"]
```

**Prerequisites:** Part 09 and the project solution.

**Planned topics:**

- **Application:** app designer, navigation, and selecting relevant components.
- **Forms:** main, quick-create, and quick-view forms; tabs, sections, and controls.
- **Related records:** subgrids, timelines, and related-record experiences.
- **Views and grids:** public/personal views, filters, and displayed columns.
- **Visualization:** charts and dashboards.
- **Commands and publishing:** supported commands, saving, publishing, and checking the application as a user. Business-rule logic is covered separately in Part 12.
- **Usability:** accessibility and mobile behavior.

**Lesson:** [Open Part 10 - Model-driven application configuration](#/learn/dynamics-365-crm/model-driven-application-configuration). Sections, examples and exercises are on the lesson page.

### 11 - Security and administration

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Dataverse access and security
    USER["Users"] --> ROLE["Security role"]
    TEAM["Teams"] --> ROLE
    ROLE --> PRIVILEGES["Privileges"]
    PRIVILEGES --> RECORDS["Records"]
    USER --> PROFILE["Column security profile"]
    TEAM --> PROFILE
    PROFILE --> COLUMNS["Secured columns"]
```

**Prerequisites:** Parts 09-10 and approved test personas with the necessary entitlements.

**Lesson:** [Open Part 11 - Security and administration](#/learn/dynamics-365-crm/security-and-administration). Start with **what a role allows** and **which rows it reaches**, then test the result.

**Walkthroughs:** [Security layers](#/learn/dynamics-365-crm/security-and-administration/security-layers) · [Role types and assignments](#/learn/dynamics-365-crm/security-and-administration/role-types) · [Table privileges](#/learn/dynamics-365-crm/security-and-administration/table-privileges) · [Access levels](#/learn/dynamics-365-crm/security-and-administration/access-levels) · [Teams and sharing](#/learn/dynamics-365-crm/security-and-administration/teams-and-sharing) · [Column security profiles](#/learn/dynamics-365-crm/security-and-administration/column-security-profiles) · [Scenarios and answers](#/learn/dynamics-365-crm/security-and-administration/scenarios).

### 12 - Business rules and validation

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Business rule conditions and supported actions
    RULE["Business rule"] --> CONDITION["Condition"]
    CONDITION -- Yes --> ACTION["Supported action"]
    CONDITION -- No --> ELSE["Else behavior"]
    ACTION --> RESULT["Values or validation"]
    ELSE --> RESULT
```

**Prerequisites:** Parts 09-11 and the project solution from Part 08.

**Planned topics:**

- **Mechanism choice:** business rules apply supported conditions and validation; Part 13 guides users through process stages; Part 14 automates background operations. Reserve code for requirements these mechanisms cannot satisfy.
- **Conditions and actions:** comparisons, multiple conditions, set/clear values, defaults, and validation messages.
- **Form behavior:** supported requirement-level changes, show/hide, enable/disable, and recommendations.
- **Scope and limitations:** table, all-form, and specific-form scope; client/server behavior, supported column types, and grid/control limitations. Do not assume every action runs through every entry point.
- **Lifecycle:** create inside the solution, validate, activate/deactivate, and test both condition branches.
- **Safety and troubleshooting:** hiding a column is not security; inspect missing form columns, inactive rules, scope mismatches, and conflicting logic.

**Lesson:** [Open Part 12 - Business rules and validation](#/learn/dynamics-365-crm/business-rules-and-validation). See the action types and when rules run, then follow labeled Power Apps screenshots to build and test a form rule and a table rule.

**Practice:** [Illustrated action gallery](#/learn/dynamics-365-crm/business-rules-and-validation/action-gallery) · [When a business rule fits and when it doesn't](#/learn/dynamics-365-crm/business-rules-and-validation/scenarios).

### 13 - Business process flows

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Guided service-request stages
    accDescr: Every request starts at Intake and Assessment. Standard requests go directly to Work. Specialist requests go through Specialist Review first. Both lead to Resolution.
    INTAKE["Intake"] --> ASSESS["Assessment"]
    ASSESS --> ROUTE{"Specialist route?"}
    ROUTE -->|No: Standard| WORK["Work"]
    ROUTE -->|Yes: Specialist| REVIEW["Specialist Review"] --> WORK
    WORK --> RESOLVE["Resolution"]
```

**Prerequisites:** Parts 08-11, agreed process requirements, and appropriate process-design permissions.

**Planned topics:**

- **Purpose:** guide users through a consistent process; distinguish a process instance and active stage from the request's status.
- **Design:** stages, categories, steps, required information, supported tables, and branching conditions.
- **Application experience:** add the process to the app, validate/activate it, and inspect it on a request.
- **Access:** process availability, security-role access, process-table privileges, and underlying record permissions.
- **User actions:** move forward/backward, complete required steps, follow branches, and resume a saved process.
- **Boundaries:** a required process step controls stage progression, not universal data validation. A process diagram does not by itself perform every approval or background action; use Part 14 for cloud-flow automation.

**Lesson:** [Open Part 13 - Business process flows](#/learn/dynamics-365-crm/business-process-flows).

**Visual example:** [See all five stages on one Northstar request](#/learn/dynamics-365-crm/business-process-flows#worked-example-follow-one-service-request).

**Walkthroughs:** [Add a BPF](#/learn/dynamics-365-crm/business-process-flows/add-a-business-process-flow) · [Designer actions](#/learn/dynamics-365-crm/business-process-flows/designer-actions) · [Process bar buttons](#/learn/dynamics-365-crm/business-process-flows/process-bar-commands) · [Replace or switch a BPF](#/learn/dynamics-365-crm/business-process-flows/replace-a-business-process-flow) · [Register JavaScript events](#/learn/dynamics-365-crm/business-process-flows/javascript-events).

### 14 - Power Automate cloud flows

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Cloud flow success and failure paths
    TRIGGER["Dataverse trigger"] --> CONDITION["Filter and condition"]
    CONDITION --> ACTION["Action or approval"]
    ACTION --> SUCCESS["Success"]
    ACTION --> FAILURE["Failure handling"]
```

**Prerequisites:** Parts 08-11, agreed automation requirements, approved connections, and appropriate Power Automate access. Part 13 is needed only when the flow depends on process-stage data.

**Planned topics:**

- **Flow foundations:** automated, instant, and scheduled cloud flows; choose an appropriate trigger for the business event.
- **Dataverse automation:** row-change triggers, filtering columns/rows, conditions, expressions, and related-record actions.
- **Business actions:** request assignment, notifications, approvals, and explicit approval/rejection paths.
- **Connections and identity:** connections, connection references, ownership, execution permissions, least privilege, and solution-aware flows.
- **Reliable execution:** loop prevention, duplicate processing, repeated updates, concurrency considerations, retries, and timeouts.
- **Failure handling:** scopes, run-after behavior, meaningful failure notifications, run history, monitoring, and safe recovery.

**Lesson:** [Open Part 14 - Power Automate cloud flows](#/learn/dynamics-365-crm/power-automate-cloud-flows).

**Walkthroughs:** [Flow basics](#/learn/dynamics-365-crm/power-automate-cloud-flows/cloud-flow-basics) · [Triggers and scope](#/learn/dynamics-365-crm/power-automate-cloud-flows/trigger-settings-and-scope) · [Controls](#/learn/dynamics-365-crm/power-automate-cloud-flows/flow-controls) · [Data and expressions](#/learn/dynamics-365-crm/power-automate-cloud-flows/data-actions-and-expressions) · [Connectors and connections](#/learn/dynamics-365-crm/power-automate-cloud-flows/connectors-and-connections) · [Best practices](#/learn/dynamics-365-crm/power-automate-cloud-flows/reliability-and-best-practices) · [Configuration playbook](#/learn/dynamics-365-crm/power-automate-cloud-flows/flow-configuration-playbook).

### 15 - Classic Dataverse workflows

```mermaid
flowchart LR
    accTitle: How a classic Dataverse workflow runs
    accDescr: A configured row event or an on-demand command starts the workflow. The process evaluates a condition and runs its configured steps when the condition matches.
    START["Row event or<br/>on-demand command"] --> CHECK{"Workflow condition"}
    CHECK -->|Matches| STEP["Run the configured steps"]
    CHECK -->|Does not match| SKIP["Leave the row unchanged"]
```

**Prerequisites:** Parts 08, 11, and 14.

- Read a classic workflow's mode, table, scope, trigger, conditions, and steps.
- Compare background and real-time workflows. Prefer Power Automate for new background automation when it fits; don't replace synchronous behavior without checking the requirement.
- Trace an on-demand Service Request example and safely assess an existing process before replacing it.

**Lesson:** [Open Part 15 - Classic Dataverse workflows](#/learn/dynamics-365-crm/classic-workflows).

**Visual guides:** [Types and triggers](#/learn/dynamics-365-crm/classic-workflows/workflow-types) · [Designer settings](#/learn/dynamics-365-crm/classic-workflows/designer-settings) · [Steps and actions](#/learn/dynamics-365-crm/classic-workflows/workflow-steps) · [Background lab](#/learn/dynamics-365-crm/classic-workflows/background-workflow) · [Real-time lab](#/learn/dynamics-365-crm/classic-workflows/real-time-workflow) · [Troubleshooting and migration](#/learn/dynamics-365-crm/classic-workflows/troubleshooting-and-migration).

## Stage 2 completion exercise

Use the approved learning environment, synthetic data, and agent/manager personas. Keep changes in the project solution; do not make production changes or broaden privileges merely to make a test pass.

1. Identify the publisher, prefix, solution, and included components.
2. Verify the data model and reconcile a small sample-data import.
3. Create and find a request through the configured forms and views.
4. Record allowed/denied actions for both personas, including protected columns.
5. Demonstrate a business rule's two condition branches and explain its scope.
6. Follow the business process flow, including incomplete steps and a category branch.
7. Run the assignment/approval flow and demonstrate approval, rejection, a failed action, and a repeated update.
8. Inspect or diagram a classic workflow: identify what starts it, its execution mode, and whether a cloud-flow replacement would preserve its behavior. Activating a classic workflow is not required for this exercise.

**Completion evidence:** a working solution-contained application, a component inventory, and expected/actual test results. Explain why each rule, process, and automation mechanism was chosen before moving to Stage 3 coding.

## 3 - Develop and Integrate

Choose the language and tools needed for your selected extensions, then build and test justified client/server logic and integrations. Compare PCF, Canvas/custom pages, and standard configuration rather than treating every technology as a compulsory build.

### 16 - Programming foundations

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart LR
    accTitle: Language and developer foundation paths
    FOUNDATION["Foundations"] --> JS["JavaScript / TypeScript"]
    FOUNDATION --> CS["C# / .NET"]
    FOUNDATION --> WEB["HTTP, Git and tools"]
```

**Prerequisites:** shared platform foundations; no prior programming is assumed.

**Planned topics:**

- **Choose your path:** JavaScript/TypeScript for client/PCF work, C#/.NET for plug-ins/custom APIs, and HTTP/JSON for the selected client.
- **Core concepts:** values, functions, models/collections, events, type contracts, asynchronous work, and explicit errors.
- **Local workflow:** approved tools/versions, debugging, tests, Git, and safe configuration/credentials before later Dynamics operations. Full explanations follow below.

**Lesson:** [Open Part 16 - Programming foundations](#/learn/dynamics-365-crm/programming-foundations). Sections, examples and exercises are on the lesson page.

### 17 - Client-side customization

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Supported client-side customization
    EVENT["Form event"] --> SCRIPT["JavaScript"]
    SCRIPT --> API["Client API"]
    API --> FORM["Form behavior"]
    API --> DATA["Dataverse data"]
```

**Prerequisites:** JavaScript foundations, app configuration, and security concepts.

**Topics:**

1. **Client-side concepts:** Learn when JavaScript fits, how contexts and events work, and how form edits differ from Dataverse writes.
2. **[Web-resource types and uploads](#/learn/dynamics-365-crm/client-side-customization/web-resources):** Choose a file type, upload it in a solution, and connect it to the app.
3. **JavaScript reference:** Learn [libraries and namespace patterns](#/learn/dynamics-365-crm/client-side-customization/javascript-web-resources), then [form events, registration, and context](#/learn/dynamics-365-crm/client-side-customization/form-events).
4. **JavaScript labs:** Start with [OnLoad and OnChange](#/learn/dynamics-365-crm/client-side-customization/javascript-form), [read form values and saved rows](#/learn/dynamics-365-crm/client-side-customization/javascript-read), and [practice draft edits, create, and update](#/learn/dynamics-365-crm/client-side-customization/javascript-write). Finish with [BPF stage movement](#/learn/dynamics-365-crm/client-side-customization/javascript-bpf) and [calling the Resolve Request action](#/learn/dynamics-365-crm/client-side-customization/javascript-custom-action).

**Lesson:** [Start Part 17 - Client-side customization](#/learn/dynamics-365-crm/client-side-customization#start-here).

### 18 - Plug-ins and server-side logic

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Plug-in event processing and validation
    OPERATION["Record operation"] --> PIPELINE["Event pipeline"]
    PIPELINE --> PLUGIN["Plug-in logic"]
    PLUGIN --> RESULT["Validated result"]
```

**Prerequisites:** C# foundations, Dataverse modeling, security, and solutions. JavaScript completion is not required.

**Topics:**

1. **Server foundations:** trace the pipeline and transaction boundary, then compare [Pre Images and Post Images by event](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/entity-images).
2. **Project and C#:** [set up the project](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-project-setup), [write a first plug-in](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/write-your-first-plugin), then examine [Target](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/target-entity), [services](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-services), [constructors](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-constructors), and [early-bound and late-bound](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/early-bound-and-late-bound) code.
3. **Registration and practice:** load the assembly and set up steps in the [Plug-in Registration Tool](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-registration), then try the [advanced resolution lab](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/resolution-lab) and the [stage-choice scenarios](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-scenarios).

**Lesson:** [Start Part 18 - Plug-ins and server-side logic](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic#start-here).

### 19 - Custom workflow activities

```mermaid
flowchart LR
    accTitle: A classic workflow calls a reusable coded step
    accDescr: The workflow maps an input into a registered CodeActivity, which returns an output that a later workflow step can use.
    PROCESS["Classic workflow"] --> INPUT["Map input"]
    INPUT --> ACTIVITY["Registered C#<br/>CodeActivity"]
    ACTIVITY --> OUTPUT["Return output<br/>to the workflow"]
```

**Prerequisites:** Part 15 classic workflow basics, Part 16 C#, and Part 18 assembly registration concepts.

- Know why a `CodeActivity` is a reusable designer step, not an `IPlugin` registered on a table event.
- Define inputs and outputs, build and register a signed assembly, and map the activity in a classic workflow.
- Check dependencies and plan a supported replacement if the workflow moves to Power Automate.

**Lesson:** [Open Part 19 - Custom workflow activities](#/learn/dynamics-365-crm/custom-workflow-activities).

**Walkthroughs:** [How it works](#/learn/dynamics-365-crm/custom-workflow-activities/how-it-works) · [Plug-in vs. custom workflow activity](#/learn/dynamics-365-crm/custom-workflow-activities/plug-in-vs-workflow-activity) · [Input and output parameters](#/learn/dynamics-365-crm/custom-workflow-activities/input-and-output-parameters) · [Build the C# activity](#/learn/dynamics-365-crm/custom-workflow-activities/build-the-activity) · [Register the assembly](#/learn/dynamics-365-crm/custom-workflow-activities/register-the-assembly) · [Call it from a classic workflow](#/learn/dynamics-365-crm/custom-workflow-activities/use-it-in-a-workflow) · [Test and troubleshoot](#/learn/dynamics-365-crm/custom-workflow-activities/test-and-troubleshoot).

### 20 - Custom APIs and business operations

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Authorized custom business operation
    REQUEST["Typed request"] --> AUTH["Authorization"]
    AUTH --> VALIDATE["Validate inputs"]
    VALIDATE --> OPERATION["Business operation"]
    OPERATION --> RESPONSE["Response or error"]
```

**Prerequisites:** Part 08 solutions and Part 16 HTTP basics. The C# build also uses Part 11 security and Part 18 plug-in registration.

**Lesson:** [Open Part 20 - Custom APIs and business operations](#/learn/dynamics-365-crm/custom-apis-and-business-operations). If you're new, start with the first two pages, before the C# build.

1. [Start with the basics](#/learn/dynamics-365-crm/custom-apis-and-business-operations#1-start-with-the-basics) — Call a simple API with no plug-in and no business writes.
2. [Design Resolve Request](#/learn/dynamics-365-crm/custom-apis-and-business-operations#2-design-resolve-request) — Choose the options and read the labeled forms.
3. [Build, connect, and test](#/learn/dynamics-365-crm/custom-apis-and-business-operations#3-build-connect-and-test) — Test C# locally, then register, connect, and verify in the approved environment.
4. [Use it in integrations](#/learn/dynamics-365-crm/custom-apis-and-business-operations#4-use-it-in-integrations) — Handle responses, errors, and later notifications.
5. [Compare the alternatives](#/learn/dynamics-365-crm/custom-apis-and-business-operations#5-compare-the-alternatives) — Check when a workflow, plug-in, or classic Action fits better.

### 21 - Dataverse APIs and external integration

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Authenticated integration and error handling
    SYSTEM["External system"] --> AUTH["Authentication"]
    AUTH --> API["Dataverse API"]
    API --> RESPONSE["Response"]
    RESPONSE --> SUCCESS["Success"]
    RESPONSE --> ERROR["Error handling"]
```

**Prerequisites:** Part 16 HTTP/JSON/authentication foundations, data modeling, and security. Exercises invoking the custom operation built earlier also need Part 20.

**Planned topics:**

- **Connection and data:** approved identities, least privilege, Web API/SDK queries, and minimal mappings.
- **Reliable movement:** complete paging, conditional writes, bounded retries, stable delivery identities, and explicit unknown outcomes.
- **Integration choices:** connectors before custom infrastructure; test failures, receipts, and recovery without exposing credentials.

**Lesson:** [Open Part 21 - Dataverse APIs and external integration](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration). Sections, examples and exercises are on the lesson page.

**Walkthroughs:** [Read one row](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/first-get-request) · [Caller identity](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/caller-identity) · [Query and page through rows](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/query-and-page) · [Standard operations or a Custom API?](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/choose-an-operation) · [Run the five-record export offline](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/five-record-export).

### 22 - PCF components

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: One Choice value displayed by a PCF card
    accDescr: The form passes a Choice. The card displays its stage without writing it back.
    PROPERTIES["Request Stage Choice"] --> CONTROL["PCF Request Stage Card"]
    CONTROL --> UI["Read-only stage summary"]
```

**Prerequisites:** Part 16 JavaScript/TypeScript foundations, relevant client/data API knowledge, the project solution, and supported Node.js/npm and Power Platform CLI tooling.

**Lesson:** [Open Part 22 - PCF components](#/learn/dynamics-365-crm/pcf-components). Build the read-only Northstar Request Stage Card.

1. [Choose a standard, field, or dataset control](#/learn/dynamics-365-crm/pcf-components/choose-a-component).
2. [Scaffold the project and download the files](#/learn/dynamics-365-crm/pcf-components/scaffold-the-project).
3. [Read the manifest and property types](#/learn/dynamics-365-crm/pcf-components/manifest-and-properties).
4. [Follow the component lifecycle](#/learn/dynamics-365-crm/pcf-components/lifecycle-and-rendering).
5. [Build and test locally](#/learn/dynamics-365-crm/pcf-components/test-the-card).
6. [Package, bind, and verify on a form](#/learn/dynamics-365-crm/pcf-components/add-to-a-form).

### 23 - Canvas apps and custom pages

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart LR
    accTitle: Choosing an additional app surface
    NEED["User task"] --> CANVAS["Canvas app"]
    NEED --> PAGE["Custom page"]
    CANVAS --> DATA["Permitted data"]
    PAGE --> DATA
```

**Prerequisites:** Parts 08-11, appropriate Power Apps access/connections, a defined user task, and the model-driven app for a custom-page exercise. Introduce Power Fx here; PCF or C# completion is not required.

**Planned topics:**

- **Choose one surface:** standard model-driven UX, a standalone Canvas screen, or a task-focused custom page.
- **Build safely:** Power Fx, typed Dataverse records, delegation, validated context, and correct read/save/error behavior.
- **Verify the real host:** permissions, unsaved work, accessibility, responsive layout, publication and solution dependencies.

**Lesson:** [Open Part 23 - Canvas apps and custom pages](#/learn/dynamics-365-crm/canvas-apps-and-custom-pages). Sections, examples and exercises are on the lesson page.

## Stage 3 completion exercise

Use approved learning environments, synthetic data, and the project solution. Select role-appropriate development modules; application specializations and AI topics are not mandatory prerequisites.

1. Pass the language/tool checkpoints needed by the selected extensions.
2. Record why configuration is insufficient for each proposed code change.
3. Demonstrate a supported client extension where justified, with missing-data and failed-call feedback.
4. Verify selected server-side validation through its intended entry points, including denied/invalid cases and traces.
5. Call a justified custom business operation and test its inputs, authorization, result, and repeated invocation.
6. Demonstrate a reliable integration, including pagination, repeated delivery, and a downstream failure.
7. Select PCF, an additional app surface, or existing configuration based on the business task; verify any chosen extension without requiring every UI technology.
8. Save the developer test results, sanitized diagnostics, component inventory, and configuration-versus-code decisions.

**Completion evidence:** working selected extensions, positive/negative test results, documented permissions and failure behavior, and a justified UI decision. Stage 4 adds full release/deployment validation; do not defer all developer tests until then.

## 4 - Test, Deploy and Design Solutions

Basic requirements and design began earlier in the project. Start this stage with an advanced architecture review before migration and release. Developer tests already belong in Stage 3; this stage adds complete solution acceptance, delivery, and operational evidence.

### 24 - Solution architecture and design

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Review architecture before delivery
    REQUIREMENTS["Requirements"] --> CHOICES["Design choices"]
    CHOICES --> RISKS["Risks and constraints"]
    RISKS --> REVIEW["Design review"]
```

**Prerequisites:** shared foundations, written business requirements, the project's current design, and the development/integration modules relevant to the chosen solution. Deployment experience is not required before this review.

**Planned topics:**

- **Trace the need:** outcomes, personas, measurable acceptance and explicit exclusions.
- **Defend the design:** data ownership, configuration versus code, boundaries, dependencies and security.
- **Review delivery risks:** capacity, performance, recovery, cost, environment responsibilities and named owners.

**Lesson:** [Open Part 24 - Solution architecture and design](#/learn/dynamics-365-crm/solution-architecture-and-design). Sections, examples and exercises are on the lesson page.

### 25 - Data migration and data quality

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Reconcile accepted and rejected migration records
    SOURCE["Source data"] --> MAP["Map and transform"]
    MAP --> IMPORT["Import"]
    IMPORT --> VERIFY["Reconcile"]
    IMPORT --> REJECT["Rejected rows"]
```

**Prerequisites:** Part 24's design review, Parts 09 and 11, approved source data, and an appropriate learning/test target environment.

**Planned topics:**

- **Prepare deliberately:** source profiling, explicit mappings, active keys, relationships and business validation.
- **Account for every row:** separate preflight holds, submissions, accepted/rejected/unknown outcomes and repeat effects.
- **Rehearse cutover:** freezes, approved identities, reconciliation, recovery, sign-off and retained evidence.

**Lesson:** [Open Part 25 - Data migration and data quality](#/learn/dynamics-365-crm/data-migration-and-data-quality). Sections, examples and exercises are on the lesson page.

### 26 - Reporting and analytics

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Verify reporting accuracy and audience access
    DATA["Validated data"] --> REPORT["Report or dashboard"]
    REPORT --> ACCURACY["Accuracy"]
    REPORT --> ACCESS["Audience access"]
```

**Prerequisites:** data modeling, Part 11 security, agreed reporting questions, and appropriate reporting access. Part 25 is needed when the report uses the migrated training dataset.

**Planned topics:**

- **Answer the question:** choose a standard operational chart/dashboard or a justified analytical model.
- **Prove the numbers:** explicit grain, filters, choices, timezone, relationships and freshness.
- **Prove the audience:** actual consumer access, separate reporting security, exports and publication evidence.

**Lesson:** [Open Part 26 - Reporting and analytics](#/learn/dynamics-365-crm/reporting-and-analytics). Sections, examples and exercises are on the lesson page.

### 27 - Testing and quality assurance

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Evidence-based solution acceptance
    CRITERIA["Acceptance criteria"] --> CASES["Test cases"]
    CASES --> RESULTS["Actual results"]
    RESULTS --> DECISION["Release decision"]
```

**Prerequisites:** the components being tested, approved test personas/data, and measurable acceptance criteria from Part 24.

**Planned topics:**

- **Plan coverage:** requirements, risks, personas, data, entry points and supported tools.
- **Test beyond the happy path:** stored results, denied access, failures, repeats, performance and accessibility.
- **Make an evidence-based decision:** actual results, defects, retests, UAT approval and explicit release blockers.

**Lesson:** [Open Part 27 - Testing and quality assurance](#/learn/dynamics-365-crm/testing-and-quality-assurance). Sections, examples and exercises are on the lesson page.

### 28 - ALM, deployment, and releases

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Versioned solution delivery and approval
    DEV["Development"] --> TESTS["Tests"]
    TESTS --> SOLUTION["Solution package"]
    SOLUTION --> TEST["Test environment"]
    TEST --> APPROVAL["Approval"]
    APPROVAL --> RELEASE["Approved release"]
```

**Prerequisites:** Part 08 solutions, Part 11 security, reviewed architecture, Part 27's test evidence, the components being released, and a second approved environment.

**Planned topics:**

- **Package the reviewed work:** source control, versions, dependencies, managed artifacts and layers.
- **Configure the actual target:** environments, variables, connections, runtime identities and deployment gates.
- **Verify and recover safely:** target smoke tests, approvals, failed imports and explicitly authorized contingencies.

**Lesson:** [Open Part 28 - ALM, deployment, and releases](#/learn/dynamics-365-crm/alm-deployment-and-releases). Sections, examples and exercises are on the lesson page.

### 29 - Operations, monitoring, and support

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Diagnose and recover with approved operational procedures
    MONITOR["Monitor"] --> ALERT["Detect failure"]
    ALERT --> DIAGNOSE["Diagnose"]
    DIAGNOSE --> RECOVER["Approved recovery"]
    RECOVER --> VERIFY["Verify and document"]
```

**Prerequisites:** knowledge of the deployed components, Part 28 delivery evidence, approved diagnostic access, and identified support/admin owners. Actual backup/restore exercises additionally need an eligible approved environment and authorized administrator participation.

**Planned topics:**

- **Observe and diagnose:** correlated runs, traces, outcomes, alerts and sanitized evidence.
- **Recover with authority:** controlled failures, replay safety, backup limitations and measured recovery objectives.
- **Operate continuously:** identity/capacity maintenance, runbooks, escalation and tested support ownership.

**Lesson:** [Open Part 29 - Operations, monitoring, and support](#/learn/dynamics-365-crm/operations-monitoring-and-support). Sections, examples and exercises are on the lesson page.

### 30 - Capstone, documentation, and handover

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Demonstrate, verify, explain, and hand over the project
    DEMO["Demonstrate"] --> EVIDENCE["Verify evidence"]
    EVIDENCE --> EXPLAIN["Defend choices"]
    EXPLAIN --> HANDOVER["Handover"]
```

**Prerequisites:** the relevant core modules, Parts 24-29 delivery evidence, and a defined capstone scope. Optional application/AI branches and every UI technology are not mandatory.

**Planned topics:**

- **Demonstrate the selected solution:** business workflow, permitted users and justified extensions.
- **Defend the evidence:** design, migration/report accuracy, tests, release and recovery limitations.
- **Transfer ownership:** usable documentation, independent user/support exercises, approvals and improvement backlog.

**Lesson:** [Open Part 30 - Capstone, documentation, and handover](#/learn/dynamics-365-crm/capstone-documentation-and-handover). Sections, examples and exercises are on the lesson page.

## Stage 4 completion exercise

Use approved environments and synthetic data. Real production releases, destructive migration changes, and restores require separate approval.

1. Review architecture and connect each component to a requirement and owner.
2. Reconcile a rehearsed migration, including rejected records and relationships.
3. Verify reporting accuracy, refresh, and audience/row access.
4. Complete solution tests and UAT, with expected/actual results and defect decisions.
5. Deploy a versioned solution to an approved target and validate configuration, permissions, and end-to-end behavior.
6. Rehearse a controlled incident and document authorized recovery, escalation, and limitations.
7. Demonstrate the capstone and hand over user, technical, release, and operational documentation.

**Completion evidence:** a reviewed design, reconciled data, validated reports, test/UAT decisions, target-environment release evidence, and a usable handover/runbook. Completion means build, verify, explain, and maintain, not simply finish reading.

## Application specializations

These are **six planned independent branches**, not required gates for the developer sequence. Customer Insights groups Data and Journeys as child modules. Membership in the Dynamics 365 family does not mean every application is included in one license or environment; each lab requires its relevant installed/provisioned application, entitlements, and approved permissions.

### Dynamics 365 Sales

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Sales customer and commercial lifecycle
    LEAD["Lead"] --> OPPORTUNITY["Opportunity"]
    OPPORTUNITY --> QUOTE["Quote"]
    QUOTE --> ORDER["Order"]
    ORDER --> INVOICE["Invoice"]
```

**Prerequisites:** Parts 08-11, the installed Sales application, appropriate entitlements, and approved test users.

**Planned topics:**

- Accounts, contacts, activities, leads, qualification, opportunities, and sales stages.
- Products, units, price lists, quotes, orders, and invoices.
- Sales-process configuration, security, views, dashboards, and available forecasting.
- Extend standard application components through the project solution rather than recreating Sales.

**Practice goal:** complete and explain a lead-to-sale scenario using synthetic customers.

**Readiness check:** verify customer/opportunity relationships, commercial records, stage transitions, and permitted user actions.

### Dynamics 365 Customer Service

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Customer Service case lifecycle
    CASE["Case"] --> QUEUE["Queue and assignment"]
    QUEUE --> WORK["Investigate"]
    WORK --> KNOWLEDGE["Knowledge"]
    KNOWLEDGE --> RESOLVE["Resolve"]
```

**Prerequisites:** Parts 08-11, the installed Customer Service application, appropriate entitlements, and approved agent/manager personas.

**Planned topics:**

- Cases, interactions, queues, assignment, routing fundamentals, and resolution.
- Knowledge, SLAs, entitlements, agent experiences, and service reporting.
- Security and supported application configuration/customization.
- Keep case/service management here; use the Contact Center branch for channel, conversation, and contact-center operations. Reuse shared routing concepts rather than duplicating them.

**Practice goal:** receive, route, work, and resolve a sample case.

**Readiness check:** verify ownership, queue behavior, case transitions, access, and the configured service conditions.

### Dynamics 365 Field Service

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Field Service work execution
    WORK["Work order"] --> RESOURCE["Resource"]
    RESOURCE --> BOOK["Booking"]
    BOOK --> MOBILE["Mobile execution"]
    MOBILE --> COMPLETE["Complete"]
```

**Prerequisites:** Parts 08-11, the installed Field Service application, appropriate entitlements, and approved dispatcher/technician access.

**Planned topics:**

- Work orders, customer assets, incident types, and service tasks.
- Resources, scheduling, bookings, inspections, and mobile work.
- Agreements, recurring service, and relevant inventory/purchasing concepts.
- Security, mobile access, dependencies, and supported customization.

**Practice goal:** create, schedule, execute, and complete a sample work order.

**Readiness check:** verify its lifecycle, asset/resource/booking relationships, and required execution information.

### Dynamics 365 Customer Insights

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Customer Insights Data and Journeys modules
    INSIGHTS["Customer Insights"] --> DATA["Data"]
    INSIGHTS --> JOURNEYS["Journeys"]
    DATA --> PROFILES["Unified profiles"]
    PROFILES --> MEASURES["Measures and segments"]
    JOURNEYS --> CONSENT["Consent and audiences"]
    CONSENT --> ENGAGE["Triggered engagement"]
```

**Prerequisites:** Parts 08-11, provisioned Customer Insights applications/environments, appropriate entitlements, and approved data connections. Data is a customer data platform, not simply another Dataverse table-configuration lesson.

**Planned topics:**

#### Customer Insights - Data

- Data ingestion, source mapping, matching, unification, and customer profiles.
- Relationships, measures, segments, enrichment, refreshes, and downstream use.
- Data quality, privacy, consent considerations, access, and connector limitations.

#### Customer Insights - Journeys

- Audiences, segments, consent, marketing forms, and message content.
- Real-time journeys, triggers, personalization, test audiences, and performance.
- Connections to customer data and sales processes without assuming every feature is available.

**Practice goal:** unify two small synthetic datasets in Data, then test an appropriate audience and journey in Journeys. Use approved test recipients only.

**Readiness check:** reconcile unified profiles, explain match decisions, verify segment membership and consent exclusions, and inspect a test journey's results without contacting real customers.

### Dynamics 365 Contact Center

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Contact Center conversation routing
    CHANNEL["Voice or digital channel"] --> ROUTE["Unified routing"]
    ROUTE --> AGENT["Agent experience"]
    AGENT --> CRM["CRM context"]
    AGENT --> REPORT["Operational insights"]
```

**Prerequisites:** Parts 08-11, provisioned Contact Center capabilities, appropriate entitlements, approved agent access, and a safe test channel. Review Customer Service concepts if that is the connected CRM.

**Planned topics:**

- Voice/digital channels, conversations, workstreams, queues, and unified routing.
- Agent experiences, CRM context, self-service, and available AI assistance.
- Supervisor operations, operational reporting, recording/privacy considerations, and access.
- Distinguish channel/conversation operations from Customer Service case management; Contact Center can connect to a chosen CRM.

**Practice goal:** route an approved test conversation to an agent and inspect its CRM context.

**Readiness check:** verify routing, agent access, conversation context, and operational results. Do not provision chargeable telephony resources or contact live customers without approval.

### Dynamics 365 Project Operations

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Project Operations delivery and financial concepts
    SALES["Project sales"] --> CONTRACT["Contract"]
    CONTRACT --> PLAN["Plan and resources"]
    PLAN --> TIME["Time and expenses"]
    TIME --> BILL["Billing concepts"]
```

**Prerequisites:** Parts 08-11, an approved Project Operations deployment, appropriate entitlements, and project/resource personas. Integrated finance exercises additionally require the relevant ERP knowledge and environment.

**Planned topics:**

- Project opportunities, quotes, contracts, planning, tasks, and resource assignments.
- Time, expenses, pricing/costing, billing concepts, and project performance.
- Security, approvals, supported customization, and deployment-specific capabilities.
- Treat this as an advanced CRM-to-finance bridge, not proof that every learner needs Finance or every deployment includes integrated financial operations.

**Practice goal:** plan a synthetic customer project, assign a resource, and inspect sample time/cost and billing information in the selected deployment.

**Readiness check:** explain contract/project/resource relationships and which financial features are available. Do not post real financial transactions.

## Copilot and AI agents

These are **optional learning topics**, not extra numbered core parts. Start with application-specific Copilot experiences, then learn agent creation and the controls around execution. The harness topic distinguishes the three currently documented Copilot Studio runtime choices from the Copilot products/experiences that use them; it is not a separate Dynamics 365 application or a full SDK course.

### Dynamics 365 Copilot

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Review grounded Copilot assistance
    CONTEXT["Permitted business data"] --> COPILOT["Copilot assistance"]
    COPILOT --> DRAFT["Summary or draft"]
    DRAFT --> REVIEW["Human review"]
    REVIEW --> WORK["Approved business work"]
```

**Prerequisites:** platform/security foundations, the relevant application branch, approved Copilot availability/settings, and synthetic business data.

**Planned topics:**

- Built-in Copilot assistance, application-specific AI agents, and the difference from building an agent in Copilot Studio.
- Available summaries, drafting, knowledge assistance, and guided actions; check app, release, region, language, and licensing requirements before promising features.
- Grounding, permitted data, privacy, human review, hallucinations, and limitations.
- Administration, enablement, responsible use, and evaluating a useful business outcome.

**Practice goal:** review one available summary or draft against the approved sample record and correct unsupported statements.

**Readiness check:** explain the source data, permissions, limitations, and human approval boundary. AI-generated text is not proof that a business action succeeded.

### Copilot Studio

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Build and validate a connected agent
    AGENT["Agent instructions"] --> KNOWLEDGE["Approved knowledge"]
    AGENT --> TOOLS["Authorized tools"]
    KNOWLEDGE --> TEST["Test and evaluate"]
    TOOLS --> TEST
    TEST --> PUBLISH["Approved channel"]
```

**Prerequisites:** Parts 08-11, appropriate Copilot Studio access, approved knowledge sources/connections, and a defined business scenario.

**Planned topics:**

- Agent instructions, topics, knowledge, generative orchestration, and channel selection.
- Tools, connectors, agent flows, Dataverse operations, and authentication/authorization.
- Agent testing/evaluation, safe fallback, human handoff, analytics, and solution-aware delivery.
- Reuse the existing [Copilot Studio Guide](#/learn/copilot-studio) for full lessons rather than duplicating that course in this roadmap.

**Practice goal:** build a read-first service-request assistant with approved knowledge and one permission-checked tool.

**Readiness check:** demonstrate an answered question, unavailable knowledge, denied access, and a failed tool call before publishing to an approved test channel.

### AI agent harness

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Copilot experience, harness, model, and authorized tools
    EXPERIENCE["Copilot experience"] --> HARNESS["Agent harness"]
    HARNESS --> MODEL["AI model"]
    HARNESS --> TOOLS["Authorized tools"]
```

**Prerequisites:** Copilot Studio fundamentals or an approved equivalent agent platform, security concepts, and the automation/integration knowledge needed for the selected tools.

**Planned topics:**

- **Meaning:** a harness is the runtime/orchestration layer around an agent/model. It manages instructions, context, tools, identity, execution state, and controls; it is not the AI model or the user-facing Copilot app.
- **Tools and permissions:** input/output contracts, connection identity, user authorization, least privilege, and validation outside the model.
- **Orchestration:** tool selection, conversation context, grounded knowledge, state/memory boundaries, handoff, and limits on steps/time/cost.
- **Approvals and safety:** enforce confirmation for consequential writes, separate retrieved content from trusted instructions, redact sensitive logs, and stop explicitly on denied or failed actions.
- **Reliability:** timeouts, retries where safe, duplicate/loop prevention, correlation IDs, and traces that distinguish proposed actions from completed operations.
- **Evaluation and monitoring:** expected-result cases, denied-access tests, misleading/untrusted content, approval rejection, tool failures, and human escalation.

#### Documented Copilot Studio harness choices

- **Standard harness:** structured topics, rule-based agents, and repeatable agent flows; suitable for well-defined requests with explicit paths.
- **Microsoft Copilot harness:** longer reasoning-heavy work, multiple tools, files, skills/memory, and coordinated tasks; justify the extra scale and operating cost for the scenario.
- **Customer Conversation harness:** voice/chat customer interactions, service conversations, and escalation to human representatives.
- **No invented fourth type:** the [current harness overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview) lists these three. Availability, channels, features, and billing must be checked against the selected environment and current release.

#### Copilot experiences are not harness types

| Experience | What the learner should distinguish |
|---|---|
| Microsoft Copilot | General assistance; personal and organizational sign-in experiences have different grounding, protections, and capabilities |
| Microsoft 365 Copilot | Assistance in Microsoft 365 with permitted work context, according to access, configuration, and licensing |
| GitHub Copilot | Developer assistance in IDEs, CLI, and GitHub workflows; the authoring assistant is not automatically the runtime of the agent being built |
| Copilot Studio | The platform for authoring, configuring, testing, and publishing business agents using supported runtime options |

#### Naming, scenarios, and operating boundaries

- **Naming transition:** Microsoft [announced the shared Microsoft Copilot harness](https://aka.ms/copilot-harness/announce), built from GitHub's harness. Older GitHub harness/SDK names can appear during the transition; do not count the shared engine twice or label Microsoft 365 Copilot as a separate Studio harness choice.
- **Scenario comparison:** consider Standard for a bounded help-desk request, Customer Conversation for customer voice/chat with handoff, and Microsoft Copilot for a longer multi-tool document/process task. Validate the actual required features before selecting one.
- **Identity and approval:** check the runtime's connection/user authorization and enforce consequential-write approvals outside model-generated suggestions. A product name does not prove permissions or sandbox isolation.
- **Availability and billing:** verify provisioned experiences, channels, regions, entitlements, Copilot Credits/usage rules, time/cost limits, and administrator approvals before a lab.

**Practice goal:** compare the three documented harness choices for a service scenario, then trace an approved assistant from an authorized read through a proposed update, enforced approval, tool execution, and verified result.

**Readiness check:** distinguish experience, harness, model, and tools; justify the selected documented runtime; verify access/billing prerequisites; and prove that denied access/rejected approval prevents writes, failed tools report failure, and repeated requests do not duplicate work.

## Further tracks and extensions

Finance, Supply Chain Management, Commerce, Human Resources, and Business Central belong in separate business-operations/ERP learning paths. Their development models, environments, and prerequisites are not interchangeable with this CRM path.

Later extensions can cover Power Pages, advanced application features, enterprise integration, and modernization. Define their scope and prerequisites separately rather than adding mandatory core stages.

## Before hands-on learning

- **Account and environment:** a work/school account and an approved Dataverse learning environment.
- **Permissions:** appropriate maker/customizer access; administrator help only when necessary.
- **Application access:** Dynamics-specific labs need the relevant installed product and entitlements. A Power Apps developer environment does not provide installable Dynamics 365 apps.
- **Security testing:** approved agent/manager personas with appropriate access.
- **Tools introduced when needed:** VS Code, Git, browser developer tools, supported C#/.NET tooling, Power Platform CLI, Node.js/npm, and an API-testing client.
- **Additional resources:** a second environment for deployment; reporting/Azure access only for the exercises that require it.
- **Optional branches:** verify Customer Insights, Contact Center, Project Operations, and Copilot/Copilot Studio provisioning, entitlements, approved connections, and any additional capacity before their labs.
- **Safe operation:** synthetic data, no shared passwords/authentication codes, documented changes, and explicit approval for production, billing, or destructive operations.

Environment creation and licensing rules change. Check the [current Developer Plan guidance](https://learn.microsoft.com/en-us/power-platform/developer/plan) rather than assuming a free, automatically created environment includes every required capability.

## The project and final milestone

Build a **Customer Onboarding and Service-Request App** throughout the core path:

1. Requirements, publisher, and solution.
2. Customer/contact relationships and request data model.
3. Forms, views, navigation, and dashboard.
4. Agent/manager security, business rules, guided process stages, and assignment/approval automation.
5. Justified client/server extensions, a reusable business operation, and a scenario-appropriate UI choice.
6. Reviewed architecture, reliable integration, rehearsed migration, and validated reporting.
7. Solution tests/UAT and approved target-environment deployment evidence.
8. Capstone demonstration, recovery/support runbooks, and user/technical/operational handover.

This custom app teaches the platform; it does not replace licensed Dynamics 365 application capabilities. The optional application branches use their standard applications, and AI extensions remain separately scoped and approved.

**Completion means build, verify, explain, and maintain** - not simply finish reading. Individual lessons will include exact steps, expected results, positive/negative tests, troubleshooting, and cleanup when they are published.

## Official starting references

- [Dynamics 365 developer resources](https://learn.microsoft.com/en-us/dynamics365/get-started/developers)
- [Dynamics 365 documentation](https://learn.microsoft.com/en-us/dynamics365/)
- [Model-driven app learning](https://learn.microsoft.com/en-us/training/paths/create-app-models-business-processes/)
- [Power Platform developer training](https://learn.microsoft.com/en-us/training/courses/pl-400t00)
- [Power Apps Developer Plan](https://learn.microsoft.com/en-us/power-platform/developer/plan)
- [Power Apps: model-driven and canvas app types](https://learn.microsoft.com/en-us/power-apps/powerapps-overview)
- [Power Pages overview](https://learn.microsoft.com/en-us/power-pages/introduction)
- [Dataverse custom APIs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api)
- [Custom pages in model-driven apps](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-overview)
- [Power BI row-level security](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [Power Platform backup and restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)
- [Customer Insights: Data and Journeys](https://learn.microsoft.com/en-us/dynamics365/customer-insights/overview)
- [Contact Center overview](https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center)
- [Project Operations documentation](https://learn.microsoft.com/en-us/dynamics365/project-operations/)
- [Agents, Copilot, and AI in Dynamics 365](https://learn.microsoft.com/en-us/dynamics365/copilot/ai-get-started)
- [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
- [Copilot Studio harness overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)
- [Choosing a Copilot Studio harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/choose-harness)
- [Shared Microsoft Copilot harness announcement](https://aka.ms/copilot-harness/announce)
