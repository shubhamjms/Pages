## Roadmap

Start with how a business uses CRM. Learn to configure a secure application before writing code, then progress to development, integration, architecture review, and verified delivery.

**This first path covers Dynamics 365 CRM/customer-engagement apps, Dataverse, and Power Platform.** Finance, Supply Chain Management, Commerce, Human Resources, and Business Central will need separate paths. All lesson topics and practice goals below are planned; this page is the roadmap, not the finished course.

All 28 core parts stay visible below the overview, grouped by stage. Choose a numbered diagram box to jump to that part, or read straight through. Each part and stage completion exercise has a **Back to roadmap** link that preserves the current zoom.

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
    accDescr: Four learning stages each contain seven always-visible parts, giving twenty-eight core parts below this diagram. Stage one includes Types of Apps: model-driven, canvas, and Power Pages websites. Select a numbered box to jump to its part. Six application branches and three AI topics remain optional and open one topic at a time.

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
            C --> D --> E --> F --> G --> P --> Q
        end
        subgraph DEVELOPMENT["Stage 3 - Develop and Integrate"]
            direction LR
            H["15 - Programming<br/>foundations"]
            I["16 - Client-side<br/>customization"]
            J["17 - Plug-ins and<br/>server-side logic"]
            R["18 - Custom APIs and<br/>business operations"]
            K["19 - Dataverse APIs and<br/>external integration"]
            L["20 - PCF<br/>components"]
            S["21 - Canvas apps<br/>and custom pages"]
            H --> I --> J --> R --> K --> L --> S
        end
        subgraph DELIVERY["Stage 4 - Test, Deploy and Design Solutions"]
            direction LR
            M["22 - Solution architecture<br/>and design"]
            U["23 - Data migration<br/>and quality"]
            V["24 - Reporting<br/>and analytics"]
            N["25 - Testing<br/>and quality assurance"]
            W["26 - ALM, deployment<br/>and releases"]
            X["27 - Operations<br/>and support"]
            O["28 - Capstone<br/>and handover"]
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
    class C,D,E,F,G,P,Q configuration;
    class H,I,J,R,K,L,S development;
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

Select a numbered box to jump to an always-visible core part, or an optional box to show its details. On narrower screens, scroll the diagram sideways. Optional branches are separate from the 28 core parts and are not mandatory gates before development; each topic's prerequisites define the actual dependencies.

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

- CRM means Customer Relationship Management: its purpose and the customer lifecycle of enquiry, sale, onboarding, and support.
- Customers, organizations, contacts, communication history, sales opportunities, and support requests.
- Why businesses need shared information instead of disconnected spreadsheets.
- Sales, service, and manager responsibilities.
- **Business example:** Contoso Ltd enquires about a product, buys it, and later requests support. Sales and service employees need one shared customer history.
- **Follow the lifecycle:** record the enquiry, track the potential sale, keep onboarding information, then connect support requests to the same customer and contact.
- **Understanding check:** explain what would go wrong if each employee kept a separate spreadsheet or lost the previous conversation.

#### Start here

This walkthrough starts from zero. You do not need a Dynamics environment, a license, or programming knowledge to complete it. Work through the fictional example on paper or in a simple note; actual application navigation and setup belong to later parts.

By the end, you should be able to explain why a business uses CRM, identify the customer and people involved, and describe how sales and service share useful customer information.

#### Step 1 - Understand what CRM means

CRM stands for **Customer Relationship Management**. It is how a business organizes its relationships with customers: understanding their needs, recording interactions, following up, delivering what was agreed, and helping when something goes wrong.

CRM software supports that work. Dynamics 365 provides business applications for these kinds of processes; it is not the definition of CRM itself.

1. Think of a business that sells a product or service.
2. Identify one reason it needs to remember a customer's previous conversation.
3. Explain how that information would help the next employee who speaks to the customer.

**Expected result:** describe CRM as a business approach supported by software, not just a database or a list of phone numbers.

**Microsoft Learn:** [Dynamics 365 overview](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index); [Dynamics business-process guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/overview).

#### Step 2 - Identify the business problem

Imagine the sales team keeps enquiries in one spreadsheet, service keeps support messages in another, and individual employees keep reminders in their inboxes.

- A salesperson may not know that the customer already has an unresolved support issue.
- A service agent may ask the customer to repeat what was previously promised.
- A manager may not know who owns the next action or which requests are overdue.

Write down the missing information in each example. Then complete this sentence: **"We need shared customer information so that..."**

**Expected result:** explain the need for consistent history, clear responsibility, and timely follow-up. Installing software alone does not fix an unclear business process.

**Microsoft Learn:** [Dynamics business-process guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/overview).

#### Step 3 - Identify the customer and the related information

Use this fictional business-to-business example throughout the walkthrough:

- **Customer organization:** Contoso Ltd.
- **Customer contact:** Alex Taylor, who asks about buying devices.
- **Sales employee:** Morgan, who handles the enquiry.
- **Service employee:** Casey, who handles a later support request.

| Concept | Meaning in this example |
|---|---|
| Account | The customer organization, Contoso Ltd; not a Microsoft sign-in account |
| Contact | Alex Taylor, the person at the customer organization |
| Activity | A call, email, meeting, or task associated with the customer work |
| Lead | An initial potential customer or enquiry in a sales process |
| Opportunity | A qualified potential deal the sales team is pursuing |
| Service request or case | A customer issue that needs investigation and resolution |
| Owner and status | Who is responsible for an item and its current business state |

These are introductory business concepts. The installed application determines which records and processes are available; not every enquiry must follow one universal lead process. A custom service-request record is not automatically a licensed Dynamics 365 Customer Service case.

**Expected result:** distinguish the organization, the person, the sales work, and the support issue instead of treating them as one interchangeable item.

**Microsoft Learn:** [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro); [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation).

#### Step 4 - Follow the customer lifecycle

Read the example in order. For each event, identify what the next employee would need to know.

1. **Enquiry:** Alex asks about ten devices. Morgan records the need, customer/contact information, and an agreed follow-up.
2. **Potential sale:** Morgan confirms the requirements and tracks the potential deal. The enquiry is not yet a completed sale.
3. **Purchase:** Contoso decides to buy. The team records the agreed outcome and the next delivery/onboarding responsibility.
4. **Onboarding:** the responsible employee tracks the promised introduction or setup assistance and confirms what was completed.
5. **Support:** Alex reports a device issue. Casey connects the issue to the relevant customer/contact and reviews permitted previous information before responding.

**Expected result:** describe **enquiry -> potential sale -> purchase -> onboarding -> support**, with connected customer history. Do not create a new customer identity merely because another interaction occurs.

**Microsoft Learn:** [Dynamics 365 Sales overview](https://learn.microsoft.com/en-us/dynamics365/sales/overview); [Customer Service overview](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/overview).

#### Step 5 - Understand employee responsibilities

| Person or team | Needs to know | Example next action |
|---|---|---|
| Sales | Customer needs, previous sales conversations, and the potential deal | Morgan follows up with Alex |
| Onboarding or delivery | What was agreed and which assistance remains outstanding | Confirm that the promised introduction happened |
| Service | The reported issue, relevant history, ownership, and resolution progress | Casey investigates and records an update |
| Manager | Work status, ownership, outstanding actions, and business outcomes | Review overdue work and arrange help |

Choose an owner and a next action for each lifecycle event. A person's business responsibility is not the same thing as a configured security role; permissions are taught later.

**Expected result:** explain who does the work, what information they need, and how the next person can continue without relying on a private conversation.

**Microsoft Learn:** [Dynamics implementation and user roles](https://learn.microsoft.com/en-us/dynamics365/guidance/roles/overview).

#### Step 6 - Build a useful interaction history

Write one fictional activity note:

> Alex asked about ten devices. Morgan discussed the requirements today and agreed to follow up on Friday. Next action: Morgan confirms the requested specification with Alex.

Check that your note answers:

1. Who was involved?
2. What happened, and when?
3. What was agreed?
4. Who owns the next action?
5. What is the follow-up date or condition?

Keep **history**, **status**, and **next action** distinct. "A call happened" describes an interaction; "awaiting a response" describes the current state; "Morgan follows up Friday" describes the next action.

**Expected result:** another authorized employee can understand the situation from the note. Use synthetic data for learning; shared history does not mean unrestricted access to every customer's information.

**Microsoft Learn:** [Timeline and activities](https://learn.microsoft.com/en-us/power-apps/user/add-activities).

#### Step 7 - Explain the value and avoid common mistakes

- **Mistake: CRM is only a sales tool.** Customer relationships also involve onboarding, service, and follow-up.
- **Mistake: every employee needs every record.** Collaboration still requires appropriate permissions and privacy.
- **Mistake: an account and a contact mean the same thing.** In this example, Contoso is the organization and Alex is the person.
- **Mistake: entering data completes the work.** A recorded request still needs an owner, action, and verified outcome.
- **Mistake: the system automatically makes information correct.** Duplicate, incomplete, or outdated information still needs attention.

Compare the spreadsheet scenario with the shared CRM approach. Explain two improvements, such as avoiding repeated questions and making outstanding work visible to the responsible team.

**Expected result:** describe practical business value without claiming that CRM guarantees sales, correct data, or unrestricted access.

**Microsoft Learn:** [Dynamics business-process guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/overview); [Dataverse ownership and role access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

#### Step 8 - Complete the beginner exercise

Create your own fictional customer scenario, or reuse Contoso. Your observation note should contain:

1. One customer organization and one named customer contact.
2. Five ordered lifecycle events: enquiry, potential sale, purchase, onboarding, and support.
3. An owner and next action for each event.
4. One interaction note containing who, what, when, agreement, and follow-up.
5. Two problems caused by disconnected information and how shared CRM information would help.

Read it back in plain language. Explain the difference between the customer, the contact, a potential deal, a support issue, and an activity. If these still feel interchangeable, repeat Steps 3-6 before moving to Part 02.

**Expected result:** a short, understandable customer story that another person can follow. This is a concept exercise, not a requirement to create tables, apps, security roles, or automation.

**Microsoft Learn:** [Dynamics business-process guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/overview); [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro).

#### Official references for this part

- [Dynamics 365 overview](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index)
- [Dynamics business-process guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/overview)
- [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro)
- [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation)
- [Dynamics 365 Sales overview](https://learn.microsoft.com/en-us/dynamics365/sales/overview)
- [Customer Service overview](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/overview)
- [Dynamics implementation and user roles](https://learn.microsoft.com/en-us/dynamics365/guidance/roles/overview)
- [Timeline and activities](https://learn.microsoft.com/en-us/power-apps/user/add-activities)
- [Dataverse ownership and role access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds)

**Practice goal:** produce a fictional customer scenario with five lifecycle events, owners/next actions, one useful interaction note, and two explained benefits of shared information.

**Readiness check:** distinguish organization/contact/activity/sales/support concepts, explain all five lifecycle events and responsibilities, and verify that the exercise includes every requested item. No Dynamics sign-in or environment changes are needed to pass this part.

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

#### Start here

Part 01 explained the business reason for CRM. This part explains where Dynamics 365 and Power Platform fit, so that product names do not become an unexplained list of tools.

You can complete this comparison without signing in, creating an environment, installing an application, or writing code. Use the same fictional Contoso customer story and write down which component is responsible for each piece of work.

#### Step 1 - Understand Dynamics 365 as an application family

Dynamics 365 is a family of business applications, not one screen, one database, or a single application that automatically contains every feature.

1. Start with the business task: selling, supporting a customer, scheduling field work, or another operation.
2. Identify the application intended for that task.
3. Distinguish a product's available business features from configuration or code your organization may add.

For example, Dynamics 365 Sales provides sales-oriented business capabilities; Customer Service provides case/service-management capabilities; Field Service supports work orders and field work. Their availability depends on the installed/provisioned product and access.

**Expected result:** explain Dynamics 365 as connected business applications, without assuming one license or environment includes all of them.

**Microsoft Learn:** [Dynamics 365 overview](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index).

#### Step 2 - Recognize the scope of this learning path

| Business need | Application or learning branch |
|---|---|
| Track potential sales and customer relationships | Dynamics 365 Sales |
| Manage customer cases and service work | Dynamics 365 Customer Service |
| Schedule and complete on-site work | Dynamics 365 Field Service |
| Learn customer data/journeys, contact-center operations, or project work | Optional Customer Insights, Contact Center, or Project Operations branches |
| Learn finance, supply chain, commerce, human resources, or Business Central | Separate business-operations/ERP paths |

This core roadmap focuses on **Dynamics 365 CRM/customer-engagement apps, Dataverse, and Power Platform**. Do not assume every Dynamics 365 application uses the same development model or the same Dataverse architecture.

**Expected result:** identify the CRM track and recognize when a requirement belongs to another application or a separate ERP path.

**Microsoft Learn:** [Dynamics developer tracks](https://learn.microsoft.com/en-us/dynamics365/get-started/developers).

#### Step 3 - Give each platform component a clear responsibility

Power Platform provides products and capabilities for building and extending business solutions. Start by asking what each one contributes.

| Component | Main responsibility | Example in the customer story |
|---|---|---|
| Dynamics 365 business application | Ready-made business capabilities for its product area | Sales manages a qualified potential deal |
| Dataverse | Business data, table definitions, relationships, security, and supported logic | Store the customer and related request data |
| Power Apps | Application interfaces and user interactions | An employee finds and edits a permitted request |
| Power Automate | Triggered or scheduled automation and connected actions | Notify a manager or run an approval process |
| Power BI | Analytics and reporting | Analyse service trends using an authorized reporting model |
| Power Pages | Business websites, including external-user experiences | A customer uses an approved request website |
| Copilot Studio | Build and manage business agents and their connected tools | An optional assistant answers an approved knowledge question |

These components can work together, but they are not interchangeable. A view is not a second database, a cloud flow is not the application's form, and an agent is not automatically an authorized administrator.

**Expected result:** explain each component's role rather than choosing a tool merely because its name sounds familiar.

**Microsoft Learn:** [Power Platform products and capabilities](https://learn.microsoft.com/en-us/power-platform/); [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro); [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio).

#### Step 4 - Connect the application, data, and interface

For this CRM track, understand the relationship in three layers:

1. **Business application:** Dynamics 365 CRM apps provide product-specific processes and components.
2. **Data foundation:** those CRM apps use Dataverse data and its associated definitions, relationships, and security.
3. **User experience:** model-driven apps present that data through forms, views, navigation, and other application components.

You can also build a custom model-driven application with Power Apps. That teaches the shared platform, but does not automatically provide all licensed Sales, Customer Service, or Field Service capabilities.

Canvas apps and Power Pages can participate in a solution too. Part 03 compares their app/site experiences; not every canvas app has to use Dataverse, and a website has its own access considerations.

**Expected result:** distinguish the business application, stored information, and the interface that displays it. Two interfaces can use related data without granting every user identical access.

**Microsoft Learn:** [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview); [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro).

#### Step 5 - Walk through one connected business scenario

Imagine Contoso's contact Alex reports a support issue. Treat the following as a conceptual flow, not instructions to provision these products:

1. **Capture the work:** an employee uses the chosen model-driven app to enter a permitted request or case. Which record is used depends on the selected custom app or licensed business application.
2. **Store the information:** Dataverse holds the customer relationship, request information, ownership, and status.
3. **Automate a justified step:** an approved Power Automate flow can notify the appropriate person or request an approval.
4. **Continue the work:** an authorized employee or configured action updates the underlying record. A notification alone does not mean the issue is resolved.
5. **Review the outcome:** use an operational chart/view or a justified Power BI report to check service results. Reporting permissions must be verified separately.

An optional Power Pages site could support an external customer interaction, and an optional agent could assist with permitted knowledge or actions. They are not mandatory additions to every request-management app.

**Expected result:** trace information through the interface, data platform, automation, and reporting without treating them as separate copies of the same customer.

**Microsoft Learn:** [Power Automate introduction](https://learn.microsoft.com/en-us/power-automate/getting-started); [Power BI overview](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview).

#### Step 6 - Distinguish standard features, configuration, and development

| Approach | What it means here | Example decision |
|---|---|---|
| Use standard functionality | Use an available product feature before replacing it | Use a suitable existing view or case-management capability |
| Configure the experience | Adjust supported settings or components for the business task | Choose form fields, view filters, or a supported business rule |
| Customize the solution | Add or adapt solution components to meet a requirement | Add a justified request column or custom application component |
| Develop an extension | Write supported code or integration when simpler options are insufficient | Add necessary server-side validation or an external integration |

These terms overlap: configuration is often included within the broader idea of customization. They are not four perfectly separate product categories.

Start with the requirement, inspect standard capabilities, consider supported configuration, then justify any added code. Learning Dynamics does not mean writing a plug-in for every business rule.

**Expected result:** propose the simplest supported approach and explain why an extension is or is not necessary. Exact maker/developer procedures are taught in later stages.

**Microsoft Learn:** [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction); [Solutions and component packaging](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview).

#### Step 7 - Recognize access and tool boundaries

- **Account, tenant, and environment:** where you sign in and where the app/data belongs are related but different concepts. Part 04 covers the access arrangement.
- **Product availability:** a visible maker portal does not prove every Dynamics application is installed or licensed.
- **Permissions:** being able to open an app does not automatically let you read all records, customize tables, or administer the environment.
- **Connections and reporting:** flows, websites, integrations, agents, and reports have their own relevant identity/access controls.
- **Tools:** maker experiences help configure apps, the Power Platform admin center supports authorized administration, and developer tools are introduced when code is needed.
- **Safety:** use synthetic learning data and approved access. Do not grant broad administrator privileges, purchase products, or create production resources merely to follow this conceptual part.

**Expected result:** identify what must be checked before a future lab: the correct environment, required application, appropriate entitlements, permissions, and approved connections.

**Microsoft Learn:** [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview); [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

#### Step 8 - Complete the platform-matching exercise

For each need below, name a suitable component and write one sentence explaining its responsibility:

1. Use a ready-made sales process for a qualified potential deal.
2. Store a customer and the relationship to a request.
3. Let an employee find and edit a permitted request.
4. Notify a manager and handle an approval.
5. Analyse service performance over time.
6. Offer an approved external customer request website.
7. Build an optional assistant that uses approved knowledge and tools.

Use the responsibility table in Step 3 to check your answers. Where more than one approach is reasonable, explain the choice; an operational app chart may be sufficient instead of a separate analytics report.

Then add:

- A four-sentence explanation separating the business application, data platform, interface, and automation.
- One configuration-versus-code decision, including why the simpler approach is or is not sufficient.
- Two access assumptions that must be verified before doing an actual lab.

**Expected result:** seven reasoned component matches and a short explanation of how a connected solution works. This is not a checklist requiring you to build seven services or learn every optional branch now.

**Microsoft Learn:** [Power Platform products and capabilities](https://learn.microsoft.com/en-us/power-platform/); [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction).

#### Official references for this part

- [Dynamics 365 application family](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index)
- [Power Platform products and capabilities](https://learn.microsoft.com/en-us/power-platform/)
- [Dataverse data and platform responsibilities](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro)
- [Dynamics developer tracks](https://learn.microsoft.com/en-us/dynamics365/get-started/developers)
- [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
- [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)
- [Power Automate introduction](https://learn.microsoft.com/en-us/power-automate/getting-started)
- [Power BI overview](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview)
- [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction)
- [Solutions and component packaging](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview)
- [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview)
- [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)

**Practice goal:** complete seven component/responsibility matches, explain the four solution layers, and record one configuration-versus-code decision and two access checks.

**Readiness check:** distinguish the business application, Dataverse data foundation, Power Apps interface, automation, reporting, website, and optional agent roles. Verify every exercise item without assuming that one license, sign-in, or product grants every capability or permission.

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

#### Start here

Part 02 explained what the platform components do. This part helps you choose the **experience through which a person performs a task**.

There are two Power Apps app types: **model-driven** and **canvas**. **Power Pages** is a separate Power Platform website product. We compare all three here because a Dynamics solution may need employee apps, focused task screens, and customer-facing websites.

This is a design and understanding exercise. No sign-in, app creation, website publication, security changes, or coding is required.

#### Step 1 - Start with the person and the task

Before choosing a tool, answer these questions:

1. **Who will use it?** An employee, technician, customer, partner, or another approved audience?
2. **What must they do?** Manage many related records, complete one focused task, or use a business website?
3. **What information is needed?** Existing Dataverse records, another approved data source, or several connected sources?
4. **What must the interface support?** Forms and record lists, a tailored screen, or website pages and navigation?
5. **What access is allowed?** Which records and actions should be available to that person?

Use fictional Contoso Ltd throughout the comparison. An employee managing requests, a technician completing a task, and Alex checking a customer request may need different interfaces even when the underlying business information is related.

**Expected result:** write a short user/task description before selecting an app or website. Do not choose solely because a product is familiar.

**Microsoft Learn:** [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction).

#### Step 2 - Understand model-driven apps

A model-driven app starts with a **Dataverse data model** and uses configured application components to present the information.

- **Forms** let a user work with an individual record.
- **Views and grids** let a user find and review lists of records.
- **Navigation and related records** help the user move through connected business information.
- **Business components and processes** support the selected workflow.

For example, a service employee might find an open request, open its form, inspect its customer relationship, and update permitted information.

The platform provides much of the standard interface structure. You configure relevant components rather than positioning every screen element as if drawing a blank page. Model-driven apps can work across supported browser/mobile experiences; they are not only desktop apps.

**Expected result:** recognize the data/process-led approach and explain why it is useful for record-rich business work. A configured form does not replace Dataverse permissions.

**Microsoft Learn:** [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview).

#### Step 3 - Understand canvas apps

A canvas app starts with a flexible screen-design experience. The maker chooses screens, controls, layout, and behavior, using supported data connections and **Power Fx** formulas.

1. Identify the focused task, such as reviewing a technician's assigned work.
2. Sketch the controls the person needs: a list, a detail area, an input, or an action.
3. Identify the source of the business information.
4. Consider validation, errors, accessibility, and behavior on the intended devices.

A canvas app can connect to Dataverse, SharePoint, or other supported sources. It does not have to use Dataverse, and displaying data on a screen does not make the screen its permanent storage location.

This flexibility also creates design responsibilities. Responsive behavior, correct formulas, data-query limits, and meaningful failure feedback need to be designed and tested; a tailored screen is not automatically a complete business solution.

**Expected result:** explain the screen/task-led approach without confusing the app interface with its data source. Detailed Power Fx and app-building procedures come later.

**Microsoft Learn:** [Canvas app overview](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started).

#### Step 4 - Understand Power Pages websites

Power Pages is used to build and administer business websites, including experiences for external customers and partners.

Imagine Alex needs an approved browser-based site to submit a request or view an allowed status. The experience may include:

- Website pages and navigation.
- Forms or lists connected to Dataverse information.
- A configured sign-in experience where required.
- Appropriate web roles and table permissions controlling record access.

A website is not simply a model-driven app with a public link. Site access, user identity, record permissions, content, and licensing must be considered separately.

Anonymous access is a deliberate design/security decision, not a shortcut for avoiding permission configuration. This introductory part does not ask you to publish a site or expose any customer data.

**Expected result:** identify Power Pages as a website product and explain why an external request experience needs explicitly designed access controls.

**Microsoft Learn:** [Power Pages overview](https://learn.microsoft.com/en-us/power-pages/introduction); [Power Pages table permissions](https://learn.microsoft.com/en-us/power-pages/security/table-permissions).

#### Step 5 - Compare the three approaches

| Question | Model-driven app | Canvas app | Power Pages |
|---|---|---|---|
| What is it? | A Power Apps app type | A Power Apps app type | A separate Power Platform website product |
| What drives the design? | Dataverse data, relationships, and configured components | Screens, task flow, controls, and formulas | Website pages, user journeys, and site components |
| Where does business data come from? | Dataverse is required | Dataverse or other supported data sources | Dataverse-backed business experiences and supported site capabilities |
| What does the user typically see? | Forms, views, grids, and record navigation | A tailored app screen or sequence of screens | Browser-based website pages, forms, and lists |
| What is a common fit? | Record-rich employee processes | Focused or tailored business tasks | Customer/partner website interactions |
| What must be checked for access? | App access and Dataverse privileges | App sharing plus relevant data/connection permissions | Site identity, web roles, and table permissions |
| What still needs testing? | Components, process behavior, permissions, and supported devices | Formulas, data operations, queries, layout, permissions, and devices | Pages, forms, identity, record access, and browser behavior |

These are common fits, not absolute audience rules. Suitably configured/licensed Power Apps can support guest scenarios, and a business website is not defined only by whether its audience is internal or external.

**Expected result:** compare data, interface, task, and permissions together. Do not conclude "mobile means canvas" or "external automatically means public."

**Microsoft Learn:** [Power Apps app types](https://learn.microsoft.com/en-us/power-apps/powerapps-overview); [Power Pages overview](https://learn.microsoft.com/en-us/power-pages/introduction).

#### Step 6 - Follow one customer request through different experiences

| Person and task | Possible experience | Access that must be verified |
|---|---|---|
| An employee manages requests and related customer information | Model-driven service-request app | Relevant app and Dataverse record/action privileges |
| A technician completes a focused assigned-work task | A justified canvas app or existing suitable app experience | Assigned data, supported connection identity, and allowed updates |
| Alex submits or checks an allowed customer request | An approved Power Pages website | Site sign-in where required and the permitted customer-record scope |

These interfaces can use related Dataverse data when designed to do so. They do not automatically share identical permissions, and creating another interface does not require creating a duplicate customer database.

For each row, explain what should happen if the user tries to access an unrelated customer's record or make an unauthorized update.

**Expected result:** describe different user experiences over connected business information, with explicit allowed/denied boundaries rather than assumed access.

**Microsoft Learn:** [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships); [Power Pages table permissions](https://learn.microsoft.com/en-us/power-pages/security/table-permissions).

#### Step 7 - Choose the simplest experience and avoid mistakes

- **Mistake: Power Pages is the third Power Apps app type.** It is a separate website product.
- **Mistake: canvas always requires Dataverse.** It can use other supported data sources.
- **Mistake: model-driven apps cannot work on mobile.** They support appropriate mobile/browser experiences; test the intended use.
- **Mistake: hiding a button or column secures data.** Access must be enforced through the relevant platform/source controls.
- **Mistake: a new app gives every user the right license or permission.** Availability, entitlements, sharing, and data access still need checking.
- **Mistake: every project must build all three.** Reuse a suitable standard form/view or existing app before adding another surface.

Choose by the actual requirement. A standard model-driven form may already solve the technician's task; a canvas app is justified only if its tailored experience adds necessary value.

**Expected result:** explain both your chosen option and why you are not adding unnecessary apps or websites.

**Microsoft Learn:** [Canvas app and data sharing](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app); [Dataverse ownership and role access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

#### Step 8 - Complete the app-type decision exercise

Write a decision for each of these three fictional needs:

1. Employees must manage customers, requests, ownership, and related activities.
2. A technician needs a focused screen for an assigned task.
3. A customer needs an approved browser-based request-submission/status experience.

For each decision, record **six items**:

- Audience.
- Task.
- Required data source.
- Intended interface.
- Allowed/denied access to check.
- Chosen app/site approach and the reason.

Then explain one alternative you considered and why it is less suitable or unnecessary. Finish by stating the two Power Apps app types and the separate role of Power Pages.

**Expected result:** three reasoned decisions with all six fields, one alternative comparison, and correct terminology. This is not a requirement to build or publish all three experiences.

**Microsoft Learn:** [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction); [Power Apps app types](https://learn.microsoft.com/en-us/power-apps/powerapps-overview).

#### Official references for this part

- [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)
- [Canvas app overview](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started)
- [Power Pages overview](https://learn.microsoft.com/en-us/power-pages/introduction)
- [Power Pages table permissions](https://learn.microsoft.com/en-us/power-pages/security/table-permissions)
- [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction)
- [Power Apps app types](https://learn.microsoft.com/en-us/power-apps/powerapps-overview)
- [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Canvas app and data sharing](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app)
- [Dataverse ownership and role access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds)

**Practice goal:** produce three app/site decisions, each covering audience, task, data, interface, access, and justification, plus one explained alternative.

**Readiness check:** distinguish model-driven, canvas, and Power Pages accurately; explain their data/UI/access differences; and verify every decision-exercise item. No app creation, website publication, or environment changes are needed to pass.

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

#### Start here

The earlier parts explained CRM, platform responsibilities, and app types. This part helps you identify **which account, organization, environment, and application you are allowed to use**.

You can read the concepts without access, but the sign-in/inspection steps require an approved, available environment and appropriate entitlements. This walkthrough does not authorize creating environments, purchasing licenses, changing security, or working in production.

Sign in personally. Never share passwords, authentication codes, recovery codes, tokens, or session cookies with a helper.

#### Step 1 - Separate account, tenant, environment, and customer record

| Term | What it means here |
|---|---|
| Work or school account | The Microsoft identity used to sign in to the organization's services |
| Tenant | The organization's Microsoft Entra identity/service boundary under which environments are created |
| Environment | A workspace containing its own relevant apps, flows, connections, and optional Dataverse database |
| CRM account | A business customer record, such as Contoso Ltd; not your Microsoft sign-in identity |

One tenant can contain several environments. One environment can contain several applications; opening an app is not the same as selecting the tenant or creating a new database.

Write a simple description of the relationship: **"I sign in using an approved account, in the correct organization, to use a specified environment and application."**

**Expected result:** distinguish sign-in identity, organization boundary, working environment, and customer information.

**Microsoft Learn:** [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview).

#### Step 2 - Confirm the approved learning arrangement

Before opening a maker or admin experience, obtain the learning arrangement from the responsible administrator, sponsor, or environment owner:

1. Which account and tenant should you use?
2. Which environment name and identifier/URL belong to the learning task?
3. What is its purpose and who owns/supports it?
4. Which application and synthetic sample data are available?
5. Which actions are approved now, and which require a separate request?

For Stage 1, the practical goal is safe inspection, not table creation, security changes, automation, or production work. Do not use the default environment or a production app merely because it is the only one you can see.

If no suitable environment is available, record the access task as **Blocked** and request an approved arrangement. Reading concepts can continue, but it does not complete the environment-dependent readiness check.

**Expected result:** identify a specific approved learning target and responsible owner, rather than guessing which environment is safe.

**Microsoft Learn:** [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview); [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction).

#### Step 3 - Understand environment purposes and current setup limits

| Environment type | Typical purpose | Learning caution |
|---|---|---|
| Production | Real business workloads | Not the default place to experiment or change configuration |
| Sandbox | Nonproduction development and testing | Still needs explicit access, synthetic data, and approved actions |
| Developer | Development/test use under the applicable plan and policies | Check current managed-environment, licensing, and provisioning requirements |
| Trial | Temporary evaluation | Check expiry, product availability, limits, and what happens to the work |
| Default | A tenant's shared default workspace | Do not assume it is private, dedicated to training, or appropriate for every task |

**Managed Environments** describes governance capabilities; it is not simply another word for production or a guarantee that a workspace is suitable for this lesson.

**Current setup note, checked 2026-11-27:** Microsoft states that, from **November 15, 2026**, Developer Plan signup no longer automatically creates a developer environment, and new unmanaged developer environments cannot be created. Unmanaged developer environments are deprecated. Ask the administrator about an approved managed developer environment or another appropriate development/test environment.

The current guidance also states that Developer Plan use rights do not cover running assets in a managed developer environment without the required premium licensing. Do not convert an environment, enable paid capabilities, or change tenant policies just to follow an older tutorial.

**Expected result:** explain the selected environment's actual type and purpose, and use current guidance instead of assuming a free signup supplies every learning capability.

**Microsoft Learn:** [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview); [Current Developer Plan guidance](https://learn.microsoft.com/en-us/power-platform/developer/plan).

#### Step 4 - Sign in safely with the correct identity

If your arrangement includes maker access, use the official [Power Apps maker portal](https://make.powerapps.com). If you are an application user only, use the approved application link supplied by the owner instead of trying to obtain maker/admin access.

1. Sign in using the approved work/school account.
2. Complete your organization's authentication requirements personally.
3. Check the displayed account and organization/tenant context.
4. If the wrong account or tenant is selected, use the supported account/organization switching experience or sign out and sign back in as appropriate.
5. If sign-in or organizational access is denied, stop and contact the responsible owner/IT team.

Do not create a new tenant, bypass an organizational policy, or supply authentication codes to another person as a workaround.

**Expected result:** confirm the intended identity and organization without exposing credentials or weakening access controls.

**Microsoft Learn:** [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation).

#### Step 5 - Select and verify the environment

In the maker experience, use the environment selector to choose the approved environment by name. Labels and placement can vary with the interface; confirm the environment rather than relying only on an old screenshot.

1. Match the selected environment name to the approved arrangement.
2. Verify its identifier/URL and purpose using the available environment details or confirmation from the owner.
3. Check that the relevant app belongs to the intended environment.
4. Keep development/test and production contexts separate; a similar app name is not enough.
5. If the environment is missing, disabled, or ambiguous, stop rather than choosing another workspace.

Authorized administrators can inspect environment information through the [Power Platform admin center](https://admin.powerplatform.microsoft.com), including its **Manage** area. Ordinary learners do not need an admin role merely to satisfy this part.

**Expected result:** know where you are working and verify the target before any later configuration action.

**Microsoft Learn:** [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview); [Power Platform admin center](https://learn.microsoft.com/en-us/power-platform/admin/admin-documentation).

#### Step 6 - Verify Dataverse and the required application

An environment can have zero or one Dataverse database. An environment's existence does not prove Dataverse or the relevant Dynamics application is available.

1. Confirm Dataverse availability through information you are authorized to inspect, or ask the environment owner.
2. Find the approved application in the permitted app experience/list, or use its supplied link.
3. Open the app and confirm it is the expected learning application and environment.
4. Inspect only approved sample information; do not create or modify records unless that action is separately authorized.
5. Record missing product, data, or app access instead of provisioning a database or installing an application yourself.

A Power Apps development arrangement does not automatically provide installed Dynamics 365 Sales, Customer Service, or Field Service capabilities. Product-specific lessons need the relevant application and entitlements.

**Expected result:** verify the data/application capabilities needed for the upcoming lesson, with explicit unresolved issues if anything is missing.

**Microsoft Learn:** [Current Developer Plan guidance](https://learn.microsoft.com/en-us/power-platform/developer/plan); [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview).

#### Step 7 - Separate licensing from permissions and troubleshoot safely

| Check | What it answers |
|---|---|
| Product entitlement/licensing | Is this use of the product/capability covered by the approved arrangement? |
| Application access | Can this user open the particular app? |
| Dataverse privileges and access | Which tables, records, columns, and actions can this user access? |
| Maker/customizer/admin permissions | Which configuration or administrative actions are permitted? |

Environment Maker or Environment Admin access does not, by itself, mean automatic access to an existing Dataverse database. Different experiences and actions may need separate permissions.

| Symptom | Checks to request or perform within your access |
|---|---|
| Cannot sign in | Correct identity/tenant, authentication requirements, account status, and organizational policy |
| Expected environment is absent | Correct tenant, environment availability, membership/access, and owner confirmation |
| Expected app is absent | Correct environment, installed/available product, and assigned app access |
| App opens but records are denied | Relevant Dataverse privileges, record access, ownership/sharing, and column restrictions |
| Maker data/configuration features are unavailable | Dataverse availability and the required maker/customizer permissions |
| Developer Plan signup did not create an environment | Current provisioning rules from Step 3; request an approved environment instead of repeating signup |

Record the symptom and a sanitized error description for the owner. Do not copy authentication tokens or expose customer data in screenshots/logs, and do not solve every issue by requesting blanket administrator privileges.

**Expected result:** classify an access problem accurately and identify who can resolve it without silently treating denied or missing access as success.

**Microsoft Learn:** [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview).

#### Step 8 - Produce the environment-readiness record

Create a short local observation record with **eight items**:

1. Approved account and tenant context.
2. Environment name, identifier/URL, and actual type.
3. Learning purpose and responsible owner/support contact.
4. Confirmed Dataverse availability.
5. Required application name/link and observed availability.
6. Licensing/entitlement and permission checks relevant to the current task.
7. Allowed actions and actions that must not be performed without further approval.
8. **Ready** or **Blocked**, with unresolved issues and their responsible owner.

Use synthetic/sample information only. Keep identifiers local where appropriate and share redacted summaries, not secrets or customer records.

**Expected result:** an evidence-based readiness decision. Missing environment, application, licensing, or permissions remains Blocked until resolved; it is not a reason to create production resources or broaden privileges.

**Microsoft Learn:** [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview); [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

#### Official references for this part

- [Power Platform environments and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview)
- [Current Power Apps Developer Plan guidance](https://learn.microsoft.com/en-us/power-platform/developer/plan)
- [Power Platform admin center overview](https://learn.microsoft.com/en-us/power-platform/admin/admin-documentation)
- [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction)
- [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation)
- [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)
- [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)

**Practice goal:** identify and inspect the approved environment/application, then complete the eight-item readiness record with a clear Ready or Blocked outcome.

**Readiness check:** verify identity/tenant, environment type/purpose, Dataverse, app availability, entitlements, and allowed actions. Keep unresolved access explicitly Blocked; do not share secrets, change security, provision resources, or work in production to make the check pass.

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

#### Start here

Dataverse is the managed business-data platform used in this CRM learning path. It stores business information and the definitions, relationships, security, and supported logic that help applications work with that information.

This part is about understanding, not creating a database or configuring tables. Use the fictional examples below; inspect an existing sample only if your Part 04 arrangement permits it. Detailed data components come in Part 06.

#### Step 1 - Understand the problem Dataverse helps solve

Return to Contoso's customer and service-request story. The application needs more than a place to display a customer's name:

1. Store the customer, contact, and request information consistently.
2. Define what each kind of information contains.
3. Connect related information without inventing a separate customer for every request.
4. Control which users and processes can read or change it.
5. Support appropriate validation and business behavior.

Dataverse supplies platform capabilities for these needs. It is not the app's form, a private spreadsheet, or simply an unrestricted SQL database for learners to administer directly.

**Expected result:** explain Dataverse as a managed business-data platform, including structure, relationships, security, and supported logic.

**Microsoft Learn:** [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro).

#### Step 2 - Recognize the basic building blocks

| Building block | Meaning | Fictional example |
|---|---|---|
| Table | A defined kind of business information | Customer or Service Request |
| Column | An attribute of that kind of information | Request title or Priority |
| Record or row | One individual entry and its values | One request about a device issue |
| Relationship | A defined connection between tables | Requests relate to a customer |
| Metadata | Definitions describing the structure or behavior | A Priority column's type and allowed choices |

The table is not one customer's entry; the column is not the value currently stored in it; and the record is not the whole application.

Dataverse has standard tables, and an approved solution can add custom ones where needed. The sample Service Request is a learning design, not a promise that every environment already contains that table or a licensed Customer Service case-management app.

**Expected result:** identify the kind of information, an attribute, one entry, and a relationship without making configuration changes.

**Microsoft Learn:** [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro).

#### Step 3 - Separate business data from metadata

Consider a fictional request linked to the customer record displayed as Contoso Ltd:

| Item | Classification | Why |
|---|---|---|
| The stored title "Device startup issue" | Data | It is a value on this individual request |
| This request's current priority High | Data | It is the value selected for this request |
| This request's reference to the Contoso customer record | Data | It identifies the related customer for this request |
| The permitted Priority choices Low, Normal, and High | Metadata | They define the allowed options |
| The Priority column being a Choice column | Metadata | It defines the column's structure/type |
| The defined request-to-customer relationship | Metadata | It defines how those kinds of records can be linked |

Changing a request's priority changes **data**. Redesigning the Priority column or its choices changes **metadata/configuration** and can affect more than one record. This lesson does not authorize either change.

**Expected result:** classify the three stored values/references as data and the three structural definitions as metadata, with a reason for each.

**Microsoft Learn:** [Table names, keys, and metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/entity-metadata); [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields).

#### Step 4 - Follow related records rather than repeated names

Imagine one customer record for Contoso and two related requests:

- Request A: Device startup issue.
- Request B: Delivery follow-up.
- Both reference the same Contoso customer record.

The labels A and B are teaching labels, not examples of Dataverse's technical record-identifier format. The important point is that each record has its own identity, and a customer lookup references a record rather than merely repeating its display name.

1. Identify the customer record.
2. Identify each separate request.
3. Explain the connection from each request to the customer.
4. Describe why the customer's name alone should not be treated as a unique identifier.

**Expected result:** explain one customer with multiple related requests without making duplicate customer records the default design.

**Microsoft Learn:** [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships).

#### Step 5 - Understand security, logic, and auditing

- **Security:** roles, privileges, ownership, teams, sharing, and relevant column protections help determine access. Different users can have different allowed records or actions.
- **Combined privileges:** access can come from more than one role or team; do not assume an additional restrictive-looking role removes access granted elsewhere.
- **Logic and validation:** supported platform/configuration/code mechanisms can enforce appropriate behavior. Not every form action or business rule applies through every entry point; scope and enforcement must be tested.
- **Auditing:** available audit capabilities need appropriate configuration, privileges, and retention decisions. Do not assume every interaction is automatically captured in a complete audit log.
- **Governance:** managed storage does not eliminate environment, capacity, privacy, identity, or operational responsibilities.

Hiding a column on a form is a presentation choice, not proof that the underlying value is secured. The security/configuration lessons teach how to implement and verify the appropriate controls; this part only identifies their purpose.

**Expected result:** explain why sharing one data platform does not mean unrestricted access or automatically correct validation.

**Microsoft Learn:** [Dataverse ownership and role access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds); [Dataverse column security](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security); [Business rules and scope](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule); [Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing).

#### Step 6 - Distinguish Dataverse from the components around it

| Component | What it does | What it is not |
|---|---|---|
| Dataverse | Stores/manages business data and its platform definitions/services | The application's screen |
| Form | Presents an individual record and supported user interactions | A separate customer database |
| Application | Organizes the working experience and relevant components | Proof that every user can access every record |
| Cloud flow | Performs configured automation through permitted connections/actions | The permanent form or data model |
| Solution | Packages apps/configuration/customization components for lifecycle management | A general backup of customer records |
| Spreadsheet or report | Presents, analyses, or exchanges data in an appropriate scenario | Automatic inheritance of every app's data-access restriction |

An authorized app interaction may update a Dataverse record, and another interface can use the same underlying information. What a user sees still depends on access, filters, refresh, and the selected data connection.

**Expected result:** explain where business data lives, what displays it, what acts on it, and what packages the configuration.

**Microsoft Learn:** [Solutions and component packaging](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview); [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation).

#### Step 7 - Correct common beginner assumptions

- **Mistake: a new form creates a new database.** A form defines how information is presented; it does not make an independent copy of every record.
- **Mistake: a solution export backs up all customer data.** Component packaging and data migration/backup are different responsibilities.
- **Mistake: the same display name means the same record.** Record identity and relationships matter.
- **Mistake: maker or app access gives all data access.** Permissions for records and operations still need verification.
- **Mistake: Dataverse installs every Dynamics application.** A data platform and licensed product capabilities are different.
- **Mistake: older terms describe a different system.** Entity/table, attribute/column, and record/row terminology can refer to the same underlying concepts; some APIs retain older names.

Use supported application and developer interfaces when appropriate. Do not create a database, change columns, grant roles, or assume direct database-administration rights to complete this concept exercise.

**Expected result:** recognize the platform/component boundaries before attempting later configuration or development.

**Microsoft Learn:** [Table names, keys, and metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/entity-metadata); [Dataverse ownership and role access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

#### Step 8 - Complete the Dataverse understanding exercise

Create a short fictional worksheet with **four outputs**:

1. **Six classifications:** classify all six items from Step 3 as data or metadata and explain each answer.
2. **One relationship explanation:** describe one Contoso customer record linked to two separate requests, without relying only on the customer's display name.
3. **Four component distinctions:** explain Dataverse, a form, an application, and a solution in your own words.
4. **One access consideration:** describe why two users or interfaces might not have identical access to the same underlying information.

If approved sample access is available, use read-only observations to support the explanation. If it is not, use the fictional example; do not treat this worksheet as evidence that missing Part 04 environment access has been resolved.

**Expected result:** a complete four-output worksheet showing the difference between stored values, definitions, relationships, presentation, and access. No table creation, data edits, security changes, or automation is required.

**Microsoft Learn:** [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro); [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships).

#### Official references for this part

- [Dataverse introduction and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro)
- [Dataverse role and ownership-based access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds)
- [Solutions and component packaging](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview)
- [Table names, keys, and metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/entity-metadata)
- [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields)
- [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Dataverse column security](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security)
- [Business rules and scope](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule)
- [Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing)
- [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation)

**Practice goal:** produce six data/metadata classifications, a related-record explanation, four component distinctions, and one access consideration using fictional or approved read-only sample information.

**Readiness check:** explain Dataverse's purpose, distinguish data from metadata, identify record relationships, and verify all four worksheet outputs. Do not confuse conceptual understanding with provisioned access or perform configuration changes to pass this part.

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

#### Start here

Part 05 explained Dataverse as a platform. This part explains **how business information is organized inside it**, so that a table, column, value, record, and relationship do not become interchangeable terms.

Use a fictional worksheet. You are not creating tables, changing column types, importing data, or configuring relationships yet. Later data-modeling lessons cover those procedures with approved environment access.

#### Step 1 - Turn the business story into kinds of information

Return to Contoso's customer/request scenario and identify:

1. **Customer organization:** Contoso Ltd.
2. **Customer person:** Alex Taylor.
3. **Business work:** a service request about a device issue.

These represent different kinds of information. In an appropriate Dataverse design, existing Account and Contact tables may cover the customer concepts; the request design depends on the selected application and requirements.

Do not automatically create a new table for every sentence or replace useful standard tables. A fictional custom Service Request design is not a claim that every environment already contains that table or licensed case-management features.

**Expected result:** identify customer, contact, and request information separately before deciding how to model them.

**Microsoft Learn:** [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro); [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction).

#### Step 2 - Separate table, column, record, and value

| Item | What it represents |
|---|---|
| Contact table | The defined kind of information for people |
| Email column | An attribute that a contact record can contain |
| Alex Taylor's contact record | One individual person's entry |
| The email value on that record | The actual information stored for that entry |
| Service Request table | The proposed kind of information for requests |
| One device-issue request | An individual request record, not the whole table |

A table definition tells you what attributes are available; a record holds one entry's values. Two records can have different values in the same columns.

Explain why adding another request does not mean adding another table, and why changing one request's title does not redefine its Title column.

**Expected result:** identify a table, a column, an individual record, and a stored value using a concrete example.

**Microsoft Learn:** [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro).

#### Step 3 - Choose a data type that matches the meaning

| Information | Suitable introductory type | Why |
|---|---|---|
| Request title | Text | A short readable description |
| Detailed description | Multiline text | Longer explanatory content |
| Number of devices | Whole number | A count rather than a fractional quantity |
| Estimated hours | Decimal number | Work estimates may include fractions |
| Estimated cost | Currency | A monetary amount with relevant currency behavior |
| Follow-up date/time | Date and time | A scheduled point whose date/time behavior and time zone need checking |
| On-site visit needed | Yes/No | A defined two-option answer |
| Priority | Choice | One value from a defined list |
| Customer reference | Lookup | A reference to an existing related record |
| Supporting document | File | A supported file value, not just text containing a filename |

The data type is part of the column definition; the selected or entered value belongs to a record. Defaults, required-value settings, formats, and validation also need appropriate design.

Do not assume a display format alone solves date/time behavior, that every number should be currency, or that marking a field required on a form enforces the same rule through every entry point. Actual configuration and tests come later.

**Expected result:** justify a type for each kind of information instead of using text for everything.

**Microsoft Learn:** [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields); [Date/time behavior and format](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field).

#### Step 4 - Distinguish choices from lookups

| Component | What the user selects | Example |
|---|---|---|
| Choice | One defined option | Priority: Low, Normal, or High |
| Choices | Multiple defined options, where the requirement justifies them | Several applicable options from a fixed list |
| Lookup | A related record | The existing Contoso account record |

A priority is not normally another customer record. A customer lookup is not simply a text box repeating the customer's name.

Use a related table when the referenced item has its own business information or relationships. A fixed list of simple options and a collection of business records solve different needs.

Some platform lookup types can reference more than one table type; inspect the actual definition rather than assuming every field named Customer targets a custom Customer table. In this worksheet, the customer reference points to an account record.

**Expected result:** explain why Priority is a choice and the customer reference is a lookup, and recognize that Choices is different from a single Choice.

**Microsoft Learn:** [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields); [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships).

#### Step 5 - Read relationships from both sides

| Perspective | Meaning | Fictional example |
|---|---|---|
| One-to-many (1:N) | One record can relate to many records | One account has several requests |
| Many-to-one (N:1) | Each referencing record points to one related record | Each request's customer lookup points to its account |
| Many-to-many (N:N) | Records can have multiple peer associations in both directions | A request can have several tags, and a tag can describe several requests |

The many-to-one view is the referencing side of the same one-to-many relationship, not a separate unrelated connection.

1. Identify the referenced customer record.
2. Identify the separate request records.
3. Describe the lookup from a request to its customer.
4. Explain a many-to-many example without confusing it with selecting several options in a Choices column.

Relationship behavior, including cascading actions, needs deliberate configuration. Do not infer deletion, assignment, or permission behavior just because records are related.

**Expected result:** explain one account with multiple requests, the corresponding request lookup, and a distinct many-to-many scenario.

**Microsoft Learn:** [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships).

#### Step 6 - Separate readable names from technical identity

| Name or identifier | Purpose | Standard Account example |
|---|---|---|
| Display name | A friendly, potentially localized label for people | Account |
| Schema name | The component's schema identifier | `Account` |
| Logical name | The identifier used by relevant platform APIs | `account` |
| Entity set name | The collection name used by the Dataverse Web API | `accounts` |
| Primary name value | Helps a user recognize an individual record | Contoso Ltd |
| Record identifier | Distinguishes that individual entry | The record's unique identifier, not the text Contoso Ltd |

The example names do not mean you should derive every API collection name by pluralizing a label. Inspect the actual definitions when development begins.

A primary name is not necessarily unique. Two accounts can have the same displayed name while remaining separate records with different identifiers. Custom component names use the intended solution publisher's conventions; creating a publisher belongs to the solution lessons.

Alternate keys and duplicate-detection approaches serve defined business needs, but do not automatically make every name unique or eliminate every duplicate. Their configuration and verification come later.

**Expected result:** distinguish display, schema/logical, collection, primary-name, and record-identity purposes without guessing identifiers from visible labels.

**Microsoft Learn:** [Table names, keys, and metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/entity-metadata); [Alternate keys](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records).

#### Step 7 - Check candidate data and avoid unsafe assumptions

Before entering or importing information in a later approved lab, review candidate values:

| Candidate problem | Why it needs attention |
|---|---|
| Priority is Extreme, but allowed choices are Low/Normal/High | The value does not match the defined options |
| Number of devices is 2.5 | A count designed as a whole number does not accept fractional meaning |
| Customer text matches two accounts named Contoso Ltd | The intended related record is ambiguous; the display name is not enough |
| Follow-up is written only as "next Friday" | The intended date, time, and context are unresolved |
| Request title is missing although the design requires it | The business requirement and its actual enforcement need checking |

Ownership and status also need context. Not every table has the same ownership model; an owner value does not by itself prove that only the owner can access the record. Status and Status Reason are related platform concepts, not interchangeable with a custom Priority choice.

Use approved synthetic data. Do not change a column type, clear records, modify cascading behavior, or grant broader access to make a bad sample fit.

**Expected result:** identify invalid or ambiguous candidate data and the checks required, without pretending those values were accepted into Dataverse.

**Microsoft Learn:** [Duplicate-detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean); [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields); [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

#### Step 8 - Complete the data-component worksheet

Produce **four outputs**:

1. **Information inventory:** identify account/customer, contact, and request information, noting any standard-table reuse or hypothetical custom-table assumption.
2. **Data dictionary:** propose at least six columns, each with its label, type, sample value/reference, and validation consideration. Include a text value, a count, a choice, a lookup, and a date/time example.
3. **Related-record sketch:** show two separate requests related to one customer/contact, label the 1:N/N:1 perspectives, and describe one separate N:N example.
4. **Quality and identity checks:** explain two invalid/ambiguous candidate inputs and why a primary/displayed name does not replace the record identifier.

This is a worksheet, not a table-creation or import task. If approved read-only metadata is available, compare the design with actual definitions without changing them.

**Expected result:** four complete outputs showing table/column/record distinctions, appropriate types, relationship meaning, and data-quality/identity awareness.

**Microsoft Learn:** [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields); [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships).

#### Official references for this part

- [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields)
- [Table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Table names, keys, and metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/entity-metadata)
- [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro)
- [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction)
- [Date/time behavior and format](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field)
- [Alternate keys](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records)
- [Duplicate-detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean)
- [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)

**Practice goal:** complete the four-output worksheet with at least six proposed columns, two related requests, a distinct many-to-many example, and two explained quality checks.

**Readiness check:** distinguish tables/columns/records/values, justify types and Choice/Choices/Lookup use, explain relationship perspectives, and separate readable names from identifiers. Verify every worksheet item without creating tables or changing data/security.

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

**Prerequisites:** Parts 01-06 and access to a model-driven application.

**Planned topics:**

- **Data fundamentals:** what tables, columns, records, relationships, and lookups mean.
- **Application fundamentals:** how forms, views, grids, navigation, commands, charts, and dashboards present shared data.
- Navigation, record creation, editing, deactivation, and status changes.
- Search, filtering, sorting, and views.
- Accounts, contacts, lookups, and related records.
- Activities, timelines, notes, and attachments.
- Ownership, assignment, permission errors, and everyday user responsibilities.
- **Same-record walkthrough:** inspect one sample service request on its form, locate it in an Open Requests view, and inspect related records through a subgrid or timeline.
- **Form / view comparison:** a form presents one record; a view selects records and columns for a list. They use the same underlying data rather than independent copies.
- **Security awareness:** hiding a column on a form is not a security rule, and different users may have different access to the same underlying records.
- **Understanding check:** identify the interface component and the data component separately when navigating the sample app.

#### Start here

The earlier parts explained the business, platform, and data. This part shows how a person **finds and works with information through a model-driven application**.

Use the approved application and synthetic sample records from Part 04. The default walkthrough is read-only inspection. Learn what create/edit/assign/status commands mean, but perform writes only when the owner has explicitly approved the action and sample data.

If application or record access is missing, record the issue as Blocked and request help. Do not customize the app, create tables, change security, or use production records to complete this beginner inspection.

#### Step 1 - Recognize the application components

| Component | What it helps the user do |
|---|---|
| App navigation | Move between the app's areas, pages, tables, and dashboards |
| View | Define a list of records, displayed columns, and filters |
| Grid | Display the record list and supported list interactions |
| Form | Work with an individual record |
| Lookup or quick-view experience | Reference or display related-record information |
| Subgrid | Show a record list within another record's form |
| Timeline | Present configured notes, posts, and activities associated with a record |
| Command bar | Offer supported actions for the current list or record |
| Chart or dashboard | Present configured visual summaries and work information |

These are interface components. The table, column, record, and relationship concepts from Part 06 describe the underlying information.

**Expected result:** distinguish what presents the information from the data it presents.

**Microsoft Learn:** [Application-component glossary](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-glossary).

#### Step 2 - Open the correct app and find the relevant page

1. Open the approved app link or select the assigned application.
2. Confirm the app name, account, and environment against the Part 04 arrangement.
3. Use the app's navigation to find the relevant table/page, such as Accounts, Contacts, or the available request/case area.
4. Note which areas/pages are present; app configuration and permissions affect what is available.
5. If the expected page is absent, verify the target and ask the owner rather than editing navigation.

The same Dataverse table can appear in more than one app or area. Switching applications does not automatically create another copy of its records.

**Expected result:** reach the intended page in the approved app and explain how app navigation differs from changing environment or creating a table.

**Microsoft Learn:** [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation).

#### Step 3 - Inspect a view and its grid

Find an approved sample customer or request through an available view:

1. Record the selected view's name and the kind of records it shows.
2. Identify three displayed columns.
3. Use a permitted temporary search, filter, or sort to locate the sample.
4. Observe how the list changes without assuming the underlying records were created or deleted.
5. Clear temporary filtering when needed and find the record again.

An Open Requests view is an example, not a promise that every app has that exact name. Use the configured equivalent and do not create or save a public view just to match the tutorial.

If the list is empty, consider filtering, record access, available data, and whether you are in the correct app/environment. An empty list is not evidence that all records were deleted.

**Expected result:** explain a view's selection/columns and a grid's display, and find the sample through permitted list interactions.

**Microsoft Learn:** [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation).

#### Step 4 - Open the same record on its form

Select the sample record's supported link to open its form.

1. Identify the record's readable name and enough approved information to recognize the same entry later.
2. Inspect available tabs, sections, fields/controls, and notifications.
3. Identify the customer/contact lookup or other relevant related information.
4. Notice required/read-only indicators where present, without trying to unlock or edit fields.
5. Return to the view and confirm that you are looking at the same record.

The form presents an individual record; the view lists records. They are not separate databases. Different forms may display different columns while using the same underlying record.

**Expected result:** trace one record between its form and view and separate the displayed interface from the stored values.

**Microsoft Learn:** [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation).

#### Step 5 - Inspect lookups and related-record experiences

Use an available permitted relationship in the sample app:

- **Lookup:** identify the related record being referenced, such as the customer account.
- **Quick view:** where configured, inspect selected information from a related record.
- **Subgrid:** identify which kind of records the embedded list displays and how they relate to the current record.
- **Related navigation:** where available, open a permitted related-record list using the app's supported navigation.

Not every form includes every component. Note unavailable features and use the agreed sample app; do not add subgrids, controls, or relationships during this inspection.

Related-record navigation still respects access. If a link opens an access-denied message, record the issue; do not assume the relationship grants permission or ask for unrestricted administrator access.

**Expected result:** identify a real relationship and its presentation component rather than treating all visible information as copied text on one form.

**Microsoft Learn:** [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships); [Application-component glossary](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-glossary).

#### Step 6 - Read activities, notes, and the timeline

Inspect an existing permitted activity or note associated with the sample record, if that experience is configured.

1. Identify the item type, such as a task, phone call, email, appointment, or note.
2. Identify who was involved, when it happened, and what business work it describes.
3. Distinguish that history item from the request's current status and next action.
4. Note any configured timeline filters or visibility limitations.
5. Keep attachments and customer information within the approved learning scope.

A timeline displays configured information; it is not proof of a complete audit history or every customer interaction. Different users/configurations may show different items.

Do not send emails, create activities, add attachments, or post notes merely to make the timeline look like an example.

**Expected result:** explain a permitted history item and how it helps another employee understand the customer work.

**Microsoft Learn:** [Timeline and activities](https://learn.microsoft.com/en-us/power-apps/user/add-activities).

#### Step 7 - Understand commands, ownership, and status before acting

| Operation | What it can do | Inspection boundary |
|---|---|---|
| Create or New | Add a record | Do not create data without approved write practice |
| Edit or Save | Update record information | Changes may be saved explicitly or by configured autosave |
| Assign | Change ownership | Requires appropriate permissions and can affect access/work |
| Activate or Deactivate | Change an applicable record's active state | Not the same as deleting the record |
| Resolve or Close | Perform an application-specific lifecycle action | Availability and effect depend on the app/table/process |
| Delete | Remove data | Not part of this inspection |
| Export | Copy information into another file or system | Needs separate approval and data-handling consideration |

A visible command is not proof that every operation is authorized or appropriate. Observe its meaning without executing it to test your rights.

Owner, Status, and Status Reason describe different things, and their behavior depends on the table/application. The owner is not necessarily the only person with access; security roles, teams, sharing, and other controls also matter.

**Optional approved write practice:** if the owner explicitly authorizes a synthetic record workflow, agree the values and allowed actions first, create/edit through supported UI, verify the saved record and relationships, and find it again. Assignment, lifecycle changes, deletion, exports, and external communication need their own approval when not already in scope. Otherwise keep this walkthrough read-only.

**Expected result:** explain basic record operations, ownership, and status without causing unapproved writes or treating form visibility as security.

**Microsoft Learn:** [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation); [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

#### Step 8 - Complete the application-component observation log

Produce **six observations**:

1. Approved app name, environment context, and the page/table visited.
2. View name, three displayed columns, and a permitted search/filter/sort observation.
3. The same sample record identified on its form and in the view.
4. One lookup/related record and the interface component used to inspect it.
5. One available activity/note or related-history observation; record configuration/access limitations if the agreed sample does not expose a timeline.
6. Observed ownership/status information, one command's meaning, allowed/prohibited actions, and any unresolved access issue.

Use synthetic information and redacted identifiers where appropriate. A missing core app/record permission remains Blocked; an optional component's absence should be documented, not fixed by unapproved customization.

Explain how tables, columns, records, and relationships differ from forms, views, grids, navigation, and timeline controls.

**Expected result:** a complete six-observation log showing that you can navigate and explain the sample without making unapproved changes. Any separately approved write exercise must record what changed and how the saved result was verified.

**Microsoft Learn:** [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation); [Timeline and activities](https://learn.microsoft.com/en-us/power-apps/user/add-activities).

#### Official references for this part

- [Model-driven app navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation)
- [Model-driven application-component glossary](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-glossary)
- [Timeline and activity overview](https://learn.microsoft.com/en-us/power-apps/user/add-activities)
- [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)

**Practice goal:** inspect the approved app and complete the six-observation log; perform a synthetic write workflow only when explicitly authorized and verify its saved result.

**Readiness check:** navigate to the same record through form/view/related experiences, distinguish UI components from data, explain history/ownership/status and commands, and account for every observation/access issue. Do not change configuration, security, production data, or external communications to pass.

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

#### Start here

Stage 1 explained the platform and safe inspection. This part begins the configuration foundation: organize the project in an **approved unmanaged learning solution** with the correct publisher before creating substantial customizations.

Actual publisher/solution creation needs the approved environment, entitlements, and maker/customizer permissions. Stage 1 read access is not automatically permission to configure. If those prerequisites are missing, record the practical work as Blocked; do not switch to production or grant yourself broad administrator access.

The values below are fictional teaching examples. Reuse the organization's approved publisher and naming conventions when provided. This guide does not mean environment changes have already been performed.

#### Step 1 - Confirm the target and customization permission

1. Recheck the account, tenant, environment name/identifier, and purpose recorded in Part 04.
2. Confirm that this is the approved development/learning target, not production or an unrelated shared workspace.
3. Confirm the appropriate solution/publisher permissions with the responsible owner.
4. Agree which objects you may create or add, and whether any publishing action is in scope.
5. Keep synthetic business data separate from the configuration inventory.

A solution is not an isolation or security boundary within an environment. Several makers can affect shared components; the named container does not make every change harmless.

**Expected result:** an identified learning target and explicit customization scope, or a recorded Blocked prerequisite.

**Microsoft Learn:** [Environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview); [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

#### Step 2 - Understand the solution container

| Component | Why it may belong in a solution |
|---|---|
| Table/column definitions | Package the approved data-model configuration |
| Model-driven app | Include the application definition and relevant components |
| Forms and views | Include the configured record/list experiences |
| Solution-aware flows | Include automation definitions and relevant references |
| Supported code components | Include justified web resources, plug-ins, or other extensions when those modules are reached |

The solution primarily organizes and transports **components/configuration**, not the customer-record dataset. Creating the container does not create every planned table, app, or flow automatically.

Some standard components already exist in the environment. The project should include what it changes or requires, not every object merely because it is available.

**Expected result:** explain what the project solution contains and why it is different from a database, security role, or backup of business records.

**Microsoft Learn:** [Solutions and component packaging](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview); [Solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

#### Step 3 - Choose or create the approved publisher

First check whether the organization already has a publisher you should reuse. If a new learning publisher is explicitly authorized, the maker experience provides **New publisher** when creating a solution.

| Field | Teaching example | What to verify |
|---|---|---|
| Display Name | Learning Publisher | A recognizable label following the owner's convention |
| Name | `learningpublisher` | The intended unique publisher name |
| Prefix | `learn` | An approved prefix chosen before creating custom components |
| Choice value prefix | The generated value in the form | Record the value; do not invent or override it without a requirement |
| Description | Publisher for approved learning exercises | Explain purpose and ownership |

1. Select the approved publisher, or open **New publisher** only within the authorized scope.
2. Check names and prefix before saving.
3. Save the publisher and verify it is available for the intended solution.

The prefix helps avoid component-name collisions; it is not the record owner or a security permission. Later changing a publisher prefix does not retroactively rename existing components.

**Expected result:** identify the approved publisher and actual prefix, with saved/verified information rather than an assumed default.

**Microsoft Learn:** [Create a solution and publisher](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Publisher concepts and prefixes](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

#### Step 4 - Create the named unmanaged learning solution

In the approved maker experience:

1. Open **Solutions**; if it is not in the side navigation, use the available **More** navigation.
2. Select **New solution**.
3. Review the fields below using the approved values.
4. Save/create using the action presented by the current interface.
5. Find and reopen the solution to verify its details.

| Field | Teaching example | Important distinction |
|---|---|---|
| Display Name | Customer Onboarding and Service Requests | A readable label |
| Name | `CustomerOnboardingServiceRequests` | The unique solution name; choose it before the first save |
| Publisher | Approved Learning Publisher or organizational equivalent | Do not accidentally use an unrelated/default publisher |
| Version | `1.0.0.0` | Use four numeric parts: major.minor.build.revision |
| Description | Learning solution for customer onboarding and service-request exercises | Explain the business purpose |

A solution's unique name supports letters, numbers, and underscores and cannot be changed after saving. Do not use the reserved `_upgrade` term in the solution name.

Work inside this solution for later customizations. A preferred-solution setting can affect where components are stored outside an explicit solution context, but changing that setting is not required here; follow the owner's policy rather than altering shared defaults.

**Expected result:** a saved, reopenable unmanaged project solution with the intended publisher, name, version, and description.

**Microsoft Learn:** [Create a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Solution version and lifecycle concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

#### Step 5 - Understand New, Add existing, and dependencies

| Action | Meaning | Boundary |
|---|---|---|
| New | Create a component in the current solution context | Follow the appropriate later lesson and approved scope |
| Add existing | Include an available component in the solution | This does not copy its business records or create another database |
| Remove from this solution | Remove its inclusion in the container | Not the same as deleting the object from the environment |
| Delete from this environment | Remove the actual object | Destructive; not part of this learning exercise |

For this part, the container can remain empty, or you may add a specifically approved existing component. Do not create tables or flows solely to make the inventory look complete.

Dependencies describe what another component needs. An app may require its tables/forms/views; a lookup depends on its target table; an automation may need relevant tables and connection references.

Inspect dependency information where available. When including a table, review which metadata and objects are selected rather than blindly selecting every available object. Actual packaging/deployment checks come in later modules.

**Expected result:** list the components actually included, distinguish New from Add existing, and identify any real dependencies without deleting or over-including unrelated objects.

**Microsoft Learn:** [Add and remove solution objects](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Solution-component dependency tracking](https://learn.microsoft.com/en-us/power-platform/alm/dependency-tracking-solution-components).

#### Step 6 - Separate saving, publishing, and exporting

| Operation | What it does | What it does not prove |
|---|---|---|
| Save | Persist the applicable definition or editor changes | That every changed component is already active for users |
| Publish | Promote applicable unpublished customizations to runtime use | That access, dependencies, or business behavior were tested |
| Export | Package solution components in the selected form | That the target environment is configured or that customer data was backed up |

Saving an empty project solution does not require **Publish all customizations**. Later component editors may require a publish step; use the correct supported action within the approved scope.

**Publish all customizations is environment-wide.** Even when opened from a solution, it can publish other pending work in that environment. Do not run it indiscriminately in a shared or production environment.

After an authorized publish, verify the actual runtime behavior rather than treating a success message as the entire test. This lesson does not ask you to export/import releases or activate flows.

**Expected result:** distinguish saved configuration, published runtime state, and packaged components, and identify when no publishing action is needed.

**Microsoft Learn:** [Saving and publishing customizations](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Solution lifecycle](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

#### Step 7 - Understand unmanaged, managed, and layer behavior

| Solution form | Introductory purpose | Caution |
|---|---|---|
| Unmanaged | Author/customize in the approved development environment | The container is not an undo boundary; unmanaged customizations share an active layer |
| Managed | Deliver supported solution releases to target environments | Do not directly alter/uninstall vendor components to follow this beginner exercise |

Layering helps determine which component configuration takes effect. Some component types use merge behavior and others use the top layer; do not assume one simple "last import wins" rule explains every component.

Deleting an unmanaged solution removes the container, not a reliable rollback of its customizations. Removing/uninstalling managed components can have dependency and data consequences. Neither is a default cleanup step here.

Keep a meaningful version and change description. Source control, managed exports, updates/upgrades, pipelines, and recovery planning are expanded in the delivery stage.

**Expected result:** explain why authoring containers, deployment packages, and active component layers differ, without performing destructive layer or solution operations.

**Microsoft Learn:** [Managed/unmanaged solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm); [Solution layers and merge behavior](https://learn.microsoft.com/en-us/power-platform/alm/solution-layers-alm).

#### Step 8 - Complete the solution-foundation record

Produce an **eight-item foundation record**:

1. Approved environment and confirmed customization scope.
2. Publisher display/unique names, prefix, and observed choice value prefix where applicable.
3. Solution display name and saved unique name.
4. Actual four-part version.
5. Description and business purpose.
6. Actual included components, clearly distinguishing an empty container from planned future components.
7. Relevant dependencies and save/publish state, including why an empty solution needs no Publish all action.
8. Ready or Blocked status, unresolved issues, responsible owner, and approved next steps.

If you have only conceptual access, record a proposed plan and the missing prerequisite as Blocked; do not claim the publisher or solution was created. If creation is authorized, reopen the saved objects and verify each item.

**Expected result:** an evidence-based project foundation ready for the data-modeling lesson, with no invented components, unapproved publishes, imports, security changes, or deletions.

**Microsoft Learn:** [Create and verify a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution); [Solution concepts and dependencies](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

#### Official references for this part

- [Power Platform environment types and roles](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview)
- [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Solutions overview](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview)
- [Create a solution and publisher](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution)
- [Solution concepts and lifecycle](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm)
- [Solution-component dependencies](https://learn.microsoft.com/en-us/power-platform/alm/dependency-tracking-solution-components)
- [Solution layers and merge behavior](https://learn.microsoft.com/en-us/power-platform/alm/solution-layers-alm)

**Practice goal:** create/reopen the approved publisher and unmanaged project solution, then verify the eight foundation items; retain Blocked status when actual customization access is missing.

**Readiness check:** verify environment, publisher/prefix, solution names/version, actual component inventory, dependencies and save/publish distinctions. Do not assume deletion is rollback, publishing is a complete test, or a named solution isolates changes from other environment work.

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

#### Start here

Part 08 established the approved project solution and publisher. This part turns the fictional customer/request requirements into a **reviewed Dataverse data model**, then guides approved table/column work and a small sample-data check.

Actual configuration/import needs the appropriate table-edit and business-data permissions in the approved learning environment. Maker access alone is not proof of every required privilege. If access is missing, retain a design worksheet and mark the practical work Blocked; do not create resources elsewhere or broaden permissions.

Use synthetic data only. The examples are a custom learning app, not a replacement for licensed Dynamics application tables or processes.

#### Step 1 - Review requirements and reuse appropriate tables

| Information | Proposed starting point | Decision to record |
|---|---|---|
| Customer organization | Existing Account table where appropriate | Reuse the approved standard customer concept |
| Customer person | Existing Contact table where appropriate | Relate the person to the appropriate customer |
| Service request | Justified custom Service Request table | Use a licensed standard case/work table instead if that is the agreed product scope |
| Request category | Reference Request Category table for this example | Use a simple Choice instead if categories need no separate business data |

Write down the business questions: who reported the request, which customer it concerns, its category/priority, who owns the work, and what information must be valid.

Keep requirements separate from implementation assumptions. Do not copy an entire customer profile into each request or create duplicate Account/Contact tables merely to follow a tutorial.

**Expected result:** a four-item information inventory with justified standard/custom choices and a clear project scope.

**Microsoft Learn:** [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction); [Table types and creation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal).

#### Step 2 - Create only the approved custom tables in the project solution

Open the Part 08 unmanaged solution in the correct environment and confirm its publisher. Use the supported **New > Table** experience and available advanced properties; designer labels and supported features can vary.

| Table | Teaching schema example | Ownership/design intent |
|---|---|---|
| Service Request | `learn_ServiceRequest` | User/team-owned work, with a readable primary name such as Request Title |
| Request Category | `learn_RequestCategory` | Organization-owned reference data with a readable category name |

1. Agree the actual table display/plural names, schema/logical names, ownership, and primary-name design before saving.
2. Confirm the generated names use the approved publisher prefix, not an unintended default.
3. Create the approved custom tables; reuse Account/Contact rather than recreating them.
4. Reopen the definitions and record the actual names and ownership behavior.
5. Verify inclusion in the project solution.

Choose ordinary tables for this example; virtual, elastic, and custom activity tables need their own justification. Schema names and other structural choices can be constrained after creation, so do not assume they can be freely renamed or switched later.

Organization-owned reference data is not automatically unrestricted, read-only, or visible to everyone. Its permissions still need testing in the security lessons.

**Expected result:** the approved table definitions exist in the intended solution, or the practical task remains Blocked with a documented cause.

**Microsoft Learn:** [Create/edit tables and prerequisites](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal); [Create and work in a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution).

#### Step 3 - Define and verify the request columns

Prepare a dictionary before using the table's **Columns > New column** experience. Reuse an appropriate existing/primary column instead of adding a duplicate.

| Column purpose | Type | Intended rule or check |
|---|---|---|
| Request title | Text / primary name | A meaningful title is required by the learning scenario |
| External request number | Text | A nonblank stable business identifier for the sample key |
| Description | Multiline text | Optional explanatory detail |
| Customer | Lookup to Account in this example | Resolve the intended customer record |
| Contact | Lookup to Contact | Verify the relevant person/customer relationship |
| Category | Lookup to Request Category | Resolve an approved category record |
| Priority | Choice | Low, Normal, High; default Normal if appropriate |
| Number of devices | Whole number | A valid count, with an agreed minimum/range |
| Follow-up time | Date and time | An agreed date/time behavior, not just a display format |
| On-site visit needed | Yes/No | A defined yes/no answer |
| Estimated cost | Currency | Appropriate currency/precision and optional-value handling |

Review display/technical names, type, length/range, requirement level, defaults, and descriptions before saving. Types and names generally cannot be changed freely afterward; do not delete/recreate data-bearing columns as an assumed fix.

Business-required and form behavior do not guarantee identical validation through every API/import path. Record the enforcement required and test the entry points actually used. Files/images and further columns should be added only when the scenario needs them.

**Expected result:** a verified column dictionary and actual definitions, including explicit validation assumptions rather than guessed defaults or duplicate fields.

**Microsoft Learn:** [Create/edit columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal); [Column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields).

#### Step 4 - Configure choices and related-record references

| Lookup on Service Request | Referenced table | Relationship perspective |
|---|---|---|
| Customer | Account | Many requests can reference one account |
| Contact | Contact | Many requests can reference one contact |
| Category | Request Category | Many requests can reference one category |

1. Confirm the target table and intended meaning for each lookup.
2. Use the supported column/relationship editor to create the approved references.
3. Verify the request-to-parent N:1 and parent-to-requests 1:N perspectives.
4. Review the configured cascade/referential behavior for assign, share, reparent, and delete actions; do not assume safe behavior from the relationship name alone.
5. Define Priority as a local Choice or reuse an approved shared/global choice when reuse is justified.

Status/Status Reason are not replacements for a custom Priority choice. A separate N:N relationship is appropriate only for a real many-to-many requirement; it is not the same as a multiselect Choices column.

Some visual designers do not support every relationship type or context. Use the documented appropriate editor rather than forcing the layout, modifying unrelated tables, or deleting parent records to test cascades.

**Expected result:** three justified lookup relationships and a verified priority choice, with documented cascade assumptions and no destructive relationship tests.

**Microsoft Learn:** [Table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships); [Choice and lookup column types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields).

#### Step 5 - Distinguish alternate keys from duplicate-detection rules

| Control | Purpose | Limitation to verify |
|---|---|---|
| Alternate key | Enforce/reference a defined unique business-column combination | Index activation, supported column/value constraints, and null-value behavior |
| Duplicate detection | Identify likely duplicates according to enabled/published rules | It is not a universal unique constraint or a substitute for every integration key |

For the example, an approved key on External Request Number can identify `LEARN-001` and `LEARN-002`. Use the table's **Keys > New key** experience where available and inspect the resulting status.

An alternate key is not immediately ready when saved: its supporting index is created asynchronously. Verify that it becomes Active before relying on it. Existing duplicates or unsuitable values can prevent successful activation.

Null key values do not provide the same uniqueness guarantee as populated values; required-value validation remains a separate consideration. If the key will be used in API URLs, review the documented character constraints instead of choosing arbitrary identifiers.

Run only the approved duplicate test and record the actual result. Do not remove unrelated keys/rules, clean up real customer data, or claim that all similar display names are prevented.

**Expected result:** a documented identity/duplicate strategy, active key where implemented, and verified repeated-identifier behavior.

**Microsoft Learn:** [Define keys in a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-portal); [Key constraints](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity); [Duplicate-detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean).

#### Step 6 - Choose derived values and date/time behavior deliberately

| Column behavior | Appropriate introductory use | What to check |
|---|---|---|
| Simple stored value | A user/integration supplies the value | Type, validation, and ownership of updates |
| Formula | Supported Power Fx calculation | Available types/functions, references, and limitations |
| Calculated | Supported configured calculation | Expression/data-type and related-column constraints |
| Rollup | Aggregate related records | Filters, supported relationships, refresh timing, and permissions |

Do not build every derived-column type just to demonstrate it. A count/report or simple stored value may satisfy the current requirement. Rollups are not guaranteed to refresh immediately after every related-record update.

| Date/time behavior | Meaning to decide |
|---|---|
| User Local | Represent an instant with user-local display behavior |
| Date Only | Represent the intended calendar date without a business time-of-day |
| Time Zone Independent | Preserve a date/time value without user-local conversion |

Date/time **format** and **behavior** are separate choices. For Follow-up time, decide whether users should see the same instant in their local zones and test that meaning with approved contexts. Do not silently accept an ambiguous date such as "next Friday" in an import file.

**Expected result:** justified derived-value and date/time decisions, with explicit tests/limitations for the selected options, not unnecessary extra calculations.

**Microsoft Learn:** [Formula columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/formula-columns); [Calculated columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-calculated-fields); [Rollup columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-rollup-fields); [Date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field).

#### Step 7 - Validate five candidates, import the approved subset, and reconcile

Prepare the approved customer/contact and two category records first, using existing synthetic records where available. Map lookups through actual record identities or a verified matching strategy; a repeated display name is not enough.

| Candidate | External number | Title | Customer/category | Pre-import decision |
|---|---|---|---|---|
| A | LEARN-001 | Device startup issue | Approved Contoso / Device Support | Valid candidate |
| B | LEARN-002 | Delivery follow-up | Approved Contoso / Delivery | Valid candidate |
| C | LEARN-003 |  | Approved Contoso / Device Support | Hold: missing required title |
| D | LEARN-004 | Customer check | Unresolved customer / Device Support | Hold: lookup cannot be resolved |
| E | LEARN-001 | Repeated request | Approved Contoso / Delivery | Hold: repeated identifier in this candidate batch |

These are teaching labels, not Dataverse GUIDs. Include the remaining required columns and resolved references in the actual sample file.

1. Validate all five candidates before import: two are suitable, three are held for specific reasons.
2. Use the approved supported Excel/CSV import experience for the existing table; check permissions, file/column mapping, lookup resolution, and insert/update behavior.
3. Do not enable preview import features or export real customer data simply to get a template.
4. Inspect actual job inserts, updates, errors, and the resulting records; compare against the pre-import baseline and verify relationships/values.
5. Rehearse the approved missing-value, invalid-choice, unresolved-lookup, and duplicate tests through the actual entry points used. A field accepted despite the business requirement is a validation gap, not a passed test.
6. Repeat only within approved scope and verify no unintended duplicate rows; an intentional upsert/update must be documented instead of mislabeled a rejected insert.

| Planned candidate outcome | Count | Evidence distinction |
|---|---|---|
| Prepared for approved import | 2 | Check actual insert/update outcomes and saved records |
| Held before import | 3 | Record missing-title, unresolved-lookup, and repeated-identifier reasons |
| Source candidates accounted for | 5 | Two prepared plus three held; actual import errors are reported separately |

Do not claim held candidates were rejected by Dataverse if they were never submitted. If either prepared row fails, reconcile that failure explicitly rather than reporting two successful records. Advanced migration/cutover tooling belongs to the delivery stage.

**Expected result:** every candidate is accounted for, actual job results and saved data are reconciled, and invalid/repeated inputs have documented behavior without silent failure or duplicate work.

**Microsoft Learn:** [Excel/CSV import and mapping](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export); [Roles and data privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

#### Step 8 - Produce the eight-item data-model evidence pack

Record **eight items**:

1. Approved environment, solution, publisher, and actual customization/data-access scope.
2. Standard/custom table decisions and actual names, ownership, and primary-name definitions.
3. Verified column dictionary, including types, requirement/default choices, and actual technical names.
4. Lookup/choice definitions, relationship perspectives, and reviewed cascade behavior.
5. Key status, duplicate strategy, and nonblank repeated-identifier test results.
6. Selected derived/date-time decisions and tests or explicitly deferred optional features.
7. Five-candidate accounting, actual import inserts/updates/errors, and saved-value/relationship reconciliation.
8. Expected/actual validation results, unresolved issues/owners, and Ready or Blocked status.

Concept-only designs must be labeled as proposals, not created schemas or completed imports. Missing access, failed key activation, unresolved mappings, or unmet required validation stays explicitly Blocked or an open acceptance issue.

**Expected result:** a reviewed, verified learning data model and evidence pack ready for app configuration, without production work, destructive cleanup, broad publishing, or invented success.

**Microsoft Learn:** [Create and review tables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal); [Relationship guidance](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships); [Import verification](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export).

#### Official references for this part

- [Plan a Power Apps project](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction)
- [Create/edit Dataverse tables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal)
- [Create and work in a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution)
- [Create/edit columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal)
- [Column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields)
- [Table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Alternate-key creation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-portal)
- [Alternate-key constraints](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity)
- [Duplicate detection](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean)
- [Formula columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/formula-columns)
- [Calculated columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-calculated-fields)
- [Rollup columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-rollup-fields)
- [Date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field)
- [Excel/CSV import](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export)
- [Dataverse privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)

**Practice goal:** model the approved customer/contact/request/category scenario, verify the selected schema and relationships, and complete the eight-item evidence pack with a reconciled five-candidate sample.

**Readiness check:** verify actual schema, ownership/names, columns, relationships, key activation and validation behavior; distinguish held candidates from actual import failures and inserts from updates. Do not mark unresolved access, mapping, duplicates, or business-validation gaps as success.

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

#### Start here

Part 09 established the learning data model. This part turns it into a **usable model-driven app** with appropriate navigation, forms, views, related information, and verified user behavior.

Configure only the approved project solution and components. App creation/publishing and synthetic record tests need explicit scope and appropriate permissions. If runtime user roles are not ready, retain that acceptance check as pending for Part 11 instead of granting broad access.

#### Step 1 - Define the app's users and acceptance checks

Agree who uses the app and what they must accomplish: find a request, inspect its customer/context, create or update permitted work, and recognize the next action.

Verify the Part 09 table/column/relationship definitions and unresolved validation issues before designing around them. A diagram or saved schema is not proof that users can access the data.

Record the app/environment, required tables, essential fields, intended navigation, and test personas. Avoid modifying a shared/vendor app simply to reuse its name.

**Expected result:** a short app brief and measurable user tasks tied to the approved data model.

**Microsoft Learn:** [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview); [Create an app and prerequisites](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app).

#### Step 2 - Create the app inside the project solution

1. Open the Part 08 unmanaged project solution in the approved environment.
2. Select **New > App > Model-driven app** in the available maker experience.
3. Enter the approved name, such as Learning Service Requests, and a useful description, then select **Create**.
4. Use **Add page > Dataverse table** for the relevant tables and review the navigation order.
5. Save the definition and verify the actual app is included in the solution.

| Page | Purpose | Access/design consideration |
|---|---|---|
| Service Requests | Primary work list and record experience | Show relevant work, not every unrelated table |
| Accounts | Customer organizations | Include only the appropriate customer experience |
| Contacts | Customer people | Verify permitted relationship/context access |
| Request Categories | Reference information | Editing rights differ from merely reading categories |

App navigation is not data security. Adding a table page does not grant record privileges, and hiding a page does not revoke them.

**Expected result:** a saved app definition with the intended table pages and understandable navigation.

**Microsoft Learn:** [Create a solution-contained model-driven app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app); [App navigation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/app-navigation).

#### Step 3 - Design a clear main request form

Use the table's **Forms** experience or app designer to create/edit only an approved form. Select the form for the app rather than assuming every form is included.

| Form area | Example information | What to verify |
|---|---|---|
| Request overview | Title, customer, contact, category, priority | Required input and lookup context are available |
| Work details | Description, device count, visit need, follow-up, cost | Appropriate types, labels, and date/currency behavior |
| Work state | Applicable owner/status information | Do not invent unsupported lifecycle values |
| Related/history area | Justified related controls or history | Available relationships/features and permissions |

Group fields into useful tabs/sections, set clear labels, and avoid unnecessary controls. Keep essential fields accessible; hiding a required field is not a validation or security strategy.

Choose field behavior deliberately and verify which form each persona actually opens. Conditional business rules are developed separately in Part 12.

**Expected result:** a usable main form that presents the intended data and permits the required approved inputs.

**Microsoft Learn:** [Create/design forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms); [Design productive forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/design-productive-forms).

#### Step 4 - Add quick and related experiences only when useful

| Experience | Appropriate purpose | Boundary |
|---|---|---|
| Quick create | A supported short creation experience | Include required fields and verify table/app support |
| Quick view | Display selected related-record information | Not an edit form or a separate database |
| Subgrid/timeline | Display justified related collections/history | Configure actual relationships/features; do not show unrelated data accidentally |

A subgrid might show requests on an approved dedicated customer form, or another real related collection. The current request model does not magically create child collections simply because a control is added.

Timeline content depends on the table's supported notes/activities and configuration. Enable features only within approved scope; do not convert table types or send communications to populate an example.

If no additional experience is needed, document that choice. Do not edit a shared standard main form without reviewing its effect on other apps; a named solution alone is not isolation.

**Expected result:** justified quick/related experiences with verified data and permissions, or clearly deferred unnecessary features.

**Microsoft Learn:** [Quick-create forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-create-forms); [Quick-view forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms); [Configure subgrids](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-subgrid); [Configure timeline](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-up-timeline-control).

#### Step 5 - Configure public views and verify their filters

| Proposed view | Intended selection | Important check |
|---|---|---|
| Active Requests | Records with the agreed active status | Active is not automatically the same as unresolved business work |
| My Active Requests | Active records owned by the current user | Team-owned work may need a separate agreed view |
| Requests by Priority | Useful columns/sorting for priority review | Filters and sort order must match actual data |

Create/edit approved public views through the table/app designer. Choose columns, order, widths, sorting, and filters, then make the intended views available in the app.

Use actual status/column values from the schema. If business lifecycle fields are added later, review whether view filters need updating.

Public, personal, and system views have different purposes. A view filter is a selection convenience, not a restriction on the underlying user's data privileges.

**Expected result:** verified views that show the expected permitted sample records and do not conceal incorrect access through filtering.

**Microsoft Learn:** [Create/edit views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views); [App sharing and data privileges](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app).

#### Step 6 - Introduce charts, dashboards, and commands

Where justified, create a simple table chart, such as request count by priority, and include it in the app. Add a dashboard only when it helps the agreed user task.

Verify results against the known permitted sample subset, filters, and actual field values. A chart total is not proof of correct permissions or an independently secured reporting dataset.

Keep standard commands when they satisfy the task. Modern command customization distinguishes appearance, action, and visibility; do not add JavaScript/Power Fx actions or hide destructive commands as a substitute for server-side authorization.

**Expected result:** useful, accurate visualization and understood command behavior, without unnecessary dashboards or unapproved actions.

**Microsoft Learn:** [Create/edit system charts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart); [Dashboards](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards); [Command designer concepts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview).

#### Step 7 - Save, publish, and test the actual app experience

Save and publish the approved app/components using their supported editor actions, then **Play** the app. Do not substitute environment-wide Publish all without its own approval.

| User test | Expected evidence |
|---|---|
| Create/update a valid synthetic request | Saved values and record identity verified |
| Find the same record in a view and form | Correct selection/context rather than a duplicate entry |
| Missing/invalid input | Actual validation behavior and clear error/gap recorded |
| Related-record access | Permitted lookups work; denied data is not exposed |
| Keyboard/mobile use | Labels, navigation, focus, layout, and controls remain usable |
| Ordinary-user access | App and table privileges are verified, not just maker preview |

Check the form and view actually selected for each persona. Publishing does not create the correct user roles. If ordinary-user acceptance waits on Part 11, label it pending rather than declaring the complete app tested.

**Expected result:** saved/published state and expected/actual app tests, with unresolved usability, validation, or access issues explicit.

**Microsoft Learn:** [Save/publish and run the app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app); [Sharing and runtime access](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app); [Screen-reader navigation](https://learn.microsoft.com/en-us/power-apps/user/screen-reader).

#### Step 8 - Complete the eight-item app-configuration record

1. Approved environment/solution, app name, and actual configuration scope.
2. Included tables and navigation order.
3. Main form, essential fields, labels, and input/validation checks.
4. Quick/related/history experiences and verified features or justified deferrals.
5. Views, columns, filters, sorting, and expected sample membership.
6. Chart/dashboard/command choices and accuracy/authorization checks.
7. Actual save/publish state and the app/form/view selected at runtime.
8. Functional, negative, accessibility/mobile, and ordinary-user results with open issues/owners.

Do not treat missing permissions, wrong view results, or an unavailable optional component as an invented success. Only actual saved definitions and tested behavior belong in completed evidence.

**Expected result:** a usable app configuration and evidence record, with user-access work clearly carried into Part 11 where needed.

**Microsoft Learn:** [Model-driven app creation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app); [Forms and usability](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/design-productive-forms); [Views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views).

#### Official references for this part

- [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)
- [Create, publish, and run an app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-model-driven-app)
- [App navigation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/app-navigation)
- [Forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms)
- [Productive form design](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/design-productive-forms)
- [Quick-create forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-create-forms)
- [Quick-view forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms)
- [Subgrids](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-subgrid)
- [Timeline](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-up-timeline-control)
- [Views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views)
- [System charts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart)
- [Dashboards](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards)
- [Commands](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview)
- [Sharing and data access](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app)
- [Screen-reader support](https://learn.microsoft.com/en-us/power-apps/user/screen-reader)

**Practice goal:** configure the approved service-request app and complete the eight-item record, including actual normal/negative user tests and clearly pending access work.

**Readiness check:** verify app navigation, forms/views, related information, selected visualizations/commands and usability; confirm a permitted user can create, find, and work on a request, or retain missing ordinary-user access as a pending acceptance issue rather than broadening privileges.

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

**Planned topics:**

- **Users and teams:** business units, owner teams, access teams, and approved test personas.
- **Roles and privileges:** access levels, least privilege, and separation of duties.
- **Record access:** ownership, assignment, sharing, and team-based access.
- **App and column access:** distinguish application access from table/record privileges; configure column-security profiles for users or teams where needed.
- **Administration and verification:** auditing, allowed/denied permission tests, and access-denied troubleshooting.

#### Start here

Part 10 configured the application. This part defines **who can use it, which data/actions they can access, and how that access is tested**.

Actual role creation/assignment, business-unit/team changes, column security, and auditing require authorized administrator participation and approved scope. Do not grant learners System Administrator simply to finish the exercise. All test users must have appropriate entitlements and sign in personally.

#### Step 1 - Define personas and expected access before editing roles

Use approved non-administrator personas, such as Agent A, Agent B, and Manager, with known synthetic records and ownership.

| Task or data scope | Agent intent | Manager intent |
|---|---|---|
| Create/read/update own permitted requests | Allowed | Allowed within agreed service scope |
| Another agent's unshared request | Denied unless an explicit team/share rule applies | Allowed only within the agreed scope |
| Requests outside the manager's permitted boundary | Denied | Denied without another justified grant |
| Required customer/contact/category references | Minimum read/association access needed | Minimum access needed for the task |
| Protected manager-review value | Original value unavailable; no unauthorized create/update | Allowed only with row access and the approved profile |
| Delete requests or administer security | Denied for this runtime exercise | Denied unless separately authorized, not by job title alone |

This is an example business policy, not a ready-made role definition. Record the actual organization-approved boundaries before making changes.

**Expected result:** an agreed allow/deny matrix and test fixtures, rather than a broad role copied because it makes the app open.

**Microsoft Learn:** [Roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [How record access is determined](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined).

#### Step 2 - Separate users, business units, and team types

| Component | Purpose | Important distinction |
|---|---|---|
| User | An entitled, authorized identity in the environment | Sign-in alone does not define all data access |
| Business unit | A boundary used with roles/access levels | Not automatically an exact copy of the organization chart |
| Owner/group team | Can own records and receive appropriate roles | Members can receive privileges through team membership |
| Access team | Provides record-specific collaboration | Does not own records or have security roles assigned to it |

Inspect the approved existing structure with the administrator. Do not create business units, reorganize users, or change group memberships solely to match a diagram.

Review all role/team memberships used by the test personas. Cumulative grants can give more access than one narrow-looking role suggests.

**Expected result:** a documented identity/unit/team arrangement that explains the intended access sources.

**Microsoft Learn:** [Dataverse teams](https://learn.microsoft.com/en-us/power-platform/admin/manage-teams); [Business units](https://learn.microsoft.com/en-us/power-platform/admin/create-edit-business-units); [Ownership and security](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

#### Step 3 - Create or tailor approved runtime roles

Authorized administrators can reach **Manage > Environments > Settings > Users + permissions > Security roles** in the current admin experience.

1. Use an approved new/copy-role approach and meaningful names, such as Learning Request Agent and Learning Request Manager.
2. Include the minimum app-opening/runtime privileges and review any copied defaults.
3. Configure the relevant business-table privileges and record access levels.
4. Include appropriate Read/Append/Append To rights for related-record operations, not only Create/Write on the request.
5. Assign approved roles to the intended users/eligible teams and record the definitions versus environment-local assignments.

| Privilege | What it controls |
|---|---|
| Create / Read / Write | Adding, viewing, and changing permitted records |
| Append / Append To | Associating records where required |
| Assign / Share | Ownership transfer or access grants |
| Delete | Destructive record removal |

User/basic, business-unit, parent/child-unit, and organization access levels have different reach where applicable. Do not use organization-wide permissions as a universal fix.

**Expected result:** administrator-reviewed role settings that satisfy the matrix and essential app functions without unnecessary administrative or broad data rights.

**Microsoft Learn:** [Create/edit security roles](https://learn.microsoft.com/en-us/power-platform/admin/create-edit-security-role); [Privilege and inheritance definitions](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

#### Step 4 - Verify ownership, sharing, and cumulative access

Test an own record, another user's unshared record, and a record outside the agreed manager scope. Check actual ownership/owning-unit/team and any sharing/inherited grants.

A record relationship or view filter does not itself authorize access. A restrictive-looking extra role cannot remove privileges already granted by another role/team.

If a controlled sharing example is explicitly approved, verify the new access while ownership remains unchanged. Assignment changes ownership and is a different operation. Do not bulk reassign or clear sharing from real data as a cleanup shortcut.

**Expected result:** explain every tested grant/denial from actual privilege and record-access sources, including unexpected access that must be corrected through approval.

**Microsoft Learn:** [Record-access checks](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined); [Cumulative roles and teams](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

#### Step 5 - Configure app access and justified column protection

Model-driven app sharing and table/row/column permissions are separate checks. The app link alone does not grant the required data access.

For a justified protected manager-review column, an authorized administrator should verify that the selected column supports security, enable it in the approved solution, and configure profile membership/permissions.

| Layer | Check |
|---|---|
| App | Intended persona can open the appropriate application |
| Table/record | Base privileges and actual row access allow the required operation |
| Secured column/profile | Approved Read/Create/Update access, including masked/unmasked behavior when used |
| Other grants | Review additional roles, teams, and profiles that may broaden access |

Use a known nonempty **synthetic** review value so a blank/unreturned/masked value is not confused with missing source data. Do not assume column reads always throw an error when denied.

Profiles do not independently grant row access. Hiding a field is not column security, and System Administrator bypasses column protection—so an administrator-only test cannot pass this exercise.

**Expected result:** separate app, row, and protected-value tests using approved non-administrator personas.

**Microsoft Learn:** [Share a model-driven app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app); [Column-security profiles and limits](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).

#### Step 6 - Plan auditing and administrative responsibilities

Agree which environment/table/column audit capabilities are needed, who may inspect them, and retention/capacity/privacy responsibilities before enabling changes.

Where approved, use a controlled synthetic change to verify actual audit evidence and authorized access to it. A timeline activity is not the same as the platform audit log.

Keep tenant-wide policies, production auditing, license changes, and identity/group administration outside a learner's unapproved scope. Document the administrator/owner responsible for them instead of assuming permission.

**Expected result:** an approved audit/administration plan, actual evidence where implemented, and explicit unavailable/deferred checks.

**Microsoft Learn:** [Manage Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing); [Admin-center responsibilities](https://learn.microsoft.com/en-us/power-platform/admin/admin-documentation).

#### Step 7 - Execute positive and negative tests as the real personas

| Test | Expected result under the agreed example policy |
|---|---|
| Agent opens app and creates/updates own valid request | Allowed; saved record and values verified |
| Agent reads another agent's unshared request | Not accessible unless the matrix explicitly permits a grant |
| Agent reads/sets protected manager-review data | Original value unavailable and unauthorized changes prevented |
| Manager reads/updates a request in permitted scope | Allowed with actual row/profile privileges |
| Manager accesses a request outside that scope | Not accessible without a separate justified grant |
| Runtime user deletes requests or configures security | Not allowed in this exercise |

Test with each person's own approved sign-in, not shared credentials or an administrator session. Use authorized retrieval/operation checks where needed; an absent page/button or filtered list is not sufficient proof of data denial.

Record expected/actual outcome, persona, record/scope, operation, relevant grants, and sanitized evidence. If access is unexpectedly broad, investigate cumulative roles/teams/shares/profiles and obtain approved corrections; do not hide the data to label the test passed.

**Expected result:** evidence for both allowed and denied operations, including protected values and record boundaries.

**Microsoft Learn:** [Record authorization](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined); [Column-security testing](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).

#### Step 8 - Complete the eight-item security evidence pack

1. Approved administrator scope, entitled test personas, and business access matrix.
2. Existing users/units/teams and relevant memberships.
3. Actual runtime roles, table privileges/access levels, and essential app-opening rights.
4. Ownership, sharing, inheritance, and cumulative-grant observations.
5. App access and protected-column profile/membership results.
6. Audit configuration/evidence or explicit approved deferrals and ownership.
7. Positive/negative test results from non-administrator personas.
8. Unresolved issues, approved corrections, responsible owners, and Ready/Blocked status.

A role name, blank form field, or successful admin test is not complete security evidence. Missing test access and unverified denial remains an open acceptance issue.

**Expected result:** a reviewed least-privilege configuration and traceable test pack, without unapproved security or identity changes.

**Microsoft Learn:** [Security-role design](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Record access](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined); [Column protection](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).

#### Official references for this part

- [Security roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Create/edit roles](https://learn.microsoft.com/en-us/power-platform/admin/create-edit-security-role)
- [How record access is determined](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined)
- [Ownership/cumulative access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds)
- [Teams](https://learn.microsoft.com/en-us/power-platform/admin/manage-teams)
- [Business units](https://learn.microsoft.com/en-us/power-platform/admin/create-edit-business-units)
- [Model-driven app sharing](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app)
- [Column security](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security)
- [Auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing)
- [Admin-center responsibilities](https://learn.microsoft.com/en-us/power-platform/admin/admin-documentation)

**Practice goal:** design and, with authorized administrator help, implement agent/manager access; complete the eight-item pack with actual allowed/denied tests.

**Readiness check:** verify least-privilege app/row/column access and administrative boundaries with non-administrator test personas. Account for every unexpected grant or unavailable test; neither hiding fields nor testing only as System Administrator passes.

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

#### Start here

Business rules apply supported conditions and actions without requiring a script. This part separates **form guidance** from **table-level validation** so the visible form is not mistaken for a universal enforcement boundary.

Work only in the approved solution/table/form scope. Rule activation can affect real operations; test with synthetic records and approved personas, and review existing rules before changing anything.

#### Step 1 - Choose the correct mechanism

| Need | Mechanism to consider | Boundary |
|---|---|---|
| Supported conditions, values, or validation | Business rule | Check action, scope, column, and control support |
| Guide users through stages | Business process flow, Part 13 | Stage guidance is not every background operation |
| Notifications, approvals, connected actions | Cloud flow, Part 14 | Flow execution is not form layout |
| Requirements beyond supported configuration | Justified supported code in later development parts | Do not add code before checking simpler mechanisms |

Authorization belongs to the Part 11 security model; a rule hiding/locking a control is not a replacement for row or column security.

**Expected result:** a justified business-rule requirement that fits supported actions and keeps process/automation/security concerns separate.

**Microsoft Learn:** [Dataverse business-rule capabilities](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule); [Form actions and scope](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form).

#### Step 2 - Prepare actual fields and acceptance criteria

Do not assume the custom request table's system Status has a Resolved value. Inspect the actual schema/product lifecycle first.

For this **custom learning** example, reuse suitable existing fields or obtain approval to add:

| Field | Example definition | Role in the rule |
|---|---|---|
| Request Stage | Single Choice: Open, In Progress, Resolved | The example business state, not a business-process-flow stage |
| Resolution Summary | Supported text/multiline text, optional in the agreed base design | Required/validated when Request Stage is Resolved |

Include the referenced columns on the intended form and in the solution. If using a licensed standard case process instead, follow its actual supported state/field semantics rather than replacing it with this example.

Agree the rule: **a resolved request must have a summary; other states must not erase an existing summary**. Decide whether whitespace-only text is acceptable; a basic no-value check is not automatically a meaningful-text policy.

**Expected result:** actual supported columns, intended form, approved scope, and testable criteria—not invented status labels.

**Microsoft Learn:** [Column definitions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal); [Form configuration](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms); [Supported rule types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

#### Step 3 - Design conditions, branches, and scope

| Input | Intended rule behavior |
|---|---|
| Resolved and summary absent | Form requires the summary; validation rule returns an error |
| Resolved with a valid summary | These rules do not block the otherwise permitted valid save |
| Open/In Progress | Restore only the agreed form requirement level; preserve existing summary data |

| Scope | Meaning |
|---|---|
| Specific form | Apply supported client form behavior only to that form |
| All Forms | Apply supported form behavior across the table's forms |
| Table / Entity | Apply table-level and relevant form execution; client-only actions are not server-side enforcement |

Set/clear/default values, error messages, show/hide, enable/disable, requirement levels, and recommendations have different support. Do not use a form-only action as proof of API/import validation.

**Expected result:** explicit true/false branches and action scopes with no unintended clearing or weakening of existing requirements.

**Microsoft Learn:** [Action/scope comparison](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Dataverse rule limitations](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

#### Step 4 - Create the form-guidance rule

1. Open the approved solution/table's business-rule experience and create a meaningfully named rule, such as Resolution Summary Required - Form.
2. Set the scope to the intended main form, unless a wider tested scope is explicitly required.
3. Configure the condition **Request Stage equals Resolved**.
4. On the true branch, set Resolution Summary to the supported Business Required form requirement.
5. On the false branch, restore the agreed base requirement only if appropriate; do not downgrade a separately required field or clear entered text.
6. Apply properties and inspect the generated condition/action logic.

All referenced columns must be available in the intended form context. A rule that is inactive, scoped elsewhere, or missing fields does not become correct by hiding the failing control.

**Expected result:** a prepared form-guidance definition with explicit scope and safe branches, ready for Step 6 saving/activation, not a claim of universal validation.

**Microsoft Learn:** [Create a model-driven form business rule](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form).

#### Step 5 - Add supported table validation when required

For the approved cross-entry-point requirement, create a separate clearly named rule, such as Resolved Request Validation - Table.

1. Set the intended Table/Entity scope.
2. Build the condition **Request Stage equals Resolved AND Resolution Summary does not contain data** using supported operators.
3. Add **Show Error Message**, associated with the appropriate field, with clear guidance such as "Enter a resolution summary before resolving this request."
4. Leave valid/nonmatching paths unchanged; do not fill an artificial summary just to make the save succeed.
5. Verify action/type support and actual enforcement through each required entry point.

The supported error action can return validation to server callers; form-only requirement/visibility actions are ignored server-side. Table scope affects the table across applications/callers, not just one named app.

Do not assume a null check rejects whitespace-only summaries, unsupported controls behave identically, or every business policy can be implemented by this rule. Record gaps and choose supported additional enforcement where required.

**Expected result:** a justified table-validation definition and a clear distinction between its error action and form-only guidance.

**Microsoft Learn:** [Server/form action behavior](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Table business rules](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

#### Step 6 - Validate, save, activate, and verify lifecycle

Use **Validate** to check the definition, then **Save**. Activate the approved saved rule using the supported table/solution command; the current designer may require activation outside its editing window.

Refresh/reopen the actual intended app/form after the appropriate component changes are saved/published. Do not run environment-wide Publish all or deactivate unrelated rules as a blanket troubleshooting step.

Existing active rules must be deactivated before approved edits where required. Review conflicts and impact before reactivation; deactivation can remove validation for other users.

**Expected result:** actual saved/active state for the intended rules and form, with scope, conflicts, and deployment context documented.

**Microsoft Learn:** [Rule designer and activation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Dataverse rule lifecycle](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

#### Step 7 - Test normal, negative, and alternate-entry behavior

| Test | Expected evidence |
|---|---|
| Open with no summary | These rules do not add a resolved-state error; other requirements still apply |
| Resolved with no summary | Save blocked with the expected guidance/error |
| Resolved with valid summary | Otherwise authorized/valid save succeeds and stored values match |
| Resolved changed back to another state | Agreed form requirement restored without erasing summary |
| Whitespace-only summary | Explicit policy tested; basic no-value logic is not assumed to reject it |
| Another form, import, or authorized API operation | Actual supported scope/enforcement verified per entry point |
| Grid/subgrid or unsupported column/control | Support limitations and real result recorded, not assumed equivalent |

Use genuine approved user access and synthetic data. A permission denial is not proof the business rule validated the input; a rule error is not proof the security model is correct.

Business rules do not support every type/control; for example, multiselect Choices and File columns are not suitable substitutes for this single-Choice/text example. Editable subgrids and dataset experiences have limitations.

Unavailable API/import tests stay unverified/Blocked as appropriate; do not claim all entry points are enforced based only on a form test. Keep sanitized expected/actual evidence and a clear owner for unresolved gaps.

**Expected result:** verified supported paths and explicit gaps, including both condition branches, blank/valid input, preserved data, and actual required entry points.

**Microsoft Learn:** [Type/control limitations](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule); [Scope and validation behavior](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Import entry points](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export).

#### Step 8 - Complete the eight-item rule evidence pack

1. Approved business requirement and configuration-versus-other-mechanism choice.
2. Actual table/columns/options and the intended form context.
3. Rule names, conditions, true/false actions, and scope.
4. Form-guidance versus table-validation responsibilities.
5. Actual validate/save/activate state and reviewed conflicts.
6. Normal/negative/reversal/whitespace results with expected and actual outcomes.
7. Form/import/API/grid coverage, limitations, and explicitly unverified tests.
8. Permissions distinction, sanitized evidence, open gaps/owners, and Ready/Blocked status.

**Expected result:** tested, appropriately scoped business behavior with no invented universal enforcement, data-clearing shortcut, or security claim based on a hidden control.

**Microsoft Learn:** [Business-rule actions/scopes](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form); [Dataverse business rules](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule).

#### Official references for this part

- [Dataverse table business rules](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule)
- [Model-driven form actions, scope, validation and activation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form)
- [Column creation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal)
- [Form configuration](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms)
- [Import behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export)

**Practice goal:** implement/test the approved form-guidance and table-error examples using actual supported fields, then complete the eight-item evidence pack with explicit coverage limitations.

**Readiness check:** verify conditions/branches, blank/valid/reversal behavior and supported entry points as an approved user; separate field presentation, table validation and authorization. Preserve user data and report unsupported/unverified behavior instead of claiming universal enforcement.

### 13 - Business process flows

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Guided service-request stages
    INTAKE["Intake"] --> ASSESS["Assessment"]
    ASSESS --> WORK["Work"]
    WORK --> RESOLVE["Resolution"]
    ASSESS --> REQUIRED["Required information"]
    ASSESS -. Category .-> BRANCH["Optional branch"]
```

**Prerequisites:** Parts 08-11, agreed process requirements, and appropriate process-design permissions.

**Planned topics:**

- **Purpose:** guide users through a consistent process; distinguish a process instance and active stage from the request's status.
- **Design:** stages, categories, steps, required information, supported tables, and branching conditions.
- **Application experience:** add the process to the app, validate/activate it, and inspect it on a request.
- **Access:** process availability, security-role access, process-table privileges, and underlying record permissions.
- **User actions:** move forward/backward, complete required steps, follow branches, and resume a saved process.
- **Boundaries:** a required process step controls stage progression, not universal data validation. A process diagram does not by itself perform every approval or background action; use Part 14 for cloud-flow automation.

#### Start here

A business process flow provides **guided stages and steps on a record**. It is not the same as a cloud flow, a record's system Status, or the custom Request Stage field used in Part 12.

Use the approved learning solution/table, process-use rights, and administrator-supported permissions. Creating/activating a process changes available behavior; do not enable it on a shared or production table merely to follow an example.

#### Step 1 - Define the process and its boundaries

Agree the business path: receive a request, assess it, perform the work, and document resolution.

| Concept | Meaning |
|---|---|
| Process definition | The configured stages, steps, branching, and properties |
| Process instance | One run of that process associated with business record(s) |
| Active stage | Where that instance currently is |
| Record status/business state | Separate table data or lifecycle behavior |

Process completion does not automatically approve an external request, resolve a case, or set Request Stage to Resolved. Define any required data changes or automation separately.

**Expected result:** a written process goal and clear separation between guided progress, record state, validation, and background work.

**Microsoft Learn:** [Business process flow overview](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview); [Create a process and prerequisites](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow).

#### Step 2 - Prepare supported table and field context

Use the actual approved Service Request table or the agreed product's supported equivalent. Verify process support before enabling table capabilities; some enabling choices cannot be undone.

| Field | Source/design intent | Process use |
|---|---|---|
| Request Title | Existing request primary/text value | Identify the work |
| Customer | Existing approved lookup | Confirm context |
| Assessment Summary | Approved text field where needed | Required assessment information |
| Service Route | Approved single Choice: Standard/Specialist | A supported branch driver |
| Resolution Summary | Reuse the Part 12 field or an approved equivalent | Resolution information |

In this example, the assessor chooses Service Route based on the actual request/category. That is not a claim that a lookup display name or stage category automatically creates routing logic.

Include required/business-required fields on the relevant form and verify data permissions. Avoid making a Yes/No step required when No is a valid answer: a required two-option BPF step expects Yes/true for progression.

**Expected result:** actual supported fields and a branch driver, with missing setup/access explicitly Blocked.

**Microsoft Learn:** [Process table/field support](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview); [Create/edit columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal); [Form context](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms).

#### Step 3 - Create the definition and stage sequence inside the solution

1. Open the approved solution through the supported Power Apps/Power Automate solution experience.
2. Select **New > Automation > Process > Business process flow**.
3. Enter the approved display/unique names, choose the actual table, and select **Create**.
4. Add stages, configure their properties, and apply the changes.

| Stage | Purpose | Example steps |
|---|---|---|
| Intake | Establish the request and customer context | Title, customer |
| Assessment | Understand and classify the work | Assessment Summary, Service Route |
| Specialist Review (optional) | Handle the justified specialist path | Approved assessment/review information |
| Work | Perform and track the agreed task | Relevant supported work information |
| Resolution | Document the outcome | Resolution Summary |

The four main stages remain Intake, Assessment, Work, and Resolution; the specialist review is the optional branch. Stage categories such as Qualify/Develop are process metadata, not the request's category record.

Do not use obsolete standalone process-creation instructions outside the solution context or assume a saved draft is active.

**Expected result:** a saved process design with real fields, understood stage metadata, and the approved main/optional paths.

**Microsoft Learn:** [Solution-contained process creation](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow); [Stages and steps](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview).

#### Step 4 - Configure required steps and one justified branch

Mark the agreed assessment/resolution information required where appropriate. This controls supported stage progression; it does not replace all table/API validation.

| Route | Intended path |
|---|---|
| Standard | Assessment -> Work -> Resolution |
| Specialist | Assessment -> Specialist Review -> Work -> Resolution |

Use a supported condition such as **Service Route equals Specialist** after Assessment, and include that driver as a step in the immediately preceding stage. Apply the condition and inspect both branches.

Merge peer branches into the same agreed Work stage. Do not leave one peer ending while another merges, invent unsupported lookup/string comparisons, or assume every combined AND/OR expression is supported.

**Expected result:** required-step behavior and two understandable paths with a verified supported branch condition.

**Microsoft Learn:** [Branching rules and merge constraints](https://learn.microsoft.com/en-us/power-automate/enhance-business-process-flows-branching); [Required-step behavior](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow).

#### Step 5 - Validate, activate, and configure actual process access

Validate the definition, save it, and activate only within approved scope. Ensure the intended active process is available in the configured app/table experience.

| Access layer | What to verify |
|---|---|
| Application | The persona can open the intended model-driven app |
| Process definition/availability | Appropriate roles can use the intended active process |
| Process-instance table | Actual Create/Read/Write and other necessary process privileges |
| Underlying business record | Required record/column operations are permitted |

Inspect the process's actual table/ownership and security requirements rather than copying the request table's access levels blindly. Use the supported process security-role commands with authorized administrator help.

System Administrator/System Customizer visibility is not proof an ordinary persona can use the process. Missing instance-table rights or inactive definitions must remain a reported issue.

**Expected result:** active/app-available process and tested access for the approved personas, not merely a successful designer save.

**Microsoft Learn:** [Activation and process security](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow); [Process privileges](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview); [Model-driven app access](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app).

#### Step 6 - Run the same sample record through the guided experience

1. Open the approved synthetic request and identify its process instance and active stage.
2. Inspect Intake information and move forward through the supported stage controls.
3. Attempt the agreed incomplete assessment step and verify the actual gate behavior.
4. Complete the approved fields and follow Standard or Specialist routing.
5. Move backward/reopen where supported and confirm saved process progress.
6. Inspect Resolution information and verify business record state separately.

Required, disabled, hidden, and two-option step behavior can differ; test the actual configured form/process. Mobile does not expose every desktop flyout/side-pane behavior identically.

Do not add a stage-exit workflow or assume finishing the final stage automatically fires every desired action. Any such integration needs an explicitly designed/tested trigger.

**Expected result:** observable guided progression and resumed state, without confusing process completion with business resolution or approvals.

**Microsoft Learn:** [User process experience and limits](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview); [Model-driven navigation](https://learn.microsoft.com/en-us/power-apps/user/navigation).

#### Step 7 - Test both paths, gates, and permission boundaries

| Test | Expected evidence |
|---|---|
| Required assessment information missing | Actual stage-gate behavior observed, not assumed |
| Valid Standard route | Expected main path and saved steps |
| Valid Specialist route | Specialist review followed by the common Work stage |
| Backward navigation/reopening | Supported progression and stored instance verified |
| Approved editing persona | Can perform the agreed process/record actions |
| Review-only or denied persona | No unauthorized progression or data modification |
| Completion versus record state | Status/Request Stage and automation outcomes verified separately |

Record the actual definition/instance, field values, user, path, and expected/actual result. A denied operation is not proof that required steps were validated; an editable process is not proof that all business data is permitted.

**Expected result:** evidence for both branches, incomplete steps, resuming, and allowed/denied process use.

**Microsoft Learn:** [Branching behavior](https://learn.microsoft.com/en-us/power-automate/enhance-business-process-flows-branching); [Process security and gates](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow).

#### Step 8 - Complete the eight-item process evidence record

1. Approved process purpose, environment/solution/table, and use/configuration rights.
2. Actual fields, form context, and required-step decisions.
3. Process display/unique names, main stages, and optional stage/category metadata.
4. Branch driver, preceding-stage placement, and merge design.
5. Actual validate/save/activate state and app availability.
6. Definition/instance-table/business-record permission results.
7. Both paths, gates, backward/reopen/mobile observations and instance identity.
8. Separate business-state/automation checks, issues/owners, and Ready/Blocked status.

**Expected result:** a verified guided process and evidence pack, without invented universal validation or implied automatic business completion.

**Microsoft Learn:** [Create and secure a business process flow](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow); [Process concepts](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview).

#### Official references for this part

- [Process overview, supported tables, gates and privileges](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview)
- [Create, validate, activate and secure a process](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow)
- [Branching and merge constraints](https://learn.microsoft.com/en-us/power-automate/enhance-business-process-flows-branching)
- [Column configuration](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal)
- [Form configuration](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms)
- [App sharing/access](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app)
- [User navigation](https://learn.microsoft.com/en-us/power-apps/user/navigation)

**Practice goal:** implement/test the approved four-stage request process with required assessment information and a justified category-informed route, then verify the eight evidence items.

**Readiness check:** verify both paths, actual gate behavior, saved process progress and non-admin access; distinguish process availability/instance permissions from record status, table validation and background automation.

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

#### Start here

Cloud flows run **background automation through configured identities and connections**. This part uses a bounded, approved request-approval example, not an automatic production deployment or a guarantee of exactly-once processing.

Connections, flow activation, data changes, assignment, and approval notifications need explicit approval and test recipients. Saving a connected automated flow can make it runnable; prepare the guard conditions and isolated synthetic fixture before saving/enabling side effects.

#### Step 1 - Define the event, outcome, and flow type

| Flow type | Typical event | Example consideration |
|---|---|---|
| Automated | A supported system/data event | A request becomes eligible for approval |
| Instant | An approved manual/app invocation | Validate supplied input and caller/connection behavior |
| Scheduled | A defined time/recurrence | Review a bounded set of eligible work |

Choose an automated row-modified example only when it fits. Agree what triggers approval, who may request it, who can approve, the allowed assignee, and which states represent approval, rejection, failure, and timeout.

Approval does not automatically resolve the business request or grant data permissions. A notification alone is not a completed operation.

**Expected result:** a defined input event, approved outcome/actions, and justified flow type.

**Microsoft Learn:** [Cloud flow types](https://learn.microsoft.com/en-us/power-automate/flow-types); [Approval workflow concepts](https://learn.microsoft.com/en-us/power-automate/modern-approvals).

#### Step 2 - Prepare controlled state and stable attempt identity

Reuse suitable actual fields, or obtain approval for the following learning controls:

| Control | Example type/purpose | Ownership/validation requirement |
|---|---|---|
| Approval State | Single Choice: Draft, Requested, Processing, Approved, Rejected, Failed, Timed Out | Define and protect allowed state transitions |
| Approval Attempt ID | Text identifying one authorized submission | Stable for repeated events; a new authorized attempt uses a new ID |
| Processing Attempt ID | Text tracking the attempt already claimed | Workflow-controlled; do not expose arbitrary resets |
| Approval ID | Text storing the connector-returned approval identifier | Enables correlation and approved recovery |
| Approval Comments | Relevant decision information | Synthetic/permitted content only |

A sample attempt label such as `LEARN-001-A1` is not a Dataverse record GUID. Do not generate a different attempt ID for every duplicate trigger or reuse an old ID to bypass processing controls.

Agree the trusted submission mechanism and protect workflow-owned values. Filters and an app button do not authorize arbitrary state updates. If state ownership or competing writers cannot be controlled, use a reviewed durable atomic-claim/idempotency design before claiming reliability.

**Expected result:** actual state/identity definitions and authorization assumptions that distinguish a new request from a repeated event.

**Microsoft Learn:** [Column types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields); [Dataverse trigger behavior](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger); [Trigger/concurrency design](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers).

#### Step 3 - Create a solution-aware flow with approved connections

1. Open the Part 08 project solution in the supported Power Automate solution experience.
2. Select **New > Automation > Cloud flow > Automated**.
3. Name the flow meaningfully and select the supported Dataverse row-change trigger.
4. Review each connector, connection reference, owner/run identity, data permission, entitlement, and environment policy.
5. Obtain activation/notification approval before saving/enabling the completed guarded flow.

Dataverse trigger registration has Callback Registration permissions distinct from deleting business requests. Have the administrator verify the documented minimum registration/data privileges, not grant broad business-record Delete access.

A connection reference points to a connection; it is not an exported password or proof the target environment has consent. Dataverse Run As/impersonation has specific requirements; do not enable delegation casually or assume actions always run as the person who changed the row.

**Expected result:** a solution-contained flow definition and reviewed identities/references, with missing consent/permissions explicitly Blocked.

**Microsoft Learn:** [Create a solution-aware flow](https://learn.microsoft.com/en-us/power-automate/create-flow-solution); [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference); [Dataverse registration and Run As](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger).

#### Step 4 - Filter, re-read, and claim before creating side effects

For the bounded example, configure **Modified**, the actual request table, and the narrowest approved scope. Use actual scalar logical column names in Select columns; lookup columns are not supported by that filter.

Configure eligibility using the stored field types/values, not English Choice labels pasted into an OData expression. Select columns is not a "value changed" guarantee: repeated updates containing the same value can still cause events.

Before approval creation:

1. Re-read the current row by its actual identifier.
2. Confirm authorized Requested state, nonblank attempt ID, and a match between current and triggering attempt.
3. Skip stale/ineligible/already-claimed attempts explicitly; do not label them newly approved.
4. Persist Processing state and the current Processing Attempt ID before external notifications.

For a small single-owner learning flow, reviewed trigger concurrency of one plus a fresh-state check can serialize its own runs. This serializes the whole flow, including approval waits, and is not a production-throughput or cross-flow exactly-once guarantee.

Multiple active workers, external resets, or uncertain write outcomes require a durable atomic claim/recovery strategy. Do not claim filtering or a plain read-then-write alone solves those races.

**Expected result:** no side effect before eligibility/claim checks, explicit duplicate/stale handling, and understood concurrency assumptions.

**Microsoft Learn:** [Scalar filters and repeated Dataverse updates](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger); [Concurrency/trigger optimization](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers); [Flow limits](https://learn.microsoft.com/en-us/power-automate/limits-and-config).

#### Step 5 - Create, track, and wait for the approval

Use the documented **Create an approval** action, persist its returned Approval ID, then **Wait for an approval** with that identifier. This separates creation from waiting so the approved recovery procedure can identify pending work.

For this learning example, configure one approved test manager, a supported approve/reject type, and permitted details. Map the actual case-sensitive connector result; multi-approver/custom-response designs need separate response/array semantics:

| Result | Business handling |
|---|---|
| `Approve` | Set Approved after any required allowed assignment/update succeeds and is verified |
| `Reject` | Record Rejected and the relevant decision information; do not treat it as technical failure |
| Unexpected response | Stop/report for review; never default to approval |
| Still waiting | Remain Processing with correlated approval identity; not a completed business outcome |

Use a validated configured assignee, not arbitrary user-supplied ownership or role data. Assignment is a separate authorized operation and does not grant a security role.

If approval creation or its identifier write has an uncertain outcome, investigate existing approvals/run evidence before retrying creation. A failed response is not proof no approval was sent.

**Expected result:** one correlated approval for the eligible attempt and explicit verified approval/rejection handling, without duplicate creation or automatic privilege/business-resolution claims.

**Microsoft Learn:** [Create/Wait actions and exact outcomes](https://learn.microsoft.com/en-us/connectors/approvals/); [Approval workflow guidance](https://learn.microsoft.com/en-us/power-automate/modern-approvals); [Update a Dataverse row](https://learn.microsoft.com/en-us/power-automate/dataverse/update).

#### Step 6 - Design failure, timeout, and recovery paths explicitly

| Handling area | Design |
|---|---|
| Try | Guarded reads/claims, approval actions, and verified business updates |
| Catch / Run after | Handle actual failures/timeouts, capture sanitized run/attempt/error information, and notify the approved owner |
| Final outcome | Technical failure remains failed, such as a supported Terminate - Failed outcome; do not return business success after failed work |

Attempt a Failed/Timed Out state update only where safe; if that write or notification fails, preserve the failure in run history/monitoring rather than inventing a saved state.

Use approved wait timeouts within current run/connector limits. Timing out the wait does not automatically prove the separate approval request was canceled; resolve outstanding approval IDs through the authorized recovery procedure.

Retries are appropriate only for safe/idempotent operations with known outcomes. Do not blindly retry approval creation, assignment, non-idempotent external actions, or reset Processing to Requested on every error.

**Expected result:** observable technical failures and timeout ownership, with bounded safe retries and recovery that does not duplicate or conceal work.

**Microsoft Learn:** [Run after, errors and retries](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling); [Run/wait limits](https://learn.microsoft.com/en-us/power-automate/limits-and-config); [Approval action behavior](https://learn.microsoft.com/en-us/connectors/approvals/).

#### Step 7 - Test outcomes, repeats, and failures on approved fixtures

| Test | Required observation |
|---|---|
| New valid attempt approved | One correlated approval and verified permitted final update/assignment |
| New valid attempt rejected | Rejected business outcome, no unintended approval/assignment |
| Missing connection/input/permission | Explicit blocked/failed work, not a fake success |
| Wait timeout | Timed-out handling and identified outstanding-approval recovery |
| Unrelated row update | No unintended approval side effect |
| Repeated update for the same attempt | No duplicate approval/notification work |
| Two queued/concurrent events for one attempt | Claim/state assumptions tested, not inferred from run count |
| Recovery after an uncertain external result | Existing approval checked before any new creation |
| Explicit new approved attempt | New stable identity and correct handling without replaying stale work |

Verify approval records, saved values/owner, run IDs, attempt IDs, and failure evidence—not just a green flow-run icon. Built-in request and final-outcome messages are different from unintended duplicate requests.

Saving/enabling/testing can send real messages or mutate data. If approved recipients or isolation are unavailable, keep the tests explicitly unperformed/Blocked.

**Expected result:** verified success/rejection/failure/repeat behavior within the stated assumptions, with no unexplained loops or duplicate side effects.

**Microsoft Learn:** [Approval testing](https://learn.microsoft.com/en-us/power-automate/modern-approvals); [Trigger/repeat behavior](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger); [Failure evidence](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling).

#### Step 8 - Complete the eight-item automation evidence pack

1. Approved business event, flow type, outcomes, recipients, and allowed mutations.
2. Actual control fields, stable attempt identity, trusted submission/state ownership.
3. Solution/flow name, connection references, owner/Run As, licenses/policies and privileges.
4. Trigger scope/scalar filters, fresh-state/claim logic, and concurrency/atomicity assumptions.
5. Approval ID correlation, exact outcome branches and verified allowed final updates.
6. Failure/timeout/retry/recovery design and actual observed evidence.
7. Normal, rejection, unrelated, repeat, race, timeout, and uncertain-outcome tests.
8. Run/attempt records, remaining gaps/owners, and Ready or Blocked status.

**Expected result:** an explained and tested learning automation, without undocumented activation, unsafe retries, guessed identities, or unverified exactly-once claims.

**Microsoft Learn:** [Solution-aware flow creation](https://learn.microsoft.com/en-us/power-automate/create-flow-solution); [Reliable error handling](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling); [Trigger design](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers).

#### Official references for this part

- [Flow types](https://learn.microsoft.com/en-us/power-automate/flow-types)
- [Solution-aware flows](https://learn.microsoft.com/en-us/power-automate/create-flow-solution)
- [Dataverse triggers, scalar filters, registration and Run As](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger)
- [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference)
- [Trigger and concurrency optimization](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers)
- [Approval workflow](https://learn.microsoft.com/en-us/power-automate/modern-approvals)
- [Approvals connector actions](https://learn.microsoft.com/en-us/connectors/approvals/)
- [Dataverse updates](https://learn.microsoft.com/en-us/power-automate/dataverse/update)
- [Error handling and retries](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling)
- [Flow limits](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Column types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields)

**Practice goal:** implement/test the approved request approval and permitted assignment workflow, then complete the eight evidence items with explicit identity, repeat, failure and recovery checks.

**Readiness check:** verify approval/rejection, saved updates, permissions, failures/timeouts and repeated events under documented concurrency/claim assumptions. Do not assume filters, retrying everything, green run history, or approval messages prove safe completed work.

## Stage 2 completion exercise

Use the approved learning environment, synthetic data, and agent/manager personas. Keep changes in the project solution; do not make production changes or broaden privileges merely to make a test pass.

1. Identify the publisher, prefix, solution, and included components.
2. Verify the data model and reconcile a small sample-data import.
3. Create and find a request through the configured forms and views.
4. Record allowed/denied actions for both personas, including protected columns.
5. Demonstrate a business rule's two condition branches and explain its scope.
6. Follow the business process flow, including incomplete steps and a category branch.
7. Run the assignment/approval flow and demonstrate approval, rejection, a failed action, and a repeated update.

**Completion evidence:** a working solution-contained application, a component inventory, and expected/actual test results. Explain why each rule, process, and cloud flow was chosen before moving to Stage 3 coding.

## 3 - Develop and Integrate

Choose the language and tools needed for your selected extensions, then build and test justified client/server logic and integrations. Compare PCF, Canvas/custom pages, and standard configuration rather than treating every technology as a compulsory build.

### 15 - Programming foundations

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

#### Start here

Programming turns an agreed requirement into **input, validation, a decision, and an observable result**. First learn those ideas in a small local program; connecting to Dynamics 365 is a separate step.

This walkthrough uses fictional request `LEARN-001`. Its `reference` is a learning label, **not a Dataverse row GUID**. `Normal`, `High`, `Queue`, and `Review` are local example strings, not assumed stored Choice values or application states.

The toy rule is: review a valid request when priority is High **or** hours open is at least 8; otherwise queue it. It does not save a row, assign an owner, enforce platform security, or replace an approved business requirement. No environment access, tenant login, app registration, deployment, or real customer data is needed.

#### Step 1 - Choose the next extension and the language it needs

| Selected next topic | Foundation to practice now | Do not assume |
|---|---|---|
| Part 16 client customization | JavaScript functions, events, objects, and asynchronous work | Browser code runs on every data-entry path or grants access |
| Parts 17-18 plug-ins/custom APIs | C# types, methods, classes, validation, and exceptions | A modern console project's target is a supported plug-in target |
| Part 19 integration | HTTP/JSON, identity/access concepts, and the selected client's language | A successful sign-in proves permission for an operation |
| Part 20 PCF | JavaScript foundations, TypeScript contracts/compiler feedback, and supported tooling | Every component needs its own framework or service |
| Part 21 Canvas/custom pages | Shared logic/data/security vocabulary, then relevant Power Fx/app guidance | Every app maker must first finish C#, PCF, and JavaScript |

1. Name the actual task you want to implement later.
2. Explain why standard configuration, a rule, or a flow is insufficient before choosing code.
3. Select the relevant language checkpoint. C# learners may use the C# equivalents below without first completing the JavaScript track.
4. Keep HTTP, debugging, source review, and safe handling of input/errors as shared foundations.

**Expected result:** a justified next module and language path, without treating every technology as a compulsory build.

**Microsoft Learn:** [Power Platform development choices](https://learn.microsoft.com/en-us/training/modules/get-started-power-platform-development/); [Plug-in development and target framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in); [PCF project prerequisites](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/create-custom-controls-using-pcf).

#### Step 2 - Prepare a safe local workspace and record the tools

Use an approved, user-owned learning folder, not a production solution or the website's source folder. Create only the small files needed for the selected path.

| Tool | Purpose | Evidence to record |
|---|---|---|
| VS Code and approved extensions | Edit, inspect diagnostics, and debug | Editor/extension versions and relevant license/policy approval |
| Node.js, when using the JavaScript example | Run local JavaScript and built-in tests | Installed version and the target project's supported version |
| Local TypeScript compiler, when selected | Check types before emitting JavaScript | Project/compiler version and type-check command |
| .NET SDK, when using C# | Build/run the local console example | Installed SDK and console target framework |
| Git | Review and track permitted source | Repository location, ignored files, and reviewed changes |
| Power Platform CLI, only when later work needs it | Supported project/solution tooling | Version and relevant extension/project requirements |

The editor edits source, a compiler checks/translates it, and a runtime executes the program. An SDK bundles development tools; its version is not the same thing as the target framework's supported APIs/runtime.

In a Windows terminal, inspect only the tools you need: `node --version`, `npm.cmd --version`, `dotnet --info`, `git --version`, or `pac --version`. A version check is not a reason to install everything or log into a tenant.

Current PCF setup guidance specifies Node.js LTS and Power Platform CLI tooling. Current plug-in guidance targets **.NET Framework**; recheck the supported target when starting Part 17. The C# console example here is a language exercise, not a plug-in project or deployment template.

Use approved installers/package sources and existing project conventions. Do not install an unknown package just because a command is missing. Keep credentials out of source, fixtures, terminal recordings, and screenshots. An ignore rule does not remove a secret already tracked by Git.

A .NET SDK's first run can initialize local tooling, including an HTTPS development certificate. This console exercise needs no web server or certificate trust; do not trust a certificate or change other settings merely to complete it.

**Expected result:** a reproducible local tool record, with missing tools/policies explicitly Blocked and no unapproved environment changes.

**Microsoft Learn:** [Node.js on Windows](https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-windows); [.NET CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet); [Development certificate behavior](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-dev-certs); [Power Platform CLI](https://learn.microsoft.com/en-us/power-platform/developer/cli/introduction); [Git foundations](https://learn.microsoft.com/en-us/training/modules/intro-to-git/).

#### Step 3 - Recognize values, types, objects, and collections

Start with this JavaScript fixture in `foundations.test.cjs`:

```javascript
const request = {
  reference: "LEARN-001",
  priority: "Normal",
  hoursOpen: 5
};
```

| Concept | Beginner meaning | Example/check |
|---|---|---|
| Variable | A name referring to a value | `request` refers to the fixture |
| String | Text, not a number merely because it contains digits | `"5"` is different from `5` |
| Number | A numeric value used in calculations/comparisons | `hoursOpen` is 5 |
| Boolean | True or false | Whether priority equals `"High"` |
| Object/class instance | Related named values | Reference, priority, hours open |
| Array/collection | A group of values/records; arrays and lists preserve order, but not every collection guarantees it | Several synthetic requests to inspect in a loop |
| Missing/null value | No usable value has been supplied | Must be distinguished from a valid zero |
| Event | A notification that an action/change occurred | A form load or field change in Part 16; no handler is registered here |

In JavaScript, `const` prevents reassigning the variable; it does not make the object's properties immutable. Prefer strict comparisons and deliberately validate external values rather than relying on automatic conversion.

In C#, distinguish `string`, `bool`, and numeric types such as `int`/`double`. The C# model in Step 4 uses `double?` for hours: `null` means missing, while `0` is an actual numeric value. A class defines a shape; an instance holds the particular request's values.

Write down each field's required type and allowed values. Predict the result before running it: numeric `5 + 3` is 8; JavaScript string `"5" + 3` is `"53"`. Neither a type name nor a field's display label supplies business validation.

**Expected result:** a three-field synthetic fixture and an explained distinction between text/numbers, collections, and missing/zero values.

**Microsoft Learn:** [JavaScript variables, types, and arrays](https://learn.microsoft.com/en-us/shows/beginners-series-to-javascript/); [First C# code and variables](https://learn.microsoft.com/en-us/training/paths/get-started-c-sharp-part-1/); [C# type system](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/).

#### Step 4 - Build one small function with explicit validation

A function or method receives input, performs a defined operation, and returns a result or reports a failure. Keep this decision separate from file, network, or Dataverse writes.

Add this function beneath the JavaScript fixture:

```javascript
function getRoute(input) {
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("request must be an object");
  }
  if (typeof input.reference !== "string" || input.reference.trim() === "") {
    throw new TypeError("reference must be nonblank text");
  }
  if (input.priority !== "Normal" && input.priority !== "High") {
    throw new TypeError("priority must be Normal or High");
  }
  if (typeof input.hoursOpen !== "number" ||
      !Number.isFinite(input.hoursOpen) || input.hoursOpen < 0) {
    throw new TypeError("hoursOpen must be a finite nonnegative number");
  }
  return input.priority === "High" || input.hoursOpen >= 8 ? "Review" : "Queue";
}
```

Call `getRoute(request)` and explain why it returns `Queue`. High priority with 5 hours returns `Review`; Normal priority at exactly 8 hours also returns `Review`. Values below 8 are not the same boundary case as exactly 8.

For the C# path, use an approved local console project and replace its program with this equivalent. Do not put it into a plug-in assembly:

```csharp
using System;

public class LearningRequest
{
    public string Reference { get; set; } = "";
    public string Priority { get; set; } = "";
    public double? HoursOpen { get; set; }
}

public static class Program
{
    public static void Main()
    {
        var request = new LearningRequest
        {
            Reference = "LEARN-001", Priority = "Normal", HoursOpen = 5
        };
        Console.WriteLine(GetRoute(request));
    }

    public static string GetRoute(LearningRequest? request)
    {
        if (request is null)
            throw new ArgumentNullException(nameof(request));
        if (string.IsNullOrWhiteSpace(request.Reference))
            throw new ArgumentException("reference must be nonblank text");
        if (request.Priority != "Normal" && request.Priority != "High")
            throw new ArgumentException("priority must be Normal or High");
        if (!request.HoursOpen.HasValue)
            throw new ArgumentException("hoursOpen is required");
        double hours = request.HoursOpen.Value;
        if (double.IsNaN(hours) || double.IsInfinity(hours) || hours < 0)
            throw new ArgumentException("hoursOpen must be a finite nonnegative number");
        return request.Priority == "High" || hours >= 8 ? "Review" : "Queue";
    }
}
```

This console prints `Queue`. For either language, test more than one fixture with an array/collection and a loop. Reject blank references, unsupported priority strings, and invalid hours; do not silently turn them into valid defaults.

**Expected result:** a reusable local decision function with the three specified successful outcomes and explicit invalid-input errors.

**Microsoft Learn:** [JavaScript functions, logic, and loops](https://learn.microsoft.com/en-us/shows/beginners-series-to-javascript/); [C# methods](https://learn.microsoft.com/en-us/dotnet/csharp/methods); [C# classes and instances](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes).

#### Step 5 - Add type contracts and understand their limits

For the TypeScript path, describe the same fixture in a separate TypeScript file:

```typescript
interface LearningRequest {
  reference: string;
  priority: "Normal" | "High";
  hoursOpen: number;
}

const typedRequest: LearningRequest = {
  reference: "LEARN-001",
  priority: "Normal",
  hoursOpen: 5
};

console.log(typedRequest.reference);
```

1. Run the configured local type-check command.
2. Change `hoursOpen: 5` to `hoursOpen: "5"` and confirm the compiler reports an incompatible type.
3. Restore the number and confirm the type check succeeds.
4. Explain why negative numbers and blank strings still need runtime/business validation: the declared types alone allow them.

An interface describes a contract; it does not fetch data or validate JSON at runtime. Do not use `any` or a cast to disguise invalid input. Validate unknown external data before treating it as the declared shape.

For the C# path, temporarily change the console fixture's `HoursOpen = 5` to `HoursOpen = "5"` and build. Confirm the incompatible-assignment diagnostic, restore the number, and rebuild successfully. Explain the model's properties, the nullable hours value, and the method's parameter/return types. Read how an interface can define methods/properties implemented by a class; the small static console example does not need another abstraction merely to demonstrate the decision.

Learn how modules/imports or C# namespaces/dependencies organize code. Keep reusable logic separate from an event handler: later, the handler should call the logic, not duplicate it. This part does not yet wire form events or PCF lifecycle methods.

**Expected result:** a demonstrated compiler error and successful correction on the selected path, plus runtime guards that are not replaced by type declarations.

**Microsoft Learn:** [PCF TypeScript implementation context](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/implementing-controls-using-typescript); [C# interfaces](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces).

**Official language reference:** [TypeScript everyday types and interfaces](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html).

#### Step 6 - Debug a failure and await asynchronous work

First reproduce one precise runtime failure: whitespace-only reference text in either language, or string hours `"5"` in JavaScript. Put a breakpoint at the relevant validation check, inspect the value/type, step through the branch, and record the error location and call stack. Correct the fixture, then rerun the same case. In C#, a string hours assignment fails compilation, while a string in JSON can fail binding before the decision method is reached.

For JavaScript, add this **local-only** asynchronous stub beneath `getRoute`:

```javascript
async function readLocalRequest(shouldReject) {
  if (shouldReject) {
    throw new Error("Synthetic read failed");
  }
  return { ...request };
}
```

An `async` function returns a Promise. Awaiting the false case yields the fixture; awaiting the true case throws the declared failure. Use the Step 8 test runner to await both, including the rejection, rather than leaving an unobserved Promise. The stub performs no HTTP request.

For C#, add this class in a separate `LocalReads.cs` file in the local console/test project:

```csharp
using System;
using System.Threading.Tasks;

public static class LocalReads
{
    public static async Task<LearningRequest> ReadAsync(bool shouldReject)
    {
        await Task.Yield();
        if (shouldReject)
            throw new InvalidOperationException("Synthetic read failed");
        return new LearningRequest
        {
            Reference = "LEARN-001", Priority = "Normal", HoursOpen = 5
        };
    }
}
```

Await `LocalReads.ReadAsync(false)` and assert its reference; await the true case and assert the specific exception. Use an async test method, or change the console entry point to `public static async Task Main()` with the appropriate `System.Threading.Tasks` import before adding awaited calls. The earlier `void Main()` cannot contain `await`.

`Task.Yield()` introduces a scheduled continuation for this exercise; it is not a network request, delay guarantee, or retry implementation. In either language, do not treat unfinished work as a completed result or replace a failed read with an empty successful request.

In either language, distinguish input failure, missing configuration, and an external operation failure. Catch a specific failure only where it can be handled meaningfully; otherwise let it reach a boundary that reports a failed operation/test. Record sanitized diagnostic evidence, not tokens or complete real payloads.

**Expected result:** one reproduced/debugged input failure, one awaited success, and one explicitly observed asynchronous failure.

**Microsoft Learn:** [JavaScript asynchronous concepts](https://learn.microsoft.com/en-us/shows/beginners-series-to-javascript/); [Edge JavaScript debugging](https://learn.microsoft.com/en-us/microsoft-edge/devtools/javascript/); [C# debugging in VS Code](https://learn.microsoft.com/en-us/dotnet/core/tutorials/debugging-with-visual-studio-code); [C# asynchronous programming](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/); [Exceptions and handling](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/).

#### Step 7 - Read an HTTP/JSON contract without calling a tenant

An HTTP request has a method, a target URL, headers, and sometimes a body. A response has a status, headers, and usually a body. JSON is a text format; a JavaScript object or C# instance is an in-memory value. REST is an API architectural style involving resources and operations, not another name for JSON or an authentication mechanism.

Use this saved **fictional response fixture**, not a live Dataverse URL:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"reference":"LEARN-001","priority":"Normal","hoursOpen":5}
```

1. Identify status and content type separately from the body.
2. Parse only the JSON body, not the HTTP status/header lines.
3. Validate required values and types, then run the local decision: `Queue`.
4. Try malformed JSON, a missing hours value, and a numeric string instead of a number. Record parsing/binding versus business-validation failures separately.

JavaScript parsing does not prove the object meets the contract. For this C# fixture, use `JsonSerializer.Deserialize<LearningRequest>` with a new `JsonSerializerOptions` setting `PropertyNameCaseInsensitive = true` to map its camel-case names, then validate the result through `GetRoute`. A class alone does not prove required values were supplied; the nullable hours property prevents confusing missing hours with valid zero. Leave numeric handling strict rather than enabling string-to-number coercion merely to make the negative case pass.

| Example status | What to investigate | What it does not prove |
|---|---|---|
| 200 | Successful HTTP response and the expected body contract | A valid business result or permission for another operation |
| 400 | Invalid request/input according to that API | That retrying the unchanged request will fix it |
| 401 | Missing, invalid, or unacceptable authentication credentials | That a new token will grant every data permission |
| 403 | Refusal/access policy for the requested operation | That broader privileges should be granted to bypass it |
| 429 | Throttling and documented retry guidance | That unlimited retries or duplicate writes are safe |
| 500 | Server failure and correlation/diagnostic evidence | Whether a prior side effect completed |

Authentication establishes identity; authorization determines allowed operations. Neither the response fixture nor a local routing label tests Dataverse roles. Real Web API requests use documented endpoints, identifiers, identity/access, and OData conventions in Part 19; this flat example is not a Dataverse wire contract.

**Expected result:** an explained valid response and explicit malformed/missing/wrong-type failures, with authentication and authorization kept distinct.

**Microsoft Learn:** [HTTP status codes](https://learn.microsoft.com/en-us/dotnet/api/system.net.httpstatuscode); [JSON deserialization and options](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/deserialization); [Authentication versus authorization](https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization); [Dataverse Web API conventions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview).

#### Step 8 - Run the checks and complete the eight-item evidence pack

For JavaScript, place this block after the fixture, `getRoute`, and `readLocalRequest` in the **same** `foundations.test.cjs` file. With the approved Node.js installation, run `node --test foundations.test.cjs`. It needs no additional test package.

```javascript
const assert = require("node:assert/strict");
const { test } = require("node:test");

test("synthetic request foundations", async () => {
  assert.equal(getRoute(request), "Queue");
  assert.equal(getRoute({ ...request, priority: "High" }), "Review");
  assert.equal(getRoute({ ...request, hoursOpen: 8 }), "Review");
  assert.throws(() => getRoute({ ...request, reference: " " }), /reference/);
  assert.throws(() => getRoute({ ...request, priority: "Other" }), /priority/);
  assert.throws(() => getRoute({ ...request, hoursOpen: -1 }), /hoursOpen/);
  assert.throws(() => getRoute({ ...request, hoursOpen: "5" }), /hoursOpen/);
  assert.equal((await readLocalRequest(false)).reference, "LEARN-001");
  await assert.rejects(readLocalRequest(true), /Synthetic read failed/);
});
```

The runner should report **one passing test containing nine checks**. Unexpected exceptions or failed assertions must produce a failed test, not a printed success label.

For C#, run equivalent successful/invalid cases with the approved project's test convention and awaited task assertions. String hours should be rejected at the JSON/type boundary, not manually converted. Add the malformed/missing JSON cases from Step 7; keep expected and actual outcomes visible.

| Required local case | Expected outcome |
|---|---|
| Normal priority, 5 hours | Queue |
| High priority, 5 hours | Review |
| Normal priority, exactly 8 hours | Review |
| Whitespace-only reference | Explicit reference error |
| Unsupported priority | Explicit priority error |
| Negative hours | Explicit hours error |
| String hours `"5"` | Type/binding/input error, not a valid number |
| Awaited local read success | LEARN-001 returned |
| Awaited local read failure | Synthetic failure observed by the test |

Finish these eight evidence items:

1. Selected next module/language and why code is appropriate.
2. Approved local tool versions, project location, and target-framework distinction.
3. Synthetic fixture, required fields, allowed values, and missing/zero semantics.
4. Reusable decision code with the exact priority/8-hour boundary.
5. Compiler diagnostics/correction and remaining runtime validation.
6. Debugging evidence plus awaited success/failure outcomes.
7. HTTP/JSON cases and the identity-versus-access explanation.
8. Test command/results, reviewed source with no credentials, and Ready or Blocked status.

The relevant language checkpoint is complete only when its tests actually run and the learner explains the outcomes. Reading the examples, a green editor icon, or another learner's test output is not completion evidence.

**Expected result:** a reproducible, explained local evidence pack, ready for the selected extension without claiming a deployment or live API test.

**Microsoft Learn:** [C# unit-testing workflow](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-with-mstest); [Git source review foundations](https://learn.microsoft.com/en-us/training/modules/intro-to-git/); [JavaScript learning exercises](https://learn.microsoft.com/en-us/shows/beginners-series-to-javascript/).

**Official runtime references:** [Node.js assertions](https://nodejs.org/api/assert.html); [Node.js built-in test runner](https://nodejs.org/api/test.html).

#### Official references for this part

- [Power Platform extension choices](https://learn.microsoft.com/en-us/training/modules/get-started-power-platform-development/)
- [Plug-in target/tooling guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in)
- [PCF project/tool prerequisites](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/create-custom-controls-using-pcf)
- [Node.js on Windows](https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-windows)
- [.NET CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet)
- [Development certificate behavior](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-dev-certs)
- [Power Platform CLI](https://learn.microsoft.com/en-us/power-platform/developer/cli/introduction)
- [JavaScript beginner series](https://learn.microsoft.com/en-us/shows/beginners-series-to-javascript/)
- [C# first-code exercises](https://learn.microsoft.com/en-us/training/paths/get-started-c-sharp-part-1/)
- [C# types](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/)
- [C# methods](https://learn.microsoft.com/en-us/dotnet/csharp/methods)
- [C# classes](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes)
- [PCF TypeScript context](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/implementing-controls-using-typescript)
- [C# interfaces](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces)
- [TypeScript Handbook - official language documentation](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [JavaScript debugging](https://learn.microsoft.com/en-us/microsoft-edge/devtools/javascript/)
- [C# debugging](https://learn.microsoft.com/en-us/dotnet/core/tutorials/debugging-with-visual-studio-code)
- [C# asynchronous programming](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/)
- [C# exceptions](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/)
- [HTTP status codes](https://learn.microsoft.com/en-us/dotnet/api/system.net.httpstatuscode)
- [JSON deserialization](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/deserialization)
- [Authentication versus authorization](https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization)
- [Dataverse Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview)
- [Git foundations](https://learn.microsoft.com/en-us/training/modules/intro-to-git/)
- [C# unit testing](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-with-mstest)
- [Node.js assertions - official runtime documentation](https://nodejs.org/api/assert.html)
- [Node.js test runner - official runtime documentation](https://nodejs.org/api/test.html)

**Practice goal:** complete the selected language's local decision, type/debugging, asynchronous, HTTP/JSON, and test exercises, then assemble the eight evidence items.

**Readiness check:** explain and test the valid/invalid cases and the exact 8-hour boundary; observe failures explicitly, distinguish identity from access, review credential-free source, and record any gaps. A C# learner need not complete every JavaScript exercise first. Live connections, form events, plug-in registration, and PCF deployment require their separate later labs and approval.

### 16 - Client-side customization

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

**Planned topics:**

- **Form scripting:** JavaScript web resources, execution/form context, events, attributes, controls, and notifications.
- **On-demand behavior:** supported navigation and a permission-aware, read-only account snapshot command.
- **Safe verification:** configuration before code, explicit errors, asynchronous context limits, local tests, and actual non-admin form tests.

#### Start here

Client-side JavaScript customizes the **model-driven app experience where it is registered**. It is not a security boundary or proof that a rule applies through imports, APIs, other forms, or background operations.

This part has two bounded examples:

- A synchronous reminder when the approved **Request Stage** is Resolved and **Resolution Summary** is blank. It changes no values and does not block saving.
- A separately invoked command that reads only the selected Account's name and shows an explicitly labeled snapshot. It does not update the request or account.

Reuse the actual custom Choice/text columns from Part 12; do not substitute the system Status, Status Reason, or a business-process-flow stage. All code/schema names here are teaching examples. Obtain approval before creating resources, registering handlers/commands, publishing, or reading even synthetic environment records. Without that approval, complete local mock tests and mark environment work Blocked.

#### Step 1 - Decide whether configuration can meet the requirement

| Requirement | First option to investigate | Boundary |
|---|---|---|
| Show related account information continuously | Standard form/quick view configuration | May avoid a script and a custom command entirely |
| Show/hide or require a supported field conditionally | Business rule and form configuration | Review scope and existing Part 12 behavior |
| Show a small, deliberately nonblocking reminder | Documented form notification, if code is justified | Not table validation or authorization |
| Run a user-selected action | Standard command, Power Fx, or JavaScript action | Visibility is not data permission |
| Enforce a rule across entry points | Appropriate table/server mechanism | Not a browser-only handler |

For the learning exercise, agree that the first example is **advisory only**. Existing Part 12 requirements/table validation remain independent; do not disable them to make a demonstration save succeed.

Justify the second example only when an **on-demand snapshot** is useful and a quick view/standard command does not meet the approved interaction. If configuration suffices, record that decision rather than installing redundant production code. Power Fx is a supported modern-command option within its documented functions/limitations; do not add JavaScript merely because it is available.

Avoid unsupported access to the host app's DOM, private/internal APIs, browser storage containing credentials, or copied administrative scripts. Use documented Client APIs, not `Xrm.Page` in new form scripts.

**Expected result:** two precise learning behaviors, their configuration alternatives, and explicit limits on security, validation, writes, and deployment.

**Microsoft Learn:** [Supported customizations](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/supported-customizations); [Quick view forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms); [Modern commanding](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview); [Power Fx commands](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/commanding-use-powerfx).

#### Step 2 - Prepare the actual schema, form, solution, and test scope

Record the approved environment, Part 08 solution/publisher, app, request table, main form, and non-admin test persona. Use a user-owned local source folder and synthetic fixtures.

| Dependency | Inspect and record | Do not guess |
|---|---|---|
| Request Stage | Actual logical name and single-Choice type | A display label, system Status, or BPF stage is not the column contract |
| Resolved option | Actual stored numeric Choice value | Neither `"Resolved"` nor a tutorial's sample number is the stored value |
| Resolution Summary | Actual logical name and text/multiline type | A missing attribute is not the same as an empty value |
| Customer lookup for the command | Actual logical name, lookup type, and supported targets | The column may be custom; do not assume `customerid` exists |
| Account read | Approved synthetic Account row and Read access | Being able to see a lookup label does not prove the subsequent read succeeds |
| Form/app scope | All main forms where the handler/command can run | Quick create, grids, mobile, and offline behavior are not automatically covered |

Put required attributes on the intended form and review field access for the test persona. An attribute is the data value exposed on the form; a control is a UI instance displaying it. One attribute can have multiple controls, and another form may not include it at all.

Use the approved prefix for JavaScript web resources, for example `learn_/scripts/requestGuidance.js` and `learn_/scripts/accountSnapshot.js` only if `learn` is the actual prefix. Record source version, names, dependencies, and a rollback plan. A solution is not an isolated sandbox; publishing can affect other users of the same form.

The code deliberately contains `REPLACE_...` logical-name placeholders and a `null` Resolved mapping. Configure them from verified metadata **before environment registration**. Local mocks may use clearly labeled synthetic names/values; those are not deployable metadata.

**Expected result:** an approved dependency/mapping sheet and test boundary, or a clear Blocked status without guessed names, values, or privileges.

**Microsoft Learn:** [JavaScript web resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources); [Attribute values and lookup shapes](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/getvalue); [Form context](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-form-context); [Create/edit web resources](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-web-resources).

#### Step 3 - Understand context and choose the right event

For a **form event**, request the execution context and call `executionContext.getFormContext()` during that event. A **main-form command** configured with `PrimaryControl` receives the form context directly; it is not the same parameter contract.

| Surface | Relevant behavior | This exercise |
|---|---|---|
| Form OnLoad | Runs on initial load and after a new row is first saved | Refresh the synchronous reminder |
| Request Stage OnChange | Usually follows a value change and loss of focus | Refresh the reminder |
| Resolution Summary OnChange | Reevaluate when the entered text changes | Clear or show the same owned reminder |
| Form OnSave | Has its own event arguments and save-mode behavior | Not registered by these examples |
| Main-form command | User explicitly chooses the action | Snapshot the lookup, then perform a separate asynchronous read |

`setValue` does **not** automatically fire OnChange. If other approved code changes a dependent value, explicitly design the refresh or `fireOnChange` behavior without recursion; the examples here do not call `setValue`.

OnChange is synchronous. Do not put an awaited network-dependent decision or a synchronous network request into this reminder. OnLoad/OnSave have documented opt-in asynchronous support with returned-Promise/time-limit requirements; a promise or `async` keyword alone is not a save-cancellation strategy. `preventDefault` for OnSave must be called synchronously, and this lab does not introduce save cancellation.

Do not retain execution/form context and assume it is still valid after an event, an `await`, or navigation. The command below copies only the selected GUID before starting its read, never uses form context afterward, and labels the result as that original selection's snapshot rather than current form state.

**Expected result:** an event/parameter map distinguishing synchronous guidance, deliberate commands, asynchronous lifetime, and independent save behavior.

**Microsoft Learn:** [Execution context and asynchronous cautions](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context); [OnLoad](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onload); [OnChange](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/attribute-onchange); [OnSave](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onsave); [setValue](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/setvalue); [Command parameters](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/pass-data-page-parameter-ribbon-actions).

#### Step 4 - Write the synchronous, nonblocking reminder

Create the local source for the request-guidance web resource. Replace the three configuration values only with the approved mappings. Keep the namespace distinct from existing libraries.

```javascript
var LearningRequestGuidance = (function () {
  "use strict";
  const stageColumn = "REPLACE_REQUEST_STAGE_LOGICAL_NAME";
  const summaryColumn = "REPLACE_RESOLUTION_SUMMARY_LOGICAL_NAME";
  const resolvedValue = null;
  const notificationId = "learning.request.resolution";

  function needsSummary(stage, summary, resolved) {
    if (!Number.isInteger(resolved)) {
      throw new TypeError("Configure the numeric Resolved option.");
    }
    if (stage !== null && !Number.isInteger(stage)) {
      throw new TypeError("Request Stage must be a single Choice value.");
    }
    if (summary !== null && typeof summary !== "string") {
      throw new TypeError("Resolution Summary must be text.");
    }
    return stage === resolved && (summary === null || summary.trim() === "");
  }

  function notify(form, text, level) {
    if (level === "ERROR") console.error("LEARN-GUIDANCE: " + text);
    if (!form.ui.setFormNotification(text, level, notificationId)) {
      throw new Error("The learning form notification could not be displayed.");
    }
  }

  function refresh(executionContext) {
    if (!executionContext ||
        typeof executionContext.getFormContext !== "function") {
      throw new Error("Register refresh with execution context as first parameter.");
    }
    const form = executionContext.getFormContext();
    const stage = form.getAttribute(stageColumn);
    const summary = form.getAttribute(summaryColumn);
    if (!stage || !summary) {
      notify(form, "Learning guidance setup is incomplete: verify both form columns.", "ERROR");
      return;
    }
    const stageValue = stage.getValue();
    const summaryValue = summary.getValue();
    let missing;
    try {
      missing = needsSummary(stageValue, summaryValue, resolvedValue);
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      notify(form, error.message, "ERROR");
      return;
    }
    form.ui.clearFormNotification(notificationId);
    if (missing) {
      notify(form, "Add a resolution summary before completing this request. This is a reminder, not save validation.", "WARNING");
    }
  }

  return { needsSummary, refresh };
})();
```

The small helper is independently testable. It treats null, empty, and whitespace-only summary text as blank, but only shows the reminder for the actual Resolved option. An unset stage clears this reminder; existing required-field/business validation still applies separately.

The handler uses one stable notification ID, clears only its own previous message, and reports missing dependencies or invalid configuration explicitly. Repeated refreshes must not accumulate messages or alter other scripts' notifications.

`formContext.ui.setFormNotification` is form-level feedback. It is **not** the control-level `setNotification` method, which can block form saving. Do not substitute the latter and accidentally create a hidden/unfixable validation error. This handler neither sets required levels nor saves, changes values, calls data APIs, or cancels an event.

**Expected result:** an explainable, locally tested reminder whose configuration errors are visible and whose valid behavior is strictly advisory.

**Microsoft Learn:** [Form notifications](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/setformnotification); [Clear a form notification](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/clearformnotification); [Control notification/save-blocking distinction](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/controls/setnotification).

#### Step 5 - Register only the intended handlers and publish deliberately

Perform these actions only in the approved learning environment:

1. In the project solution, create or update the JavaScript web resource from the reviewed local source; verify its actual name, type, content, and dependencies.
2. Save/publish that resource with approval, then add it to the intended request main form's libraries.
3. Configure the following enabled handlers with the function name **without parentheses**:

| Registration | Function | Required argument |
|---|---|---|
| Form OnLoad | `LearningRequestGuidance.refresh` | Pass execution context as first parameter |
| Actual Request Stage column OnChange | `LearningRequestGuidance.refresh` | Pass execution context as first parameter |
| Actual Resolution Summary column OnChange | `LearningRequestGuidance.refresh` | Pass execution context as first parameter |

4. Do not register this function on OnSave, grid events, or quick-create forms merely by copying the main-form configuration.
5. Use these designer registrations once; do not also add the same handlers dynamically on every load. Review ordering/dependencies against existing business rules and scripts.
6. Save/publish the intended form and any changed app components. Open the correct app/form as the non-admin test persona and verify the loaded library/version, parameters, and actual behavior.

Saving a local file, uploading a library, associating it with a form, and publishing are different steps. If an expected handler does not run, inspect scope, enabled state, exact function/library names, load/version, and context setting before adding duplicate registrations or broad privileges.

**Expected result:** three documented registrations in the approved form, with verified runtime invocation or an explicit unperformed/Blocked record.

**Microsoft Learn:** [Configure form event handlers](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-event-handlers-legacy); [JavaScript resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources); [Form events](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/events-forms-grids).

#### Step 6 - Add a separate, read-only account snapshot command

Create the second local library with the actual customer-lookup logical name. This bounded command supports **Account only**; a Contact selection needs a separately designed table/column contract, not an Account query with the wrong GUID.

```javascript
var LearningAccountSnapshot = (function () {
  "use strict";
  const customerColumn = "REPLACE_CUSTOMER_LOOKUP_LOGICAL_NAME";

  function dialog(text) {
    return Xrm.Navigation.openAlertDialog({
      title: "Learning account read",
      text: text
    }).catch(function (error) {
      console.error("LEARN-ACCOUNT-DIALOG-FAILED");
      throw error;
    });
  }

  function blocked(text, code) {
    console.error(code);
    return dialog(text);
  }

  async function readAccount(accountId) {
    let account;
    try {
      account = await Xrm.WebApi.retrieveRecord("account", accountId, "?$select=name");
    } catch (error) {
      const code = error && Number.isInteger(error.errorCode)
        ? error.errorCode : "not supplied";
      console.error("LEARN-ACCOUNT-READ-FAILED", code);
      return dialog("The account read failed. Access may be denied, the row may be unavailable, or a request error may have occurred. No data was changed; ask the learning owner to review the error code.");
    }
    if (!account || typeof account.name !== "string" || account.name.trim() === "") {
      return blocked("The response did not contain a readable account name. No data was changed.", "LEARN-ACCOUNT-NAME-UNAVAILABLE");
    }
    return dialog("Account selected when the command started:\n" + accountId +
      "\nName: " + account.name +
      "\nRead-only snapshot. Changing the form does not retarget this request.");
  }

  function show(primaryControl) {
    if (!primaryControl || typeof primaryControl.getAttribute !== "function") {
      return blocked("Configure this main-form command with PrimaryControl.", "LEARN-ACCOUNT-CONTEXT-MISSING");
    }
    const attribute = primaryControl.getAttribute(customerColumn);
    if (!attribute) {
      return blocked("The configured customer lookup is missing from this form.", "LEARN-ACCOUNT-COLUMN-MISSING");
    }
    const values = attribute.getValue();
    if (values === null || (Array.isArray(values) && values.length === 0)) {
      return dialog("No customer is selected. Select an approved synthetic Account first. No data was read.");
    }
    if (!Array.isArray(values) || values.length !== 1 || !values[0]) {
      return blocked("The lookup is not a supported single-record selection.", "LEARN-ACCOUNT-LOOKUP-INVALID");
    }
    const selected = values[0];
    if (selected.entityType !== "account") {
      return dialog("This learning command supports Account selections only. No data was read.");
    }
    if (typeof selected.id !== "string") {
      return blocked("The selection has no usable record identifier.", "LEARN-ACCOUNT-ID-INVALID");
    }
    const id = selected.id.startsWith("{") && selected.id.endsWith("}")
      ? selected.id.slice(1, -1) : selected.id;
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
      return blocked("The selection identifier is not a GUID.", "LEARN-ACCOUNT-ID-INVALID");
    }
    return readAccount(id);
  }

  return { show };
})();
```

`retrieveRecord` takes the table **logical name**, actual row GUID, and query options. The minimal `$select=name` avoids retrieving unrelated columns. It uses the supported client identity/data-access surface; there are no embedded credentials or attempts to bypass row/column permissions.

The command snapshots the selected Account's GUID synchronously and passes only that string to a separate asynchronous function. It never uses retained form context after the read and never writes an old result into a newly selected customer/form. A slow response is explicitly a snapshot for the original GUID, not a live panel or a claim that the current selection is unchanged. Test that interaction and label; a live-updating panel needs a separate lifecycle/cancellation design.

The read's failure boundary reports a sanitized platform error code, not customer payloads/tokens/raw exception messages. Do not assume every rejected request is access denied or that an error code is an HTTP status. Dialog failures are logged and rethrown, not reported as successful reads.

`Xrm.WebApi.updateRecord` performs a server write; `attribute.setValue` changes a form value. Neither appears in these examples. An update lab would require separate authorization, payload, dirty-form/stale-data handling, save/automation impact, and success/failure verification. Do not add a write or automatic retry to make this read exercise look useful.

**Expected result:** a permission-aware read-only command with explicit missing/unsupported/failed outcomes and no retained form context, fabricated name, or data changes.

**Microsoft Learn:** [retrieveRecord and select](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrieverecord); [Alert dialog](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/openalertdialog); [Lookup values](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/getvalue); [Context lifetime](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context); [updateRecord/write boundary](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/updaterecord).

#### Step 7 - Wire the command and test helper, form, and identity boundaries

After local tests and explicit publishing/read approval, add the second web resource to the approved solution. In the app designer, edit the request table's **Main form** command bar:

1. Create a clearly labeled action, for example **Show account snapshot**, with an accessible tooltip explaining that it is read-only/on-demand.
2. Choose the supported JavaScript action, select the second library, and use `LearningAccountSnapshot.show` without parentheses.
3. Pass **PrimaryControl** as the form-context parameter, not a form-event execution context or a grid selection.
4. Save/publish the command and affected app components; test that app and main-form location as the non-admin persona.
5. Verify behavior on every applicable main form. Do not assume an app-scoped command exists in all apps or that hiding it grants/revokes data access.

Use the project's existing test convention. Local mocks can verify function behavior and API calls, but cannot prove actual Dataverse access, loaded resources, or designer wiring. With Node.js, a local test fixture can evaluate each library with a mocked `Xrm` and form surface; do not paste a mocked `Xrm` object into a real app.

For a first local helper test, save the Step 4 source as `requestGuidance.js`. Beside it, create `requestGuidance.test.cjs` with the following code and run `node --test requestGuidance.test.cjs` from that folder. It needs no tenant connection or extra test package.

```javascript
const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const scope = vm.createContext({});
vm.runInContext(fs.readFileSync("requestGuidance.js", "utf8"), scope);

test("resolution reminder helper", () => {
  const resolved = 900000001;
  const needs = scope.LearningRequestGuidance.needsSummary;
  assert.equal(needs(resolved, null, resolved), true);
  assert.equal(needs(resolved, " ", resolved), true);
  assert.equal(needs(resolved, "Synthetic issue explained", resolved), false);
  assert.equal(needs(null, null, resolved), false);
  assert.throws(() => needs(resolved, null, null), /numeric Resolved/);
  assert.throws(() => needs("Resolved", null, resolved), /single Choice/);
  assert.throws(() => needs(resolved, 42, resolved), /must be text/);
});
```

Expect **one passing test with seven checks**. `900000001` is only this helper test's synthetic option number; do not copy it into the environment mapping. This test passes explicit arguments to the pure helper, so it does not prove that the configured `refresh` handler works. Extend tests with form/API mocks for the following matrix, then run the separately approved real-form tests.

At minimum, test these cases:

| Case | Expected evidence |
|---|---|
| Non-Resolved or unset stage | No owned resolution reminder; other messages remain |
| Resolved with null, empty, or whitespace-only summary | One warning, no value changes |
| Resolved with meaningful summary, or stage changed back | Owned warning clears |
| Missing columns, unconfigured Choice mapping, wrong value shape | Visible setup error; no silent no-op |
| Repeated form load/change | No duplicate handlers/messages or unexpected writes |
| Blank customer | Explanatory dialog; zero read calls |
| Unsupported Contact selection or malformed GUID | No Account read; explicit explanation |
| Approved readable Account | One call for exact GUID with `?$select=name`; labeled name snapshot |
| Denied/deleted/unavailable row or network/API failure | Failure feedback and sanitized code; no invented success |
| Missing/unreadable account name | Explicit unavailable-name feedback |
| Selection changes A to B while A's read is pending | A's result is labeled A; no access to the later form context or overwrite |
| Dialog rejects | Explicit diagnostic/rejected operation, not a completed-read success label |

Also test the wrong/missing command parameter and a main form without the lookup. A restricted persona may be unable to select a denied account at all; use an approved fixture/access test arrangement, never temporarily grant broad rights to manufacture a pass.

For the reminder, distinguish its advisory behavior from existing business rules/control notifications/server validation when observing save results. Inspect manual save/autosave and form refresh only with approval; this lab does not install an OnSave handler or itself bypass/block the platform save.

Use browser breakpoints to verify the event parameter, mapped values, handler invocation count, exact read options, and failure path. Inspect only permitted synthetic data and sanitize diagnostic records. Online main-form results do not certify quick-create, grids, offline, mobile, or cross-entry-point validation; mark unsupported/unperformed targets explicitly.

**Expected result:** separate local, designer/runtime, and non-admin access evidence with normal, negative, repeat, and delayed-response cases.

**Microsoft Learn:** [Command designer and JavaScript actions](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer); [Main-form command parameters](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/pass-data-page-parameter-ribbon-actions); [Debug JavaScript resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/debug-javascript-webresources); [Dataverse security](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

#### Step 8 - Complete the eight-item client-customization evidence pack

1. Approved UX requirements and why configuration/quick views/Power Fx did or did not meet them.
2. Environment, solution, app/form scope, exact logical names/types, stored Resolved value, and test personas.
3. Reviewed local source/resource versions, namespaces, dependencies, and no credentials.
4. Three handler registrations, library/function/context settings, no duplicate/dynamic additions, and publish evidence.
5. Notification behavior, null/whitespace/repeat cases, and distinction from blocking/table validation.
6. Command definition, Main form/PrimaryControl wiring, exact read/selection contract, and context-lifetime explanation.
7. Local results plus actual form/access/failure/delayed-response results, with unperformed targets marked honestly.
8. Sanitized diagnostics, known limitations, owner-approved rollback, and Ready or Blocked status.

Rollback means reviewing/removing or disabling only the relevant registrations/command and restoring the approved resource/form version through the project's solution process. Do not delete shared resources with active dependencies or alter security/business rules as a shortcut.

Completion does not mean merely seeing the button or obtaining a green helper test. Without approved environment tests, this remains **locally verified only**, not a deployed/accepted form customization. No actual environment operations have been performed by writing this lesson.

**Expected result:** a reproducible client-customization record with correct scope, supported APIs, meaningful user feedback, and explicit deployment/testing gaps.

**Microsoft Learn:** [Event-handler configuration](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-event-handlers-legacy); [Command actions and publishing](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer); [Web-resource dependency limitations](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources); [Supported customization boundaries](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/supported-customizations).

#### Official references for this part

- [Supported customization boundaries](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/supported-customizations)
- [Quick view forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms)
- [Modern commanding overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview)
- [Power Fx commands](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/commanding-use-powerfx)
- [JavaScript web resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/script-jscript-web-resources)
- [Create/edit web resources](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-web-resources)
- [Form context](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-form-context)
- [Execution context and asynchronous lifetime](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context)
- [Attribute values and lookup shapes](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/getvalue)
- [Attribute setValue and event behavior](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/attributes/setvalue)
- [Form OnLoad](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onload)
- [Column OnChange](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/attribute-onchange)
- [Form OnSave and asynchronous requirements](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onsave)
- [Form notifications](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/setformnotification)
- [Clearing owned form notifications](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui/clearformnotification)
- [Control notifications and save blocking](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/controls/setnotification)
- [Configure form event handlers](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/configure-event-handlers-legacy)
- [Events in forms and grids](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/events-forms-grids)
- [Command parameters and PrimaryControl](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/pass-data-page-parameter-ribbon-actions)
- [Command designer/JavaScript actions](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer)
- [retrieveRecord, query options, and failures](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrieverecord)
- [updateRecord/write boundary](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/updaterecord)
- [Alert dialogs](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/openalertdialog)
- [Debugging JavaScript web resources](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/debug-javascript-webresources)
- [Dataverse security](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds)

**Practice goal:** locally test justified request-form guidance and the read-only Account snapshot; register/publish/test them only with explicit environment approval, then complete the eight evidence items.

**Readiness check:** verify actual mappings, event/command parameters, notification ownership, non-admin access, failure feedback, and delayed-response behavior. No unsupported host DOM access, retained asynchronous form context, client-only security claims, or unapproved data writes. Keep local-only results separate from runtime acceptance.

### 17 - Plug-ins and server-side logic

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

**Planned topics:**

- **Server foundations:** pipeline stages, transactions, execution identity, and supported plug-in tooling.
- **Validation example:** merge sparse request values with a pre-image, then reject an invalid resolution without issuing another write.
- **Verification:** precise registrations, local tests, actual form/import/API evidence, tracing, repeats, and performance.

#### Start here

A Dataverse plug-in is server-side .NET code invoked by a **registered message-processing step**. Compiling a class does not make it run; registering an assembly does not by itself define which message, table, stage, or identity invokes it.

Reuse the custom **Request Stage** single Choice and **Resolution Summary** text column from Part 12. The learning policy is:

> When the effective Request Stage is Resolved, Resolution Summary must contain non-whitespace text.

This is not a system Status/Status Reason transition, a BPF stage, an approval, or a call to a standard Case-resolution message. Use a synthetic request on the approved custom table, not a Dynamics application table with different lifecycle rules.

This lesson includes local code/tests and an **approval-gated registration lab**. Creating steps, enabling tracing, importing fixtures, changing records, and testing through APIs all need explicit approval. Authoring the lesson performs none of those environment actions.

#### Step 1 - Justify the server rule and bound the supported operations

| Mechanism | Appropriate question | Limit for this example |
|---|---|---|
| Standard configuration/table business rule | Can supported declarative validation meet the complete requirement? | Prefer it when it suffices; review Part 12 rather than duplicate it |
| Part 16 form reminder | How can the user get immediate guidance? | Browser-only guidance does not enforce imports/API operations |
| Cloud flow/asynchronous step | What can happen after the original operation? | A later failure cannot reject an already committed original save |
| Synchronous plug-in | Must the current supported write fail when the policy is violated? | Requires correct message/table/stage/image configuration and testing |
| Custom API | Is a named reusable business operation required? | Covered separately in Part 18 |

For this lab, document why whitespace-aware validation and effective values across the selected entry points need code. Do not remove existing business rules or grant broader privileges merely to make the plug-in appear responsible for a result.

The bounded implementation handles **Create and Update** on the approved custom standard table. An import or client request is covered only when its actual operation reaches that pipeline without authorized bypass. Microsoft documents merged single/bulk message pipelines, but bulk operations still require their own table/client tests; do not register this single-Target adapter directly on a `Targets` collection message.

Review defaults, earlier/later plug-ins, specialized operations, concurrent writers, and privileged bypass. In particular, verify that an omitted Request Stage on Create has an approved **non-Resolved default** and that no later component changes either policy field after this check. Otherwise extend/review the design before deployment. This is not a proof of a database-wide invariant under every privileged or concurrent code path.

**Expected result:** an agreed server-validation requirement, selected entry points, known pipeline dependencies, and a justified configuration-versus-code decision.

**Microsoft Learn:** [Plug-in/event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework); [Exception behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions); [Single/bulk plug-in pipelines](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plugin-multiple-operation); [Privileged bypass boundary](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/bypass-custom-business-logic).

#### Step 2 - Prepare the project, actual mappings, and execution identity

Record the environment, solution/publisher, custom table logical name, both column logical names/types, stored numeric Resolved value, existing defaults/data, and approved test personas. Display labels and sample Choice numbers are not executable metadata.

1. Use approved Power Platform tools/CLI or the project's existing plug-in template in a user-owned local source folder.
2. Verify the supported target, SDK package/version, build tooling, output assembly/package, and signing/dependency approach.
3. Keep the validation helper and adapter in the same plug-in project/namespace; exclude the console test entry point from the deployable project.
4. Build and review locally before any tenant login, registration, or push.

Current Microsoft guidance supports **.NET Framework 4.6.2 through 4.8** for plug-in assemblies and recommends **.NET Framework 4.8** for new plug-in projects. This is not a modern `.NET`/`.NET Core` plug-in target. Recheck the supported tooling/runtime guidance when building; a Part 15 console application's target is not automatically suitable.

`Microsoft.CrmSdk.CoreAssemblies` supplies SDK references. The platform supplies its core SDK assemblies at runtime; do not upload private copies or use ILMerge as a shortcut. Standalone assembly signing and dependent-assembly packaging have different documented rules. Follow the generated/project packaging approach rather than mixing them.

Use the approved **Calling User** step context for this exercise. Record `UserId` versus `InitiatingUserId` when diagnosing execution; they are not interchangeable under impersonation. The sample reads only Target/pre-image data and creates no organization service. If later logic must retrieve related data, deliberately create the service for the reviewed identity, request only needed columns, and test denied access. Do not silently switch to a privileged/system identity.

All `REPLACE_...` strings and the `null` Resolved mapping below must be configured from verified metadata before registration. Leave missing approval/tooling/mapping explicitly Blocked.

**Expected result:** a reproducible supported local build plan, verified schema/defaults, packaging record, and least-privilege execution-identity decision.

**Microsoft Learn:** [Write a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in); [Supported framework targets](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/supported-customizations); [Build/package constraints](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package); [Power Platform CLI plug-in commands](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/plugin); [Impersonation and identity](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user).

#### Step 3 - Understand pipeline stages, sparse Target values, and images

| Stage | What to understand | Decision for this bounded lab |
|---|---|---|
| PreValidation | Usually before the initial transaction; nested operations may already be in one | Microsoft generally recommends early rejection here when sufficient |
| PreOperation | Before the main operation, inside its transaction | The example checks the merged working values here; rejection causes rollback |
| MainOperation | Platform operation | Not a general custom validation registration point |
| PostOperation, synchronous | After the main operation but still in its transaction | Avoid a second Update merely to correct the same row |
| PostOperation, asynchronous | Separate later execution outside the original transaction | Not a gate that can reject the original committed write |

The example deliberately uses **synchronous PreOperation (20)** to study a minimal pre-image and Target together after any reviewed earlier preprocessing. This is a tradeoff, not a blanket recommendation: rejection here incurs rollback cost. If early validation is sufficient, design/test a PreValidation version instead; do not just move the step while leaving its code/assumptions unchanged. Inspect `IsInTransaction` rather than assuming all PreValidation executions are outside a transaction.

On Update, `Target` is a **sparse payload**, not a complete record. An absent key means "not supplied in this payload"; a key explicitly present with null means "clear this value." Never use null-coalescing to replace an explicit clear with the old value.

| Operation/input | Effective values to validate |
|---|---|
| Update supplies only Resolved stage | New stage plus existing summary from the pre-image |
| Update supplies only summary | Existing stage plus new summary, including an explicit null |
| Update supplies both | Both Target values take precedence |
| Create | Supplied values plus the reviewed default assumptions; there is no pre-image |

For Update, register a **Pre Image** with alias `Before`, selecting exactly the two policy columns. A pre-image is a snapshot supplied by the step configuration, not a live query. A Post Image is available only in the appropriate PostOperation context; it cannot replace the pre-image in this PreOperation adapter.

Null-valued columns can be absent from an image's attribute dictionary. Absence alone does not tell code whether the column was null or mistakenly excluded from the image projection. Inspect the actual registered image columns and test summary-only updates on an already Resolved row; merely finding an image named `Before` is insufficient.

**Expected result:** an explained stage/transaction choice and exact merge/image contract that preserves explicit nulls and does not invent existing values.

**Microsoft Learn:** [Pipeline stages/transactions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework); [Images, aliases, and availability](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in); [Execution context](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/understand-the-data-context); [Rejection/rollback guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions).

#### Step 4 - Write the independent validation helper

Save this source as `ResolutionRule.cs` in the local project. It has no Dataverse connection, SDK service, or external side effect:

```csharp
namespace Learning.Plugins
{
    public static class ResolutionRule
    {
        public static bool NeedsSummary(int? stage, string summary, int resolved)
        {
            return stage == resolved && string.IsNullOrWhiteSpace(summary);
        }
    }
}
```

Predict the outcomes before running tests:

| Stage | Summary | Expected result |
|---|---|---|
| Resolved | Null, empty, or whitespace-only | NeedsSummary is true; adapter must reject |
| Resolved | Meaningful synthetic text | False; this rule permits continuation |
| Open/non-Resolved | Blank | False; other requirements still apply |
| Unset | Blank | False; review Create default/required-field behavior separately |

The helper does not decode `OptionSetValue`, merge payloads, verify registration, authorize a user, or prove that a write committed. Those responsibilities belong to the adapter/platform and their own tests. Null stage here is not a way to guess a missing pre-image or an unreviewed server default.

**Expected result:** a small, explainable rule with deterministic blank/whitespace and stage behavior, independently testable without an environment.

**Microsoft Learn:** [C# methods](https://learn.microsoft.com/en-us/dotnet/csharp/methods); [IsNullOrWhiteSpace](https://learn.microsoft.com/en-us/dotnet/api/system.string.isnullorwhitespace); [Separate plug-in execution responsibilities](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in).

#### Step 5 - Connect the rule to a stateless IPlugin adapter

Save this as `ValidateRequestResolution.cs` alongside the helper. Replace the three schema strings and the Resolved number from the approved mapping sheet; do not register the deliberately unconfigured source.

```csharp
using System;
using Microsoft.Xrm.Sdk;

namespace Learning.Plugins
{
    public sealed class ValidateRequestResolution : IPlugin
    {
        private const string TableName = "REPLACE_REQUEST_TABLE_LOGICAL_NAME";
        private const string StageColumn = "REPLACE_REQUEST_STAGE_LOGICAL_NAME";
        private const string SummaryColumn = "REPLACE_RESOLUTION_SUMMARY_LOGICAL_NAME";
        private static readonly int? ResolvedValue = null;

        public void Execute(IServiceProvider serviceProvider)
        {
            if (serviceProvider == null)
                throw new InvalidPluginExecutionException("Plug-in services are missing.");
            var context = serviceProvider.GetService(typeof(IPluginExecutionContext))
                as IPluginExecutionContext;
            var trace = serviceProvider.GetService(typeof(ITracingService))
                as ITracingService;
            if (context == null || trace == null)
                throw new InvalidPluginExecutionException("Plug-in context or tracing is missing.");

            trace.Trace("LEARN-RESOLUTION Correlation={0} Message={1} Stage={2} Depth={3} InTransaction={4}",
                context.CorrelationId, context.MessageName, context.Stage,
                context.Depth, context.IsInTransaction);
            if (!ResolvedValue.HasValue || TableName.StartsWith("REPLACE_", StringComparison.Ordinal) ||
                StageColumn.StartsWith("REPLACE_", StringComparison.Ordinal) ||
                SummaryColumn.StartsWith("REPLACE_", StringComparison.Ordinal))
                throw Reject(trace, "CONFIG", "Configure the learning table, columns, and numeric Resolved value.");

            bool create = string.Equals(context.MessageName, "Create", StringComparison.OrdinalIgnoreCase);
            bool update = string.Equals(context.MessageName, "Update", StringComparison.OrdinalIgnoreCase);
            if ((!create && !update) || context.Stage != 20 || context.Mode != 0 ||
                !string.Equals(context.PrimaryEntityName, TableName, StringComparison.OrdinalIgnoreCase))
                throw Reject(trace, "REGISTRATION", "Review the learning plug-in's table, message, stage, and mode.");
            if (!context.InputParameters.Contains("Target") ||
                !(context.InputParameters["Target"] is Entity))
                throw Reject(trace, "TARGET", "The learning step requires a single Entity Target.");
            var target = (Entity)context.InputParameters["Target"];
            if (!string.Equals(target.LogicalName, TableName, StringComparison.OrdinalIgnoreCase))
                throw Reject(trace, "TABLE", "The learning Target table does not match its registration.");

            Entity before = null;
            if (update)
            {
                if (!context.PreEntityImages.Contains("Before") ||
                    context.PreEntityImages["Before"] == null)
                    throw Reject(trace, "IMAGE", "Configure the Before pre-image with both policy columns.");
                before = context.PreEntityImages["Before"];
            }
            object stage = EffectiveValue(target, before, StageColumn);
            object summary = EffectiveValue(target, before, SummaryColumn);
            if ((stage != null && !(stage is OptionSetValue)) ||
                (summary != null && !(summary is string)))
                throw Reject(trace, "TYPE", "Review the learning Choice/text column mappings.");

            int? stageNumber = stage == null ? (int?)null : ((OptionSetValue)stage).Value;
            if (ResolutionRule.NeedsSummary(stageNumber, (string)summary, ResolvedValue.Value))
                throw Reject(trace, "SUMMARY", "Add a resolution summary before setting Request Stage to Resolved.");
            trace.Trace("LEARN-RESOLUTION accepted by this rule.");
        }

        private static object EffectiveValue(Entity target, Entity before, string column)
        {
            object value;
            if (target.Attributes.TryGetValue(column, out value))
                return value;
            if (before != null && before.Attributes.TryGetValue(column, out value))
                return value;
            return null;
        }

        private static InvalidPluginExecutionException Reject(
            ITracingService trace, string code, string message)
        {
            trace.Trace("LEARN-RESOLUTION rejected: {0}", code);
            return new InvalidPluginExecutionException(message);
        }
    }
}
```

The instance holds no per-execution record/service/context state. Only fixed mappings are static/read-only; platform-cached instances must not retain one invocation's data for the next.

The adapter checks its registration contract, overlays Target keys on `Before`, and validates SDK value types before calling the helper. Returning null from the merge means neither source supplied a value; it is not an error fallback or a fabricated successful record. The Step 3 image/default prerequisites remain mandatory.

Expected policy/setup failures throw `InvalidPluginExecutionException` with a plain, useful message and a sanitized trace reason. Unexpected failures are not swallowed or turned into successful writes. A successful return only permits the pipeline to continue; another component may still reject or alter the operation.

There are **zero organization-service queries, zero extra writes, no external calls, and no parallel/async work** in this adapter. In particular, do not call `Update` on the same row or add `if (Depth > 1) return;`: depth is diagnostic context, not a valid general-purpose exemption from business validation.

**Expected result:** a locally built, stateless SDK adapter that rejects invalid effective values explicitly while leaving the approved operation unchanged when valid.

**Microsoft Learn:** [IPlugin implementation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in); [Stateless implementations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/develop-iplugin-implementations-stateless); [Meaningful synchronous exceptions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions); [Depth cautions](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.iexecutioncontext.depth).

#### Step 6 - Register exact steps, minimal images, and solution components

Stop here without explicit environment/deployment approval. Registration can begin rejecting real operations immediately; prepare isolated synthetic fixtures, the actual mapping/build, impact review, and rollback first.

Using approved tools and credentials, verify the target environment, register the reviewed assembly/package, then configure:

| Property | Create step | Update step |
|---|---|---|
| Message | Create | Update |
| Primary table | Actual custom request logical name | Same actual table |
| Stage/mode | PreOperation / Synchronous | PreOperation / Synchronous |
| Run in user's context | Approved Calling User | Approved Calling User |
| Execution order | Reviewed unique order relative to other steps | Reviewed unique order relative to other steps |
| Filtering attributes | Not an Update filter | Both actual Request Stage and Resolution Summary logical names |
| Pre-image | None: no row exists yet | Pre Image alias `Before`, containing exactly both policy columns |
| Deployment/isolation | Supported configuration for the actual online environment/project | Same reviewed configuration |

1. Verify the class, message/table, stage/mode, rank, identity, and enabled status rather than accepting defaults.
2. For Update filtering, either listed column being **included in the payload** triggers the step. It is not proof its value changed. Do not include the primary key or filter only on stage: summary-only clears must also be checked.
3. Review all earlier/later writers of both columns. A later Target mutation can invalidate an earlier check; ordering is part of the design, not a magic assurance.
4. Add the actual assembly/package, processing steps, image definitions/dependencies, and related schema to the project solution through supported tooling. Assembly registration alone does not prove the steps/images will move with the solution.
5. Inspect exported/imported component configuration in the approved target and verify actual runtime invocation. Do not create duplicate steps while troubleshooting.

If existing invalid Resolved rows predate the rule, an unrelated update may not trigger a filtered step. Inventory/remediate old invalid data with approval; this validation is not a bulk repair job.

**Expected result:** two precisely documented, solution-contained registrations and a minimal verified image, or explicit unperformed/Blocked deployment evidence.

**Microsoft Learn:** [Register steps, images, identity, and solution components](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in); [Filtering-attribute semantics](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/include-filtering-attributes-plugin-registration); [Avoid duplicate registration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/do-not-duplicate-plugin-step-registration); [Impersonation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user).

#### Step 7 - Test the helper, sparse adapter, and actual entry points

For a first local check, put only the helper and the following `Program.cs` in an approved console test project. Build/run it with that project's supported tools, for example `dotnet run --project .\ResolutionRuleChecks.csproj` for an SDK-style project. Do not deploy this console entry point with the plug-in.

```csharp
using System;
using Learning.Plugins;

public static class Program
{
    private static void Check(bool condition)
    {
        if (!condition)
            throw new InvalidOperationException("Resolution rule check failed.");
    }

    public static void Main()
    {
        const int resolved = 900000001;
        Check(ResolutionRule.NeedsSummary(resolved, null, resolved));
        Check(ResolutionRule.NeedsSummary(resolved, "", resolved));
        Check(ResolutionRule.NeedsSummary(resolved, " \t\r\n", resolved));
        Check(!ResolutionRule.NeedsSummary(resolved, "Synthetic issue explained", resolved));
        Check(!ResolutionRule.NeedsSummary(900000000, null, resolved));
        Check(!ResolutionRule.NeedsSummary(null, null, resolved));
        Console.WriteLine("6 helper checks passed.");
    }
}
```

The two numbers are **synthetic test values**, not recommended environment Choice mappings. Six passing helper checks are only the first layer. Compile the actual adapter against the approved SDK and use the project's test convention/mocked execution context to verify:

| Adapter case | Expected outcome |
|---|---|
| Create Resolved with blank/whitespace summary | Policy exception |
| Create Resolved with meaningful summary | This rule permits continuation |
| Update only stage to Resolved, old summary present | Before summary is used; continuation permitted |
| Update only stage to Resolved, old summary null | Policy exception |
| Clear summary with explicit null/whitespace on already Resolved row | Policy exception; do not fall back to old text |
| Update both to Resolved plus meaningful summary | Target wins over old values |
| Reopen and clear summary together | This rule permits continuation; other rules still apply |
| Missing Target/image, wrong message/table/stage/mode/type, or unconfigured mapping | Explicit configuration failure, not silent success |
| Repeated execution, including a nested depth | Same relevant validation, no cached state or duplicate writes |

Then, only with approval, run normal and negative cases through the **actual main form, bounded import, and SDK/Web API client** as non-admin personas. Include partial updates, default/omitted values, field-access restrictions, and a denied operation. A permission failure is not proof that this policy ran.

For each attempted write, record the operation/payload category, persona, correlation evidence, expected/actual result, and a permitted re-read of the stored row. A rejected Update must leave the prior persisted values intact; a rejected Create must not leave the intended row. Reconcile imports by actual created/updated/rejected counts and row errors; import success banners alone are insufficient.

Test relevant bulk/upsert/specialized paths and concurrent writers separately if the application uses them. Do not claim untested paths are enforced or solve concurrent cross-field updates by adding a depth exemption or blindly retrying failed writes.

Use approved, time-bounded tracing and sanitized correlation/reason data; do not trace summaries, tokens, or whole Target/image payloads. Tracing settings affect the environment and storage, and profiler captures can contain data: approve them, restrict access, and restore the previous settings afterward.

Agree a **numeric per-execution performance budget** before live tests, for example at most 500 ms for this tiny lab adapter. Measure at least ten representative executions and record actual maximum/durations against that agreed budget; this example budget is not a platform guarantee. Microsoft's guidance recommends keeping plug-ins under two seconds; the broader operation limit is not a performance target. A local helper stopwatch does not certify tenant performance.

**Expected result:** distinct helper/SDK-adapter and actual form/import/API results, with stored-row verification, identity, failure, repeat, and measurable performance evidence.

**Microsoft Learn:** [Debug plug-ins](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/debug-plug-in); [Logging/tracing and retention](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing); [Performance guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/analyze-performance); [Bulk-operation plug-ins](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plugin-multiple-operation); [Exception/rollback behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions).

#### Step 8 - Complete the eight-item server-validation evidence pack

1. Policy, configuration alternatives, selected entry points, existing validation, and concurrency/bypass/default limitations.
2. Actual table/column/Choice mappings, supported target/SDK/build/package versions, and approved environment/personas.
3. Pure helper/source tests and the reviewed stateless adapter, with no secrets or unneeded service writes.
4. Create/Update step inventory: stage, mode, rank, identity, filters, exact `Before` alias/columns, and dependencies.
5. Local adapter tests proving sparse merge, explicit-null precedence, errors, repeat behavior, and no depth-based exemption.
6. Actual form/import/API evidence, allowed/denied access, correlation IDs, and persisted-state/import reconciliation.
7. Trace/privacy settings, measured durations versus the numeric budget, outstanding targets/issues, and owners.
8. Solution/export/import verification, approved rollback procedure, and Ready or Blocked status.

If another rule rejects first, record that fact; do not disable safeguards just to obtain a plug-in screenshot. A local pass cannot prove deployed registration, platform transactions, permissions, bulk behavior, or tenant performance.

Rollback must be approved and scoped to this customization: review affected users/operations, disable or restore only the intended custom steps/package through the solution process, and restore trace settings. Removing an assembly from a solution is not the same as unregistering it. Do not unregister unrelated/shared components or Microsoft system steps.

**Expected result:** an auditable, accurately scoped server-rule implementation record, with unperformed deployment/runtime checks explicitly Blocked rather than assumed complete.

**Microsoft Learn:** [Registration, solution inclusion, updates, and disabling](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in); [Packaging/dependencies](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package); [Statelessness](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/develop-iplugin-implementations-stateless); [Tracing controls](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing).

#### Official references for this part

- [Event framework and pipeline stages](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Synchronous/asynchronous exceptions and rollback](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions)
- [Write a plug-in and SDK services](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in)
- [Supported framework targets](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/supported-customizations)
- [Build/package/signing/dependency constraints](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package)
- [Power Platform CLI plug-in commands](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/plugin)
- [Execution context](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/understand-the-data-context)
- [Steps, images, identities, solution inclusion, and rollback](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in)
- [C# methods](https://learn.microsoft.com/en-us/dotnet/csharp/methods)
- [IsNullOrWhiteSpace](https://learn.microsoft.com/en-us/dotnet/api/system.string.isnullorwhitespace)
- [Stateless implementations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/develop-iplugin-implementations-stateless)
- [Depth property cautions](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.iexecutioncontext.depth)
- [Filtering attributes](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/include-filtering-attributes-plugin-registration)
- [Avoid duplicate steps](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/do-not-duplicate-plugin-step-registration)
- [Impersonation and service identity](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user)
- [Debugging/profiling](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/debug-plug-in)
- [Logging/tracing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing)
- [Performance guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/analyze-performance)
- [Single/bulk operation pipelines](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plugin-multiple-operation)
- [Privileged bypass limitations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/bypass-custom-business-logic)

**Practice goal:** build/test the pure rule and SDK adapter locally; with explicit approval, register the two reviewed steps and verify selected form/import/API operations plus the eight evidence items.

**Readiness check:** prove the relevant effective-value and explicit-null cases, actual registration/identity/transaction behavior, stored results, and measured performance without recursion, extra writes, guessed defaults/images, or blanket cross-entry-point claims. No environment operations are implied by this authored lesson.

### 18 - Custom APIs and business operations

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

**Prerequisites:** Part 15 C#/HTTP foundations, Part 17 pipeline/registration knowledge for plug-in-backed operations, Part 08 solutions, and Part 11 security.

**Planned topics:**

- **Operation contract:** choose an action and binding, then define exact typed inputs and outputs.
- **Implementation:** caller-scoped authorization, valid state transitions, conditional updates, and explicit failures.
- **Verification:** SDK/Web API/flow invocation, repeated calls, stored results, and solution/version boundaries.

#### Start here

A custom API defines a **named Dataverse message**, not just a public URL or a plug-in class. Its definition, request parameters, response properties, implementing plug-in type, and calling clients must agree.

This example resolves the learning **custom Service Request table** by changing the approved **Request Stage** from In Progress to Resolved and storing a meaningful **Resolution Summary**. It does not close a standard Case, change system Status, complete a BPF, create an approval, or notify an external service.

The bounded policy permits callers who hold the API's reviewed execution privilege and have Read/Write access to the target row, subject to normal column permissions and validation. It does **not** implement a separate manager-only approval policy. If the requirement is stricter, design that additional server authorization before deploying.

API/plug-in creation, invocation, record reads/writes, connector activation and tracing all require separate environment approval. The examples can be compiled/tested with local SDK mocks without connecting to a tenant.

#### Step 1 - Choose an action, binding, and justified business boundary

| Choice | Meaning | This example |
|---|---|---|
| Standard operation/configuration | Use existing capabilities when they meet the requirement | Do not replace standard Dynamics lifecycle operations with a custom field update |
| Action | Can change state; invoked with POST through Web API | Resolve Request is an action, not a function |
| Function | Read-oriented computation/retrieval, without intended side effects | Not appropriate for this write |
| Global binding | No implicit row target | A different contract would need its own target input |
| Entity binding | Bound to one row; implicit `Target` is an EntityReference | Bind to the actual custom request table |
| EntityCollection binding | Bound to a table collection | Does not automatically pass a selected EntityCollection to the plug-in |

Use a named operation when callers need one reviewed state-transition contract rather than independently composing writes and retry behavior. A custom API is not automatically more secure than a standard Update; its implementation and permissions determine the boundary.

The chosen action has no emails, external HTTP calls, child-record creation, or background work. Dataverse rollback cannot undo an external side effect. Business-event-only custom APIs are a separate advanced pattern, not the implementation for this synchronous write.

**Expected result:** a justified entity-bound action on the custom request table, with a precise business policy and no implied standard-product or external operation.

**Microsoft Learn:** [Custom API concepts, actions/functions, and bindings](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Web API actions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-actions); [Web API functions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-functions).

#### Step 2 - Write the exact request, response, and repeat contract

Record the actual publisher prefix, API unique name, table logical name and Web API entity-set name. For example, `learn_ResolveRequest` is only a naming illustration; use the approved publisher's actual prefix.

| Direction | Exact parameter/property name | Type/meaning |
|---|---|---|
| Input, implicit | `Target` | EntityReference to the bound custom request row; generated by Entity binding |
| Input, required | `ResolutionSummary` | String; trim outside whitespace, require nonblank text within the actual column's maximum length |
| Input, required | `ExpectedRowVersion` | String; exact numeric SDK row-version token observed by the caller, not a timestamp or invented counter |
| Output | `RequestId` | Guid of the same target request |
| Output | `Outcome` | String: exactly `Resolved` or `AlreadyResolved` |

Parameter/property unique names and casing are part of the contract. Do not manually create a second `Target` parameter for an Entity-bound API. Required metadata alone does not prove a string contains useful text.

Define behavior before writing code:

- In Progress plus valid input: perform one conditional update to stage/summary using the supplied expected version.
- Already Resolved with **stored summary text exactly matching the normalized input**: return `AlreadyResolved` without another write, but still require the caller's row Read/Write access. Existing whitespace/case is not silently rewritten.
- Already Resolved with different summary, or another stage: reject; this operation is not a correction/reopen command.
- A stale version on a needed update: conflict, no blind overwrite. The same-state no-write branch deliberately does not require the old version to remain current.
- Unknown network outcome: inspect permitted stored state before retrying. Do not silently refresh the token and reissue a conflicting business decision.

Verify `IsOptimisticConcurrencyEnabled`, actual In Progress/Resolved numeric Choice values, summary MaxLength, readable/writable columns, and the behavior of Part 17/other Update handlers. The two options must differ.

This is **bounded same-state repeat handling**, not a durable idempotency key or exactly-once guarantee. A later reopen, another writer, asynchronous automation, or additional external side effects would need a separate lifecycle/deduplication design.

**Expected result:** an exact typed contract, accepted transition, normalization/version rules, and explicit repeat/conflict semantics.

**Microsoft Learn:** [API/parameter/response metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables); [Implicit Target and SDK invocation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Optimistic concurrency](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/optimistic-concurrency).

#### Step 3 - Design authorization and the main-operation association

Keep three different checks visible:

1. **API execution privilege:** set Execute Privilege Name to an approved **existing** privilege verified from environment metadata. There is no supported mechanism for ordinary solution developers to invent a new privilege merely by entering its name.
2. **Data access:** create the organization service for the reviewed execution `UserId`, not a hard-coded/system user. Check the caller's Read/Write row rights even for the no-write repeat branch; normal SDK reads/writes still enforce their own permissions.
3. **Business authorization:** the agreed caller policy, allowed stage and summary/version requirements. A Guid, an API name, or a connection that authenticates is not authorization.

`IsPrivate` controls discoverability/support expectations, **not access security**. A caller who knows a private message can still compose an invocation. Likewise, Entity binding does not itself prove access to the target row.

For this bounded action, associate the main plug-in through the custom API's **Plugin Type** lookup. Do not add a separate ordinary message-processing step for its main implementation. The handler expects the API message at **MainOperation (30), synchronous**, and refuses to write if its actual context is not transactional.

Choose **Allowed Custom Processing Step Type = None** so other custom steps cannot extend this API message. This does not disable Part 17 or other handlers triggered by the child Update, nor does it mean those handlers cannot fail or change behavior.

Use the supported .NET Framework/SDK/package approach from Part 17. Custom API main plug-ins do not receive ordinary step configuration strings; the example therefore keeps verified mappings in the reviewed build. No credentials belong in that source.

**Expected result:** an explicit privilege/data/business policy and a correctly associated main handler, without relying on privacy, binding, or identity alone.

**Microsoft Learn:** [Privilege, privacy, extension, and main-handler rules](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Custom API metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables); [Service identity/impersonation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user); [Row access check](https://learn.microsoft.com/en-us/dotnet/api/microsoft.crm.sdk.messages.retrieveprincipalaccessrequest).

#### Step 4 - Validate local input and implement the caller-scoped operation

Start with this independent helper in `ResolutionInput.cs`:

```csharp
using System;

namespace Learning.Plugins
{
    public static class ResolutionInput
    {
        public static string NormalizeSummary(string value, int maximumLength)
        {
            if (maximumLength < 1)
                throw new ArgumentOutOfRangeException(nameof(maximumLength));
            if (string.IsNullOrWhiteSpace(value))
                throw new ArgumentException("ResolutionSummary must contain text.");
            string normalized = value.Trim();
            if (normalized.Length > maximumLength)
                throw new ArgumentException("ResolutionSummary exceeds the approved column length.");
            return normalized;
        }

        public static bool IsRowVersion(string value)
        {
            if (string.IsNullOrEmpty(value)) return false;
            foreach (char character in value)
                if (character < '0' || character > '9') return false;
            return true;
        }
    }
}
```

`IsRowVersion` checks only token shape; it does not prove the token is current or belongs to the target. Preserve the observed token exactly. The API's update uses the server's concurrency mechanism to check it.

Add the following `ResolveRequest.cs` to the same approved plug-in project. Configure every `REPLACE_...` string and nullable mapping/length from actual metadata before environment association.

```csharp
using System;
using System.ServiceModel;
using Microsoft.Crm.Sdk.Messages;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Messages;
using Microsoft.Xrm.Sdk.Query;

namespace Learning.Plugins
{
    public sealed class ResolveRequest : IPlugin
    {
        private const string ApiName = "REPLACE_API_UNIQUE_NAME";
        private const string TableName = "REPLACE_REQUEST_TABLE_LOGICAL_NAME";
        private const string StageColumn = "REPLACE_REQUEST_STAGE_LOGICAL_NAME";
        private const string SummaryColumn = "REPLACE_RESOLUTION_SUMMARY_LOGICAL_NAME";
        private static readonly int? InProgressValue = null;
        private static readonly int? ResolvedValue = null;
        private static readonly int? SummaryLimit = null;

        public void Execute(IServiceProvider serviceProvider)
        {
            if (serviceProvider == null)
                throw new InvalidPluginExecutionException("API services are missing.");
            var context = serviceProvider.GetService(typeof(IPluginExecutionContext)) as IPluginExecutionContext;
            var trace = serviceProvider.GetService(typeof(ITracingService)) as ITracingService;
            if (context == null || trace == null)
                throw new InvalidPluginExecutionException("API context or tracing is missing.");
            trace.Trace("LEARN-RESOLVE Correlation={0} Stage={1} InTransaction={2}",
                context.CorrelationId, context.Stage, context.IsInTransaction);
            if (!InProgressValue.HasValue || !ResolvedValue.HasValue ||
                InProgressValue == ResolvedValue || !SummaryLimit.HasValue || SummaryLimit.Value < 1 ||
                ApiName.StartsWith("REPLACE_", StringComparison.Ordinal) ||
                TableName.StartsWith("REPLACE_", StringComparison.Ordinal) ||
                StageColumn.StartsWith("REPLACE_", StringComparison.Ordinal) ||
                SummaryColumn.StartsWith("REPLACE_", StringComparison.Ordinal))
                throw Fail(trace, "CONFIG", "Configure the API name, schema, stages, and summary length.");
            if (!string.Equals(context.MessageName, ApiName, StringComparison.Ordinal) ||
                context.Stage != 30 || context.Mode != 0 || !context.IsInTransaction ||
                context.UserId == Guid.Empty)
                throw Fail(trace, "CONTEXT", "Review the synchronous transactional API association and caller.");

            var inputs = context.InputParameters;
            var target = inputs.Contains("Target") ? inputs["Target"] as EntityReference : null;
            if (target == null || target.Id == Guid.Empty ||
                !string.Equals(target.LogicalName, TableName, StringComparison.OrdinalIgnoreCase))
                throw Fail(trace, "TARGET", "Supply the bound request record.");
            string rawSummary = inputs.Contains("ResolutionSummary") ? inputs["ResolutionSummary"] as string : null;
            string version = inputs.Contains("ExpectedRowVersion") ? inputs["ExpectedRowVersion"] as string : null;
            if (!ResolutionInput.IsRowVersion(version))
                throw Fail(trace, "VERSION", "Supply the observed SDK row-version string.");
            string summary;
            try
            {
                summary = ResolutionInput.NormalizeSummary(rawSummary, SummaryLimit.Value);
            }
            catch (ArgumentException error)
            {
                throw Fail(trace, "INPUT", error.Message);
            }
            var factory = serviceProvider.GetService(typeof(IOrganizationServiceFactory)) as IOrganizationServiceFactory;
            var service = factory == null ? null : factory.CreateOrganizationService(context.UserId);
            if (service == null)
                throw Fail(trace, "SERVICE", "A caller-scoped data service is required.");
            try
            {
                Run(context, trace, service, target, summary, version);
            }
            catch (FaultException<OrganizationServiceFault> error)
            {
                int code = error.Detail == null ? 0 : error.Detail.ErrorCode;
                trace.Trace("LEARN-RESOLVE service fault code={0}", code);
                throw new InvalidPluginExecutionException(code == -2147088254
                    ? "The request changed. Refresh and review it before deciding whether to try again."
                    : "The operation failed. Ask the learning owner to review access, availability, and the correlation trace.");
            }
        }

        private static void Run(IPluginExecutionContext context, ITracingService trace,
            IOrganizationService service, EntityReference target, string summary, string version)
        {
            var access = service.Execute(new RetrievePrincipalAccessRequest
            {
                Principal = new EntityReference("systemuser", context.UserId),
                Target = target
            }) as RetrievePrincipalAccessResponse;
            AccessRights required = AccessRights.ReadAccess | AccessRights.WriteAccess;
            if (access == null || (access.AccessRights & required) != required)
                throw Fail(trace, "ACCESS", "Read and Write access to this request are required.");
            Entity current = Read(service, target, trace);
            int stage = current.GetAttributeValue<OptionSetValue>(StageColumn).Value;
            string outcome;
            if (stage == ResolvedValue.Value)
            {
                if (!string.Equals(current.GetAttributeValue<string>(SummaryColumn), summary, StringComparison.Ordinal))
                    throw Fail(trace, "DIFFERENT", "The request is already resolved with different summary text.");
                outcome = "AlreadyResolved";
            }
            else
            {
                if (stage != InProgressValue.Value)
                    throw Fail(trace, "STATE", "Only an In Progress request can be resolved by this operation.");
                var change = new Entity(TableName, target.Id) { RowVersion = version };
                change[StageColumn] = new OptionSetValue(ResolvedValue.Value);
                change[SummaryColumn] = summary;
                service.Execute(new UpdateRequest
                {
                    Target = change,
                    ConcurrencyBehavior = ConcurrencyBehavior.IfRowVersionMatches
                });
                Entity saved = Read(service, target, trace);
                if (saved.GetAttributeValue<OptionSetValue>(StageColumn).Value != ResolvedValue.Value ||
                    !string.Equals(saved.GetAttributeValue<string>(SummaryColumn), summary, StringComparison.Ordinal))
                    throw Fail(trace, "VERIFY", "The update did not produce the agreed result; the API must fail.");
                outcome = "Resolved";
            }
            context.OutputParameters["RequestId"] = target.Id;
            context.OutputParameters["Outcome"] = outcome;
            trace.Trace("LEARN-RESOLVE completed outcome={0}", outcome);
        }

        private static Entity Read(IOrganizationService service, EntityReference target, ITracingService trace)
        {
            Entity row = service.Retrieve(TableName, target.Id, new ColumnSet(StageColumn, SummaryColumn));
            object stage;
            object summary;
            if (row == null || row.Id != target.Id ||
                !string.Equals(row.LogicalName, TableName, StringComparison.OrdinalIgnoreCase) ||
                !row.Attributes.TryGetValue(StageColumn, out stage) || !(stage is OptionSetValue))
                throw Fail(trace, "READ", "The request stage is unavailable or has an unexpected type.");
            row.Attributes.TryGetValue(SummaryColumn, out summary);
            if ((summary != null && !(summary is string)) || !ResolutionInput.IsRowVersion(row.RowVersion))
                throw Fail(trace, "READ", "Review readable column types and optimistic concurrency.");
            return row;
        }

        private static InvalidPluginExecutionException Fail(ITracingService trace, string code, string message)
        {
            trace.Trace("LEARN-RESOLVE rejected reason={0}", code);
            return new InvalidPluginExecutionException(message);
        }
    }
}
```

The service uses the actual reviewed execution user; the handler never accepts a caller-supplied user ID. Row rights are checked before retrieving business fields, including when a repeated call needs no write. Field permissions and child Update validation still apply.

The no-write branch proves the row-writer gate and readable result, not permission to change every secured column. Column update permission is exercised on the write branch; a stricter replay-authorization policy needs its own explicit field/business checks.

For a needed transition, the update includes **only two fields**, the actual row ID, and the supplied RowVersion with `IfRowVersionMatches`. It re-reads those two fields and refuses success if the observed result differs. Output is assigned only after the operation's branch completes. The handler requires a transactional context so a later verification failure must abort the child write; local mocks cannot prove platform rollback.

Only the narrow service-fault boundary maps failures to safe messages and numeric diagnostics. It does not retry, swallow an exception, log summaries/tokens, or turn failure into `AlreadyResolved`. There is no per-call cached state, duplicate custom API step, depth exemption, parallel work, external call, or automatic notification.

**Expected result:** locally compiled input/helper and SDK handler code with explicit authorization, state, concurrency, verification, and failure paths.

**Microsoft Learn:** [Implement a custom API main plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Caller-scoped services](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user); [Principal row access](https://learn.microsoft.com/en-us/dotnet/api/microsoft.crm.sdk.messages.retrieveprincipalaccessrequest); [Minimal reads](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/entity-operations-retrieve); [Conditional SDK updates](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/entity-operations-update-delete); [Concurrency faults](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/optimistic-concurrency).

#### Step 5 - Create the API definition and associate the reviewed build

Stop without approval. Use the supported PRT custom API designer or solution experience in the **verified learning environment**, not a model-driven app created for internal CustomAPI tables.

| API setting | Bounded learning choice |
|---|---|
| Solution / unique name | Approved solution/prefix and exact message name matching the build |
| Binding Type / Bound Entity | Entity / actual custom request table logical name |
| Is Function | No: this is an action |
| Allowed Custom Processing Step Type | None |
| Plugin Type | Reviewed `Learning.Plugins.ResolveRequest` type in the registered assembly/package |
| Execute Privilege Name | Approved existing privilege name, verified separately from row/column permissions |
| Is Private | False for this discoverable learning contract; never used as the authorization check |
| Enabled for Workflow | Choose deliberately; not a substitute for testing connector discoverability/invocation |

1. Register the reviewed assembly/package using Part 17's supported framework/dependency process.
2. Create the API in the approved solution and select the main plug-in type. Do not register an extra main-operation processing step.
3. Add required String parameters `ResolutionSummary` and `ExpectedRowVersion`, and response properties `RequestId` (Guid) and `Outcome` (String).
4. Verify the implicit bound `Target`, exact casing/types, required flags, API privilege, and all immutable design choices before saving.
5. Include the API, both request parameters, both response properties, implementing assembly/type and schema dependencies in the solution; inspect the actual metadata in the target environment.

Many settings, including binding/function/extension choices, cannot be edited after creation. Do not delete/recreate a used API as a casual fix: callers, parameters, responses and dependencies may break. For released contracts, manage customization properties, supported consumers and compatible version changes deliberately.

**Expected result:** one correctly associated, solution-contained API definition matching the code/contract, or an explicit unperformed/Blocked deployment record.

**Microsoft Learn:** [PRT API designer](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-prt); [Solution/maker creation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-maker-portal); [Immutable metadata choices](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables); [API customization/version responsibilities](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api).

#### Step 6 - Invoke the same contract through the SDK, Web API, or a flow

For an approved SDK client, construct the request with this local helper; it creates no connection and does not execute anything:

```csharp
using System;
using Microsoft.Xrm.Sdk;

public static class ResolveRequestCall
{
    public static OrganizationRequest Build(string apiName, string tableName,
        Guid requestId, string summary, string observedVersion)
    {
        if (string.IsNullOrWhiteSpace(apiName) || string.IsNullOrWhiteSpace(tableName) ||
            requestId == Guid.Empty)
            throw new ArgumentException("Supply the verified API, table, and request identifier.");
        return new OrganizationRequest(apiName)
        {
            ["Target"] = new EntityReference(tableName, requestId),
            ["ResolutionSummary"] = summary,
            ["ExpectedRowVersion"] = observedVersion
        };
    }
}
```

In the authorized client, obtain a permitted fresh row snapshot and its `Entity.RowVersion`, build the request using the **actual** unique/table names, and call the existing authenticated service's `Execute`. Inspect the response's exact `RequestId` and `Outcome`, then perform a permitted re-read of the stored fields. Do not put credentials in the helper, fabricate versions, or treat a returned sentence as a stored result.

The equivalent Web API request is an **illustrative template, not an executable URL**:

```http
POST [Organization URI]/api/data/v9.2/[ActualEntitySet]([ActualRowGuid])/Microsoft.Dynamics.CRM.[ActualApiUniqueName]
Accept: application/json
Content-Type: application/json
OData-Version: 4.0
OData-MaxVersion: 4.0

{
  "ResolutionSummary": "Synthetic issue explained",
  "ExpectedRowVersion": "[ObservedSdkRowVersionDigits]"
}
```

The entity-set name is metadata, not necessarily the table logical name with `s` appended. The target comes from the bound URL; do not duplicate `Target` in that body. Use the fully qualified operation name and an already approved authenticated API client. If using a Web API ETag as the source, extract the actual version token from the documented `W/"digits"` wrapper; do not send the wrapper or confuse it with a timestamp.

A successful response contains the declared Guid/String properties, possibly with OData metadata. Accept only the agreed outcomes for the matching request ID. HTTP success alone does not certify permissions, future row state, or unrelated automation.

For Power Automate, use the Dataverse **Perform a bound action** operation, actual table, row ID, API action, and mapped required strings. Review the connection's execution identity, metadata availability and supported types; a flow does not automatically run as the person who last edited the row. Protect row-version input and retry behavior, obtain activation/write approval, and verify stored data rather than only a green run icon.

**Expected result:** one consistent SDK/Web API/connector contract with correct binding, actual identity/version mapping, and inspected output plus persisted state.

**Microsoft Learn:** [Custom API SDK/Web API invocation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Bound Web API actions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-actions); [Conditional requests and ETags](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api); [Dataverse bound/unbound flow actions](https://learn.microsoft.com/en-us/power-automate/dataverse/bound-unbound).

#### Step 7 - Test the operation, failures, repeat calls, and concurrency

Use the project's existing test convention. First test the exact helper/SDK adapter locally with a fake caller-scoped organization service; never use a real environment as a substitute for a unit-test fixture.

For a first offline check, put only `ResolutionInput.cs` and this `Program.cs` in an approved console test project, then run its build/run command, for example `dotnet run --project .\ResolutionInputChecks.csproj` for an SDK-style project. Keep the console entry point out of the deployable plug-in.

```csharp
using System;
using Learning.Plugins;

public static class Program
{
    private static void Check(bool value)
    {
        if (!value) throw new InvalidOperationException("Input contract check failed.");
    }

    private static void Reject(Action action)
    {
        try { action(); }
        catch (ArgumentException) { return; }
        throw new InvalidOperationException("Expected input rejection.");
    }

    public static void Main()
    {
        Check(ResolutionInput.NormalizeSummary("  abc  ", 3) == "abc");
        Reject(() => ResolutionInput.NormalizeSummary(" \t ", 3));
        Reject(() => ResolutionInput.NormalizeSummary("abcd", 3));
        Check(ResolutionInput.IsRowVersion("12345"));
        Check(!ResolutionInput.IsRowVersion("W/\"12345\""));
        Check(!ResolutionInput.IsRowVersion(""));
        Console.WriteLine("6 input helper checks passed.");
    }
}
```

These six checks cover normalization/length and token shape only. They do not prove that `12345` is a real row version or that any record was read or resolved. Extend testing to the actual SDK handler and request builder:

| Case | Expected local evidence |
|---|---|
| Summary null/empty/whitespace, too long, or wrong type | Explicit input failure; no update |
| Target missing/wrong table/empty GUID, version missing/wrong shape | Explicit contract failure |
| Wrong API message/stage/mode, nontransactional context, unconfigured mappings | Explicit setup failure before data work |
| Factory receives execution UserId | No null/system or caller-input impersonation |
| No Read/Write row access, including an already-matching row | No success outcome or write |
| Column update denied on a needed transition | SDK write fails; no success outputs |
| In Progress + valid summary/version | One minimal conditional Update, verified result, `Resolved` output |
| Already Resolved + stored text exactly equals trimmed input | `AlreadyResolved`, no second Update, rights still checked |
| Already Resolved + different summary; Open/unset/other stage | Explicit rejection, no overwrite |
| Stale expected version on needed transition | Concurrency fault, no success outputs or retry |
| Child Update/verification read fails or result differs | API fails; live transactional rollback must be separately proved |
| Repeat/nested invocation with the same handler instance | No retained caller/record state or depth-based exemption |
| SDK request builder | Exact message name and three input names/types; no execution |

Local tests must model the conditional-update check and count writes. They must not claim to emulate Dataverse security, transactions, locking, metadata validation, or the execution privilege gate completely.

With explicit approval, test the actual API using at least two non-admin personas: allowed row writer and denied/read-only caller. Verify API privilege denial separately from row/column access, missing parameters and business-state errors. A platform rejection before the handler runs is not evidence that the handler's state check executed.

Record one successful transition, same-state repeat, conflicting summary, stale-version conflict and a controlled child-operation failure. Compare request/response/correlation evidence with actual saved values and the absence of partial changes after failures. Prove two competing requests do not blindly overwrite one another; when a response is lost, inspect state before retrying and keep external effects out of this lab.

Test each actual client used: an SDK test does not certify Web API route/body mapping or a flow's connection identity. Capture only permitted synthetic data and sanitized reason/fault codes; time-limit tracing and restore prior settings. Measure against the project's approved synchronous-operation performance budget.

**Expected result:** separate local and approved runtime evidence for input, privilege/data access, state, write/response, replay, conflict, rollback and each used caller.

**Microsoft Learn:** [Concurrency behavior/faults](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/optimistic-concurrency); [Synchronous failure/rollback](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions); [Debug plug-ins](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/debug-plug-in); [Tracing controls](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing); [Performance guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/analyze-performance).

#### Step 8 - Complete the eight-item custom-operation evidence pack

1. Requirement/alternatives, custom-table scope, approved caller policy, and no external side effects.
2. Actual API/binding/table/entity-set names, parameter/property types/casing, state/length/concurrency mappings, and repeat contract.
3. Execution privilege, privacy/extension choices, execution identity, and row/column authorization tests.
4. Reviewed helper/main-handler/request-builder source, supported SDK/framework/package versions, and local results.
5. Actual API/parameter/response/Plugin Type metadata and solution/dependency inventory; no duplicate main step.
6. Used SDK/Web API/flow clients, identities, request/response/correlation evidence, and persisted outcomes.
7. Conflict/replay/rollback/concurrency/performance results, remaining gaps/owners, and restored diagnostic settings.
8. Compatible contract/release/rollback plan and Ready or Blocked status.

For managed releases, protect the API and its request/response definitions with the reviewed managed properties. Adding optional fields and changing required names/types/binding have very different compatibility consequences. Do not remove a used API or silently repurpose an existing outcome.

Rollback must consider consumers and data as well as code: restore only approved components/associations, review in-flight clients and completed writes, and do not assume deleting an API reverses earlier business operations. Local success means **locally verified only** until live metadata, access, transaction and client tests actually run.

**Expected result:** a versioned, auditable operation contract and evidence pack with deployment/runtime gaps explicitly recorded, not inferred from a compiled class or returned message.

**Microsoft Learn:** [API solution/customization/compatibility guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Definition tables and immutable fields](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables); [Build/package dependencies](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package); [Creation/association review](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-prt).

#### Official references for this part

- [Custom API concepts, security, binding, implementation, invocation, and compatibility](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api)
- [API/request/response metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables)
- [PRT custom API designer](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-prt)
- [Solution/maker creation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-maker-portal)
- [Web API actions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-actions)
- [Web API functions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-functions)
- [Principal row access](https://learn.microsoft.com/en-us/dotnet/api/microsoft.crm.sdk.messages.retrieveprincipalaccessrequest)
- [Service identity/impersonation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user)
- [Minimal SDK reads](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/entity-operations-retrieve)
- [SDK updates and concurrency](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/entity-operations-update-delete)
- [Optimistic concurrency and faults](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/optimistic-concurrency)
- [Conditional Web API requests and ETags](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api)
- [Dataverse flow action invocation](https://learn.microsoft.com/en-us/power-automate/dataverse/bound-unbound)
- [Exceptions/rollback](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions)
- [Debugging](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/debug-plug-in)
- [Tracing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing)
- [Performance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/analyze-performance)
- [Build/package/dependencies](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package)

**Practice goal:** define/test the input, handler and invocation contract locally; only with explicit approval create/call the API and verify the eight evidence items against actual stored results.

**Readiness check:** distinguish execution privilege, identity, data access and business policy; demonstrate exact typed output, allowed/missing/denied/invalid/repeated/conflicting behavior, and verified transaction/client results. Do not claim privacy, success messages, same-state retries or local mocks prove universal authorization, rollback or exactly-once effects.

### 19 - Dataverse APIs and external integration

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

**Prerequisites:** Part 15 HTTP/JSON/authentication foundations, data modeling, and security. Exercises invoking the custom operation built earlier also need Part 18.

**Planned topics:**

- **Connection and data:** approved identities, least privilege, Web API/SDK queries, and minimal mappings.
- **Reliable movement:** complete paging, conditional writes, bounded retries, stable delivery identities, and explicit unknown outcomes.
- **Integration choices:** connectors before custom infrastructure; test failures, receipts, and recovery without exposing credentials.

#### Start here

Integration moves information between systems whose **identities, contracts, failure modes, and transactions differ**. A successful sign-in, HTTP response, or flow run does not prove that the correct records reached the destination once.

The bounded learning exercise is a **one-way export of five unchanged synthetic requests to a small receipt service**. Read three pages containing 2 + 2 + 1 rows, project only source identity/version/reference, then reconcile five accepted receipts. Repeating the same manifest should produce five Duplicate receipts, not five additional entries.

This is not bidirectional synchronization, a current-state replica, a production outbox, or an exactly-once guarantee. The receiver records immutable delivery receipts, not a mutable "latest request" projection. A versioned receipt does not prove which version is newest.

Use local fixtures first. Real authentication/app-user changes, Dataverse reads/writes, outbound data transfer, connector activation, Azure resources and secret/monitoring configuration require explicit approval. The code below has **no default network connection or embedded credentials**.

#### Step 1 - Agree the integration direction, contract, and simplest architecture

| Question | Learning decision |
|---|---|
| Direction/source of truth | Dataverse to receipt service; no write-back |
| Scope | Five approved synthetic request rows, stable during the exercise |
| Data minimization | Actual request GUID, opaque ETag/version, synthetic reference only |
| Expected reconciliation | Five distinct source GUIDs; five receipts; repeated manifest adds zero entries |
| Failure ownership | Named operator reviews incomplete/unknown work; no silent drop or automatic privilege change |
| Environment boundary | Explicitly approved source origin and destination endpoint, policies, licensing and retention |

Prefer the existing Dataverse connector/Power Automate for straightforward supported workflows. Use direct Web API or SDK code when the requirements justify control over query, paging, mapping, concurrency, or execution. A custom connector packages an approved external API; it does not remove that API's authentication, availability, billing, or data-policy requirements.

Before creating components, record the source environment, table/entity-set/column names, five fixture IDs, destination schema, permitted identities, expected counts, and allowed operations. A reference such as `LEARN-001` is a human label, **not the Dataverse row GUID or a safe uniqueness key**.

Freeze only the approved synthetic fixture arrangement for the test. Ordinary ordered paging is not snapshot isolation over a changing production table; do not lock or disable other users' work to manufacture a pass.

**Expected result:** a five-row, one-way, least-data integration agreement and a justified connector-versus-code decision.

**Microsoft Learn:** [Dataverse Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview); [SDK for .NET](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/overview); [Custom connectors](https://learn.microsoft.com/en-us/connectors/custom-connectors/); [Data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention).

#### Step 2 - Separate authentication, application users, and data authorization

| Caller | What to verify | Do not assume |
|---|---|---|
| Interactive developer/client | Approved Entra app, delegated sign-in, MSAL configuration, correct resource/environment and user permissions | A copied token, password script, or successful login is a supported long-term connection |
| Unattended service | Approved application identity, supported credential mechanism and Dataverse application-user mapping/roles | A service principal automatically has access in every environment |
| Flow/connector | Actual connection identity, references, consent, policies and allowed operations | It runs as the person who last changed a request |
| Destination client | Its own approved identity/credential/audience | A Dataverse bearer token should be forwarded to the external receiver |

Use supported authentication libraries and approved configuration, not hand-built token/password workarounds. Let the library manage token acquisition/cache/expiry according to the selected flow. Do not retry a 401 forever, suppress MFA/tenant policy, or grant Administrator to make a connection work.

For unattended access, an administrator must review the application-user and least-privilege role arrangement. For this read-only source exercise, do not request Create/Update/Delete merely because later lessons discuss them. Row scope, column security, environment policy, request allocation, connector entitlements and hosting costs remain relevant.

Keep tokens, passwords, private keys and connection secrets out of source, URLs, export manifests, browser screenshots and logs. Prefer approved secret/certificate/identity storage and rotation; managed identity or federation is an option only where the actual host/Dataverse setup supports it. A `.gitignore` entry does not remove an already committed secret.

Keep the approved API root and receiver endpoint in trusted application configuration, not in message payloads. Validate destinations before attaching credentials, disable unexpected redirects, and never forward a bearer token to a paging URL on another origin. Missing setup/approval remains Blocked.

**Expected result:** a documented authentication/identity/permission plan with separate source/destination credentials and no unnecessary data privileges.

**Microsoft Learn:** [Dataverse OAuth](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/authenticate-oauth); [MSAL overview](https://learn.microsoft.com/en-us/entra/identity-platform/msal-overview); [Server-to-server authentication](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-web-applications-server-server-s2s-authentication); [Application users](https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users); [Key Vault concepts](https://learn.microsoft.com/en-us/azure/key-vault/general/basic-concepts).

#### Step 3 - Read actual metadata and choose supported data operations

| Operation/concept | Supported approach | Important boundary |
|---|---|---|
| Create | POST to the actual entity set, or SDK Create | A lost response does not prove the row was not created |
| Read | GET with narrow selection/filter, or SDK Retrieve/RetrieveMultiple | One successful page is not necessarily the complete result |
| Update | Minimal PATCH or SDK UpdateRequest | For optimistic concurrency, use the actual observed ETag/RowVersion |
| Delete | Explicitly approved DELETE/SDK operation | Not included in this read-only lab; do not use deletion as casual rollback |
| Related rows | Documented navigation properties, lookup bindings, `$expand` or SDK queries | A display label or `_lookup_value` read property is not automatically a writable navigation property |
| Upsert | Supported primary/active alternate-key matching | Not a general duplicate-delivery or external-side-effect guarantee |

An illustrative first request is:

```http
GET [Organization URI]/api/data/v9.2/[ActualEntitySet]?$select=[PrimaryId],[ReferenceColumn]&$filter=[ApprovedSyntheticFixtureFilter]&$orderby=[PrimaryId] asc
Accept: application/json
OData-Version: 4.0
OData-MaxVersion: 4.0
Prefer: odata.maxpagesize=2
```

Replace the bracketed metadata/filter only after review; this is not an executable URL. Select the actual primary GUID and reference column and verify that the filter returns only the approved fixture. Do not guess entity-set pluralization, concatenate unescaped user input into OData, or retrieve all columns.

Use OData for supported selections/filters/ordering and small expansions. FetchXML is another supported query option for richer joins/aggregation; use its documented encoding and paging-cookie behavior, not an OData skip counter copied into a FetchXML query. SDK paging likewise needs MoreRecords/PagingCookie handling.

Batching reduces round trips, but a successful outer `$batch` response is not proof every item succeeded. Inspect each operation; a change set has different transaction semantics from an ordinary batch. Neither spans an external service transaction or bypasses service-protection limits. Keep the first lab sequential rather than introducing unnecessary parallel/batch complexity.

**Expected result:** a verified minimal query and operation map, with writes/deletes/related-data operations understood but not accidentally executed.

**Microsoft Learn:** [OData query options](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/overview); [FetchXML](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/fetchxml/overview); [Web API table operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-operations-web-api); [Related-row associations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/associate-disassociate-entities-using-web-api); [Batch/change sets](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/execute-batch-operations-using-web-api).

#### Step 4 - Collect all pages with an explicit read-only retry budget

For this fixed exercise, require **exactly five rows within at most three pages**. Do not use `$skip`, or combine `$top` with `Prefer: odata.maxpagesize`. Follow the server's `@odata.nextLink` unchanged, preserving its encoded skip token and the same page-size preference.

Save this first block as the beginning of `integration.cjs`; append Step 5 before importing it:

```javascript
function absoluteUrl(value) {
  if (typeof value !== "string" || value === "" || /[\u0000-\u0020\u007f]/.test(value)) {
    throw new Error("READ_URL_INVALID");
  }
  try {
    return new URL(value);
  } catch (error) {
    if (error instanceof TypeError) throw new Error("READ_URL_INVALID");
    throw error;
  }
}

function checkPageUrl(value, root, entityPath) {
  const url = absoluteUrl(value);
  if (url.protocol !== "https:" || url.origin !== root.origin ||
      url.username || url.password || url.hash ||
      !url.pathname.startsWith(root.pathname) || url.pathname === root.pathname ||
      (entityPath && url.pathname !== entityPath)) {
    throw new Error("READ_URL_OUTSIDE_APPROVED_ENTITY");
  }
  return url.pathname;
}

function retryDelay(value, now = Date.now()) {
  if (typeof value !== "string") throw new Error("READ_RETRY_AFTER_MISSING");
  const header = value.trim();
  let milliseconds;
  if (/^[0-9]+$/.test(header)) {
    milliseconds = Number(header) * 1000;
  } else {
    const time = Date.parse(header);
    if (!Number.isFinite(time) || new Date(time).toUTCString() !== header) {
      throw new Error("READ_RETRY_AFTER_INVALID");
    }
    milliseconds = Math.max(0, time - now);
  }
  if (!Number.isSafeInteger(milliseconds) || milliseconds < 0 || milliseconds > 5000) {
    throw new Error("READ_RETRY_BUDGET_EXCEEDED");
  }
  return milliseconds;
}

async function requestPage(url, sendGet, sleep) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const reply = await sendGet(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "OData-Version": "4.0",
        "OData-MaxVersion": "4.0",
        Prefer: "odata.maxpagesize=2"
      },
      redirect: "error",
      signal: AbortSignal.timeout(10000)
    });
    if (!reply || !Number.isInteger(reply.status) || reply.status < 100 || reply.status > 599) {
      throw new Error("READ_REPLY_INVALID");
    }
    if (reply.status === 200) return reply.body;
    if (reply.status !== 429 && reply.status !== 503) {
      throw new Error("READ_HTTP_" + reply.status);
    }
    if (attempt === 2) throw new Error("READ_RETRIES_EXHAUSTED");
    await sleep(retryDelay(reply.retryAfter));
  }
}

async function readBoundedPages(apiRoot, firstUrl, sendGet, sleep) {
  if (typeof sendGet !== "function" || typeof sleep !== "function") {
    throw new TypeError("Supply the approved read transport and wait function.");
  }
  const root = absoluteUrl(apiRoot);
  if (root.protocol !== "https:" || root.username || root.password || root.search ||
      root.hash || root.pathname !== "/api/data/v9.2/") {
    throw new Error("READ_API_ROOT_INVALID");
  }
  const entityPath = checkPageUrl(firstUrl, root);
  const seen = new Set();
  const rows = [];
  let next = firstUrl;
  for (let pageNumber = 0; pageNumber < 3; pageNumber++) {
    checkPageUrl(next, root, entityPath);
    if (seen.has(next)) throw new Error("READ_PAGING_LOOP");
    seen.add(next);
    const page = await requestPage(next, sendGet, sleep);
    if (!page || typeof page !== "object" || Array.isArray(page) || !Array.isArray(page.value)) {
      throw new Error("READ_PAGE_INVALID");
    }
    if (rows.length + page.value.length > 5) throw new Error("READ_ROW_BUDGET_EXCEEDED");
    rows.push(...page.value);
    if (!Object.hasOwn(page, "@odata.nextLink")) {
      if (rows.length !== 5) throw new Error("READ_COUNT_MISMATCH");
      return rows;
    }
    if (typeof page["@odata.nextLink"] !== "string" || page["@odata.nextLink"] === "") {
      throw new Error("READ_NEXT_LINK_INVALID");
    }
    next = page["@odata.nextLink"];
  }
  throw new Error("READ_PAGE_BUDGET_EXCEEDED");
}
```

`sendGet(url, options)` is an **injected transport contract**, not an authentication implementation. The real approved adapter must honor the method/headers/redirect policy/deadline, obtain a token through the selected library for the approved source only, perform the GET, and return `{ status, retryAfter, body }` with parsed JSON on 200. It must not log tokens or raw paging URLs. The local test supplies fixtures instead of using fetch/network.

Use a correctly URL-encoded initial query. Raw whitespace/control characters are rejected before transport rather than silently stripped by the URL parser; server continuation links are validated but never repaired, decoded, re-encoded, or appended to.

The five-second maximum wait, three attempts per page, three pages, and five rows are **learning limits**, not Dataverse limits. Dataverse documents delta-seconds Retry-After on 429; this helper also accepts a canonical HTTP-date. A missing/invalid/too-long hint stops the job for review/deferred scheduling; it is never shortened to send early.

Only GET responses 429/503 are retried by this narrow policy. Authentication/authorization/validation errors and transport exceptions are not blindly retried. A production policy may add reviewed transient cases, bounded jitter, cancellation, overall deadlines and payload limits. Check SDK/connector built-in retry behavior first; stacked retry layers can multiply traffic.

The maximum is nine transport attempts and six retry waits of up to five seconds each across the three pages. Transport deadlines do not by themselves bound every authentication/library/worker activity. Any page/count/loop/error aborts the collection; do not export a partial result as a completed five-row batch.

**Expected result:** complete bounded collection, unchanged approved paging links, and measured retry/error behavior without token forwarding or silent truncation.

**Microsoft Learn:** [OData paging and nextLink](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/page-results); [Service protection and Retry-After](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Retry design boundaries](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry).

#### Step 5 - Project minimal data and require stable, verified receipts

For this fixture, the outgoing contract contains:

| Field | Meaning |
|---|---|
| sourceSystem | Stable, approved identifier for this one source environment; never reuse it for another environment |
| sourceId | Canonical Dataverse row GUID, not the reference label |
| sourceVersion | Exact observed `@odata.etag`; opaque, not a sortable sequence |
| reference | Approved synthetic `LEARN-001`-style label |
| deliveryId | Stable SHA-256 identity of source environment + row GUID + observed version |

Append this block to the **same** `integration.cjs`:

```javascript
const { createHash } = require("node:crypto");

function makeDelivery(sourceSystem, sourceId, sourceVersion, reference) {
  if (typeof sourceSystem !== "string" || !/^[a-z0-9-]{1,64}$/.test(sourceSystem)) {
    throw new Error("MAP_SOURCE_INVALID");
  }
  if (typeof sourceId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(sourceId) ||
      sourceId.toLowerCase() === "00000000-0000-0000-0000-000000000000") {
    throw new Error("MAP_ID_INVALID");
  }
  if (typeof sourceVersion !== "string" || !/^W\/"[0-9]+"$/.test(sourceVersion)) {
    throw new Error("MAP_VERSION_INVALID");
  }
  if (typeof reference !== "string" || !/^LEARN-[0-9]{3}$/.test(reference)) {
    throw new Error("MAP_REFERENCE_INVALID");
  }
  const payload = {
    sourceSystem,
    sourceId: sourceId.toLowerCase(),
    sourceVersion,
    reference
  };
  const deliveryId = createHash("sha256")
    .update(JSON.stringify([payload.sourceSystem, payload.sourceId, payload.sourceVersion]))
    .digest("hex");
  return { deliveryId, payload };
}

function prepareDeliveries(rows, sourceSystem, idColumn, referenceColumn) {
  if (!Array.isArray(rows) || rows.length !== 5 ||
      typeof idColumn !== "string" || !/^[a-z][a-z0-9_]*$/.test(idColumn) ||
      typeof referenceColumn !== "string" || !/^[a-z][a-z0-9_]*$/.test(referenceColumn) ||
      idColumn === referenceColumn) {
    throw new Error("MAP_CONTRACT_INVALID");
  }
  const deliveries = rows.map((row) => {
    if (!row || typeof row !== "object" || Array.isArray(row)) throw new Error("MAP_ROW_INVALID");
    return makeDelivery(sourceSystem, row[idColumn], row["@odata.etag"], row[referenceColumn]);
  });
  if (new Set(deliveries.map((item) => item.payload.sourceId)).size !== 5) {
    throw new Error("MAP_DUPLICATE_SOURCE_ID");
  }
  return deliveries;
}

async function deliverAll(deliveries, sendDelivery) {
  if (!Array.isArray(deliveries) || deliveries.length !== 5 || typeof sendDelivery !== "function") {
    throw new Error("DELIVERY_BATCH_INVALID");
  }
  const validated = deliveries.map((item) => {
    if (!item || typeof item !== "object" || !item.payload ||
        Object.keys(item).length !== 2 || Object.keys(item.payload).length !== 4) {
      throw new Error("DELIVERY_SHAPE_INVALID");
    }
    const value = item.payload;
    const expected = makeDelivery(value.sourceSystem, value.sourceId, value.sourceVersion, value.reference);
    if (item.deliveryId !== expected.deliveryId) throw new Error("DELIVERY_ID_MISMATCH");
    return expected;
  });
  if (new Set(validated.map((item) => item.payload.sourceSystem)).size !== 1 ||
      new Set(validated.map((item) => item.payload.sourceId)).size !== 5) {
    throw new Error("DELIVERY_SCOPE_INVALID");
  }
  const receipts = [];
  for (const item of validated) {
    const receipt = await sendDelivery(item, { signal: AbortSignal.timeout(10000) });
    if (!receipt || receipt.deliveryId !== item.deliveryId ||
        (receipt.outcome !== "Accepted" && receipt.outcome !== "Duplicate")) {
      throw new Error("DELIVERY_RECEIPT_INVALID");
    }
    receipts.push(receipt);
  }
  return receipts;
}

module.exports = { retryDelay, readBoundedPages, prepareDeliveries, deliverAll };
```

Map the actual logical columns, not display/formatted labels. Missing/secured/unexpected fields must fail validation rather than become blank/default successful records. All five rows are mapped and checked before any outbound delivery. The receiver must enforce its own input/identity checks too.

Before a real send, compare the **exact source GUID set and projected values** with the independently approved fixture inventory. Five well-formed rows can still be the wrong five rows; these helpers do not prove the query's business scope or authorization.

Persist the reviewed, protected export manifest **before the first real send**, keeping the original payload, source version and delivery ID together. It contains data, not secrets, and still needs access/retention controls. Production persistence, crash recovery and manifest integrity are separate requirements; these array helpers do not implement a durable outbox.

`sendDelivery(item, options)` must use the separately approved receiver endpoint/identity, honor its deadline and reject failed HTTP/transport outcomes. It returns an acknowledgment only after the receiver's contract is satisfied. This module does not automatically retry a POST. Verify the receipt ID and permitted outcome, not only a 2xx or a human message.

The receiver contract must atomically record the unique delivery ID **with** its receipt/effect: same ID + same payload means Duplicate; same ID + different payload is a conflict, not an overwrite. An in-memory Set/Map or "check then insert" race is not durable duplicate prevention. After a response is lost, the producer's state is Unknown until reconciled; resubmit/query the **original** manifest with the same IDs only under the receiver's reviewed recovery contract.

An ETag change produces a different delivery identity, not proof the new receipt should overwrite an older one. Dataverse explicitly warns against inferring version ordering from ETag values. A mutable destination projection needs a separate ordering/conflict policy.

**Expected result:** five minimal, distinct deliveries with stable source/version identity and verified receipts, without fabricated values, unprotected manifests, or exactly-once claims.

**Microsoft Learn:** [Opaque ETags and conditional operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api); [Alternate-key identity](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity); [Upsert scope/behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record); [Broker duplicate-detection boundaries](https://learn.microsoft.com/en-us/azure/service-bus-messaging/duplicate-detection).

#### Step 6 - Design writes, conflicts, and event-driven extensions separately

For an approved write extension, distinguish:

- **Optimistic concurrency:** PATCH with the actual observed `If-Match` ETag, or SDK RowVersion/IfRowVersionMatches. A 412/conflict needs refresh/review, not an automatic overwrite.
- **Existence guards:** `If-Match: *` can prevent an unintended create, but is not a comparison with a particular observed version. `If-None-Match: *` has different create-only semantics.
- **Business operations:** use Part 18's reviewed Resolve action when that operation's policy is needed; do not scatter direct stage updates across integrations.
- **Alternate keys/upsert:** verify the actual unique fields, non-null values, active key and standard-versus-elastic table behavior. Upsert does not make downstream emails or repeated event handling exactly-once.
- **Unknown write outcome:** timeout/connection loss does not prove "nothing happened." Inspect permitted state/correlation/receiver evidence before retrying.

| Extension | Appropriate reason to consider it | Additional work |
|---|---|---|
| Custom connector | Reuse an approved external API through Power Platform | Authentication, schemas, policies, connection identity and limits |
| Webhook | Deliver a Dataverse event to a reviewed handler | Endpoint authentication, bounded work, retries, data minimization and error handling |
| Azure Service Bus | Buffer/decouple event processing and handle scale | Message identity, receive/complete behavior, durable dedupe, dead-lettering and monitoring |
| Azure Functions/worker | Host justified custom integration logic | Supported trigger/identity/configuration, timeouts, deployment, cost and operations |

Treat queue/event redelivery as possible. Broker duplicate-detection windows are not the same as committing a destination effect exactly once forever. Keep slow/unreliable downstream work out of synchronous save paths when the requirement permits asynchronous processing; external calls do not join a Dataverse database transaction.

These are design choices, not instructions to provision every service. Do not add a webhook, Function, queue, app registration, key, custom connector, write-back or bidirectional flow without its separate requirement and approval.

**Expected result:** an explicit concurrency/recovery policy and justified future integration architecture, without expanding this read-only source lab into unapproved writes/infrastructure.

**Microsoft Learn:** [Conditional write semantics](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api); [Webhooks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks); [Dataverse/Azure integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration); [Function Service Bus trigger behavior](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus-trigger); [Custom connectors](https://learn.microsoft.com/en-us/connectors/custom-connectors/).

#### Step 7 - Run offline tests, then verify the approved real connections

After combining Steps 4-5, save this as `integration.test.cjs` beside `integration.cjs` and run `node --test integration.test.cjs` with the approved Node.js runtime. No extra test package, token, tenant, DNS lookup or server is needed.

```javascript
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { retryDelay, readBoundedPages, prepareDeliveries, deliverAll } = require("./integration.cjs");

test("five-fixture export and repeat receipts", async () => {
  const root = "https://learning.example.invalid/api/data/v9.2/";
  const first = root + "fixture_requests?$select=fixtureid,reference";
  const second = first + "&$skiptoken=%252Fpage2";
  const third = first + "&$skiptoken=%252Fpage3";
  const rows = Array.from({ length: 5 }, (_, index) => ({
    fixtureid: "00000000-0000-0000-0000-" + String(index + 1).padStart(12, "0"),
    reference: "LEARN-" + String(index + 1).padStart(3, "0"),
    "@odata.etag": 'W/"' + String(100 + index) + '"'
  }));
  const pages = new Map([
    [first, { value: rows.slice(0, 2), "@odata.nextLink": second }],
    [second, { value: rows.slice(2, 4), "@odata.nextLink": third }],
    [third, { value: rows.slice(4) }]
  ]);
  let reads = 0;
  const collected = await readBoundedPages(root, first, async (url, options) => {
    reads++;
    assert.equal(options.method, "GET");
    assert.equal(options.headers.Prefer, "odata.maxpagesize=2");
    return { status: 200, body: pages.get(url) };
  }, async () => { throw new Error("Unexpected retry in the success fixture."); });
  assert.equal(reads, 3);
  const deliveries = prepareDeliveries(collected, "learning-sandbox", "fixtureid", "reference");
  const ledger = new Map();
  const receive = async (item) => {
    const serialized = JSON.stringify(item.payload);
    if (ledger.has(item.deliveryId)) {
      assert.equal(ledger.get(item.deliveryId), serialized);
      return { deliveryId: item.deliveryId, outcome: "Duplicate" };
    }
    ledger.set(item.deliveryId, serialized);
    return { deliveryId: item.deliveryId, outcome: "Accepted" };
  };
  const accepted = await deliverAll(deliveries, receive);
  const repeated = await deliverAll(deliveries, receive);
  assert.equal(accepted.length, 5);
  assert.ok(accepted.every((item) => item.outcome === "Accepted"));
  assert.ok(repeated.every((item) => item.outcome === "Duplicate"));
  assert.equal(ledger.size, 5);
  assert.equal(retryDelay("2", 0), 2000);
  assert.throws(() => retryDelay("6", 0), /READ_RETRY_BUDGET_EXCEEDED/);
});
```

Expect one passing test, three GET callbacks, five Accepted receipts, then five Duplicate receipts with five ledger entries. All URLs/columns/versions/source aliases are local fixture values, not deployable metadata. The Map is deliberately an **in-memory test double**, not production persistence or proof of atomic receiver behavior.

Extend the local tests and record exact counts/outcomes:

| Case | Expected evidence |
|---|---|
| 401/403 or other non-retryable response | One attempt, explicit failure, no export |
| 429/503 with valid permitted Retry-After | Honor the delay; at most three attempts for that page |
| Repeated throttling/long or malformed hint | Stop at the stated attempt/wait budget; never shorten the server wait |
| Timeout/network rejection or malformed page | Explicit failure, no completed partial batch |
| Cross-origin/path/credential/fragment nextLink, relative link or paging loop | Reject before dispatching that next request |
| More than three pages, more/fewer than five rows, duplicate source GUID | Explicit budget/count/mapping failure |
| Missing/wrong-type ID/reference/ETag, changed environment identity | Reject or produce a correctly different delivery identity; no guessed fallback |
| Same ID/version but changed payload | Receiver conflict, not a silent duplicate success |
| Invalid receipt ID/outcome or downstream failure | Stop; already committed receipts may need reconciliation |
| Lost response after receiver commit | Unknown producer outcome, same-manifest recovery, no new delivery key |

For live tests, first verify consent/roles/environment/endpoint/policies and the restricted source query. Keep token acquisition and a single permitted read separate from "all five rows exported." Then run the five-row manifest, denied/expired credential tests, paging, repeated delivery and a controlled downstream failure only with approval.

Verify actual receiver entries/receipts and fields against the exact approved source GUIDs, versions and references, not just HTTP status or callback counts. Test the real durable receiver with duplicate/concurrent delivery and crash/restart before claiming recovery. Distinguish accepted = 5, repeated = 5, distinct entries = 5, added-on-repeat = 0. Account for all failed/unknown items and compare expected/actual data before declaring completion.

**Expected result:** reproducible local normal/negative cases plus separately approved identity/paging/receipt/failure/recovery evidence from the actual systems.

**Microsoft Learn:** [Authentication requirements](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/authenticate-oauth); [Paging rules](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/page-results); [Throttling/retry behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Retry/recovery design](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry).

#### Step 8 - Complete the eight-item integration evidence pack

1. Direction, source of truth, fixture inventory, permitted data/operations, expected counts and owners.
2. Source/destination authentication, application users/connections, scopes/roles/policies, secret storage and rotation ownership.
3. Actual table/entity-set/column/query mappings, GUID/version/reference semantics, and minimal request/response contracts.
4. Paging completeness/ordering limits, exact nextLink behavior, measured attempts/delays/deadlines, and no partial-success reporting.
5. Protected original manifest, environment-scoped delivery identities, receiver atomicity/dedupe contract and unknown-outcome recovery.
6. Local test commands/results plus actual permitted/denied/expired credential, paging, repeated/concurrent delivery and downstream-failure evidence.
7. Sanitized correlation/status/count/timing diagnostics, reconciliation, alert/dead-letter/escalation rules and outstanding issues.
8. Approved activation/rollback/retention/performance plan, remaining owners/gaps, and Ready or Blocked status.

Log event/correlation identifiers, safe status/reason codes, counts, attempts and durations. Do not dump authorization headers, secrets, full paging URLs/skip tokens, arbitrary payloads, or real personal data. Manifests, receipt stores and profiler/log exports are data assets even if they contain no password.

Stop/rollback the intended job or integration components through the approved process. Disabling a job does not undo already accepted receiver entries; deleting Dataverse rows or resetting delivery IDs is not a safe generic repair. Review partial/unknown work and actual state before any replay or compensating operation.

Local success means **locally verified only** until real identities, policies, data scopes, durable receipts and recovery are tested. Full ALM/operational release gates remain in Stage 4. No real environment, Azure resource, credential, outbound integration or record operation has been changed by authoring this lesson.

**Expected result:** an auditable, accurately scoped integration record with count-based reconciliation and explicit deployment/recovery gaps.

**Microsoft Learn:** [Service protection/monitoring concerns](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Application identity management](https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users); [Secret-storage concepts](https://learn.microsoft.com/en-us/azure/key-vault/general/basic-concepts); [Data-policy boundary](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention).

#### Official references for this part

- [Dataverse Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview)
- [SDK for .NET](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/overview)
- [OAuth authentication](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/authenticate-oauth)
- [MSAL](https://learn.microsoft.com/en-us/entra/identity-platform/msal-overview)
- [Server-to-server authentication](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-web-applications-server-server-s2s-authentication)
- [Application users](https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users)
- [Key Vault concepts](https://learn.microsoft.com/en-us/azure/key-vault/general/basic-concepts)
- [OData query options](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/overview)
- [FetchXML](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/fetchxml/overview)
- [Web API table operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-operations-web-api)
- [Related-row operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/associate-disassociate-entities-using-web-api)
- [Paging and nextLink](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/page-results)
- [Batch/change sets](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/execute-batch-operations-using-web-api)
- [Service protection and Retry-After](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
- [Retry design](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
- [ETags and conditional writes](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api)
- [Alternate keys](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity)
- [Upsert](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record)
- [Broker duplicate detection](https://learn.microsoft.com/en-us/azure/service-bus-messaging/duplicate-detection)
- [Custom connectors](https://learn.microsoft.com/en-us/connectors/custom-connectors/)
- [Webhooks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks)
- [Dataverse/Azure integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration)
- [Function Service Bus triggers](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus-trigger)
- [Data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)

**Practice goal:** build/test the five-row one-way receipt export locally; only with explicit approval connect the real source/receiver, reconcile normal/repeated/failed/unknown outcomes and complete the eight evidence items.

**Readiness check:** distinguish authentication from authorization, complete all pages, enforce actual budgets, preserve version/identity, and verify receiver state without duplicate effects or secret exposure. Do not claim a cached Map, an HTTP success, upsert, or a retry loop proves durable synchronization or exactly-once processing.

### 20 - PCF components

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: PCF component inputs and outputs
    PROPERTIES["Properties"] --> CONTROL["PCF control"]
    CONTROL --> UI["Render UI"]
    CONTROL --> CHANGE["Notify changes"]
```

**Prerequisites:** Part 15 JavaScript/TypeScript foundations, relevant client/data API knowledge, the project solution, and supported Node.js/npm and Power Platform CLI tooling.

**Planned topics:**

- **Choose the component:** standard UI first; field versus dataset, supported host, and a bounded read-only request-stage card.
- **Build the contract:** manifest, generated types, lifecycle, localized text, safe rendering, and intentional output behavior.
- **Verify and deliver:** local logic/DOM/harness tests, actual permissions/accessibility, production packaging, and solution dependencies.

#### Start here

Power Apps component framework (PCF) creates **code components hosted by Power Apps**. It is not a plug-in, form-event library, web resource page, Canvas app, or custom page. PCF is not supported for on-premises environments.

The first example is deliberately a **read-only Request Stage summary** on the approved model-driven custom request form. It displays Open, In Progress or Resolved using verified numeric Choice mappings, and gives explicit missing/setup/unsupported/unavailable feedback. It does not resolve a request, call a service, change a column, or replace Part 17/18 validation and authorization.

Local source generation/builds and synthetic tests need no tenant connection. Importing/pushing components, adding them to a form, configuring environments and testing actual records require explicit approval. Do not treat a successful local harness as deployment or acceptance.

#### Step 1 - Decide whether custom UI is justified and choose the host

| Choice | Typical purpose | Boundary |
|---|---|---|
| Standard Choice control/form configuration | Ordinary selection/display of Request Stage | Prefer it when it meets the UX requirement |
| Field code component | A reusable presentation/editor around one bound value and declared inputs | This lab is a read-only presentation, not an editor |
| Dataset code component | A collection experience such as a specialized grid/calendar | Requires record/column/loading/paging/selection design |
| React/platform-library component | Justified richer UI using the supported rendering model | Not required for this small static card |
| Canvas app/custom page | A separate task/app surface | Part 21; do not build it merely to demonstrate PCF |

Agree why a compact reusable summary and explicit state feedback help this learning scenario. If the standard control already suffices, record that decision and keep PCF as a local learning exercise instead of adding redundant production UI.

For a dataset variation, use the dataset's records, columns, sorted IDs, loading/error and paging APIs. Do not assume it is a single field or copy Part 19's raw OData continuation loop into a host-managed dataset. Repeated refresh/load calls from every updateView can create loops and performance problems.

This example targets a **model-driven online main form**. Canvas/Power Pages/mobile/offline support and API availability must be checked separately; a component's framework-level availability does not certify every API or host combination. No WebAPI, formContext, browser storage, or external service is needed here.

**Expected result:** a documented UI requirement, field/dataset distinction, supported target host, and standard-control alternative.

**Microsoft Learn:** [PCF overview/availability](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview); [Dataset API](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/dataset); [React/platform libraries](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/react-controls-platform-libraries); [Host limitations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/limitations).

#### Step 2 - Scaffold an isolated local project and record the tooling

Use an approved user-owned source folder, not this website's source or a production solution checkout. Verify supported Node.js LTS/npm, Power Platform CLI, editor, package source/policies and the solution-build tools before installing anything.

In the new folder, the supported scaffold command is:

```powershell
pac pcf init --namespace Learning --name RequestStageCard --template field --framework none
npm.cmd install
```

The scaffold creates the dependency manifest before install. Record actual CLI/Node/package/build-tool versions and retain the generated lockfile. Do not install arbitrary global tooling, approve unexpected install scripts, disable TLS checks, or connect to a tenant merely because a local command fails.

| Generated item | Purpose |
|---|---|
| `.pcfproj` | Component project/build integration |
| Component folder and `ControlManifest.Input.xml` | Declared component identity, properties and resources |
| `index.ts` | StandardControl lifecycle adapter |
| `generated/ManifestTypes.d.ts` after generation | Types derived from the manifest, not hand-authored substitutes |
| `package.json` / lockfile / TypeScript and lint configuration | Repeatable local tooling |

Use the namespace/class/folder names consistently. `Learning` is a teaching namespace; actual publisher/solution identities must be reviewed before deployment. `--framework none` deliberately uses native markup without adding a rendering library for three paragraphs.

**Expected result:** a reproducible local field project with supported tools, no environment connection, and understood generated-versus-authored files.

**Microsoft Learn:** [PCF CLI scaffold/options](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/pcf); [Create/build a component](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/create-custom-controls-using-pcf); [First-component prerequisites/workflow](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/implementing-controls-using-typescript).

#### Step 3 - Define the manifest and actual binding contract

Replace the component's manifest with this teaching contract:

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest>
  <control namespace="Learning" constructor="RequestStageCard" version="0.0.1"
           display-name-key="ControlDisplayName" description-key="ControlDescription"
           control-type="standard">
    <external-service-usage enabled="false" />
    <property name="requestStage" display-name-key="StageProperty"
              description-key="StageDescription" of-type="OptionSet" usage="bound" required="true" />
    <property name="openValue" display-name-key="OpenProperty"
              description-key="MapDescription" of-type="Whole.None" usage="input" required="true" />
    <property name="inProgressValue" display-name-key="InProgressProperty"
              description-key="MapDescription" of-type="Whole.None" usage="input" required="true" />
    <property name="resolvedValue" display-name-key="ResolvedProperty"
              description-key="MapDescription" of-type="Whole.None" usage="input" required="true" />
    <resources>
      <code path="index.ts" order="1" />
      <css path="css/RequestStageCard.css" order="1" />
      <resx path="strings/RequestStageCard.1033.resx" version="1.0.0" />
    </resources>
  </control>
</manifest>
```

The manifest property name `requestStage` is the component contract, **not an assumed Dataverse logical column name**. In the actual form configuration, bind it to the approved custom Request Stage single Choice from Part 12. Do not substitute system Status/Status Reason or a BPF stage.

Set the three numeric inputs to the actual stored Open/In Progress/Resolved option values, not localized labels or tutorial fixture numbers. They must be distinct valid 32-bit integers; zero is a possible numeric value, not "missing." No numeric default is silently assumed.

Bound properties can participate in output changes; input properties configure the component. This component deliberately never notifies an output change and supplies no updated bound value. That design is not an editor template; later editing would need its own value/disabled/security/null/persistence contract.

All resource paths/class names must match the authored files. Regenerate types after manifest changes instead of editing ManifestTypes or adding casts to hide a mismatch.

**Expected result:** one actual Choice binding, three reviewed input mappings, and declared code/CSS/localization resources with no external-service feature.

**Microsoft Learn:** [Property types/usage](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/property); [Resources](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resources); [Model-driven field component/metadata/security](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/tutorial-create-model-driven-field-component).

#### Step 4 - Separate state classification from the PCF lifecycle

Add `StageState.ts` inside the component folder:

```typescript
export interface StageMapping {
  open: number | null;
  inProgress: number | null;
  resolved: number | null;
}

export type StageState =
  | "open" | "inProgress" | "resolved"
  | "missing" | "setup" | "unsupported" | "unavailable";

function isChoiceInteger(value: number | null): value is number {
  return typeof value === "number" && Number.isInteger(value) &&
    value >= -2147483648 && value <= 2147483647;
}

export function classifyStage(value: number | null, mapping: StageMapping): StageState {
  const codes = [mapping.open, mapping.inProgress, mapping.resolved];
  if (!codes.every(isChoiceInteger) || new Set(codes).size !== 3) return "setup";
  if (value === null) return "missing";
  if (!isChoiceInteger(value)) return "unsupported";
  if (value === mapping.open) return "open";
  if (value === mapping.inProgress) return "inProgress";
  if (value === mapping.resolved) return "resolved";
  return "unsupported";
}
```

The helper does not read records or infer permissions. Null may mean a field is unset **or temporarily not ready**; do not invent Open/zero or permanently cache an earlier record's stage.

Replace `index.ts` with:

```typescript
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
```

The adapter checks unreadable/error states **before reading the stage raw value** and clears the old status/help on a state change before looking up new resource strings. A missing resource must not leave the previous record's stage visible after access is lost. It does not show raw error payloads. These client checks are respectful presentation behavior, not a substitute for Dataverse security.

Creating/updating DOM **inside the supplied component container** is different from manipulating the host app's HTML. Do not search the surrounding form DOM, use Xrm/formContext/private APIs, or store records/tokens in localStorage/sessionStorage.

**Expected result:** a typed, independently testable classifier and a small adapter with explicit state feedback, no default stage, no retained record context, and no data calls/writes.

**Microsoft Learn:** [StandardControl lifecycle](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control); [updateView and temporary nulls](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/updateview); [Best practices/security/host DOM](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-best-practices); [Localized getString/fallback behavior](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/resources/getstring).

#### Step 5 - Add scoped styling and localized, accessible feedback

Create `css\RequestStageCard.css` inside the component folder:

```css
.learning-stage-card {
  box-sizing: border-box;
  max-inline-size: 100%;
  padding: 0.75rem;
  border: 1px solid currentColor;
  border-radius: 0.25rem;
  color: inherit;
  background: transparent;
  overflow-wrap: anywhere;
}
.learning-stage-card .learning-stage-card__title {
  margin: 0 0 0.35rem;
  font-weight: 600;
}
.learning-stage-card .learning-stage-card__state {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
}
.learning-stage-card .learning-stage-card__help {
  margin: 0.5rem 0 0;
  line-height: 1.4;
}
```

Create `strings\RequestStageCard.1033.resx` with the declared English resources:

```xml
<?xml version="1.0" encoding="utf-8"?>
<root>
  <resheader name="resmimetype"><value>text/microsoft-resx</value></resheader>
  <resheader name="version"><value>2.0</value></resheader>
  <resheader name="reader"><value>System.Resources.ResXResourceReader, System.Windows.Forms, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089</value></resheader>
  <resheader name="writer"><value>System.Resources.ResXResourceWriter, System.Windows.Forms, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089</value></resheader>
  <data name="ControlDisplayName" xml:space="preserve"><value>Request stage summary</value></data>
  <data name="ControlDescription" xml:space="preserve"><value>Read-only summary of the configured custom Request Stage.</value></data>
  <data name="StageProperty" xml:space="preserve"><value>Request Stage</value></data>
  <data name="StageDescription" xml:space="preserve"><value>Bind the approved custom single Choice column.</value></data>
  <data name="OpenProperty" xml:space="preserve"><value>Open option value</value></data>
  <data name="InProgressProperty" xml:space="preserve"><value>In Progress option value</value></data>
  <data name="ResolvedProperty" xml:space="preserve"><value>Resolved option value</value></data>
  <data name="MapDescription" xml:space="preserve"><value>Use the actual numeric Choice value, not a fixture number.</value></data>
  <data name="State_open" xml:space="preserve"><value>Open</value></data>
  <data name="State_inProgress" xml:space="preserve"><value>In Progress</value></data>
  <data name="State_resolved" xml:space="preserve"><value>Resolved</value></data>
  <data name="State_missing" xml:space="preserve"><value>Stage not available yet</value></data>
  <data name="State_setup" xml:space="preserve"><value>Stage mapping needs attention</value></data>
  <data name="State_unsupported" xml:space="preserve"><value>Unsupported stage value</value></data>
  <data name="State_unavailable" xml:space="preserve"><value>Stage unavailable</value></data>
  <data name="ReadOnlyNote" xml:space="preserve"><value>Read-only summary. Use approved application behavior to make changes.</value></data>
  <data name="Help_missing" xml:space="preserve"><value>Wait for data or check that a stage is set.</value></data>
  <data name="Help_setup" xml:space="preserve"><value>Review the three actual, distinct Choice mappings.</value></data>
  <data name="Help_unsupported" xml:space="preserve"><value>Review the current value and configured stage mappings.</value></data>
  <data name="Help_unavailable" xml:space="preserve"><value>Ask the learning owner to check column access and data availability.</value></data>
</root>
```

Use these keys consistently; getString otherwise returns a missing key's identifier, so the adapter explicitly surfaces incomplete resources instead of presenting that as finished UI. Add reviewed translations/LCIDs for actual supported locales; one 1033 resource is not a claim of full multilingual acceptance.

The card uses visible text, not color alone, to convey state. It has no fake button, positive tabindex, hidden interactive control or keyboard handler. It should add **zero tab stops**, preserve surrounding focus and avoid repeated live-region announcements for unchanged updates. Native markup is intentional for a read-only summary; richer interactive components need their own keyboard, labeling, focus and screen-reader design.

Inherit host colors and use scoped selectors, wrapping text and relative sizing. Test real contrast/high-contrast themes and 200% zoom rather than assuming CSS or a screenshot proves accessibility.

**Expected result:** complete resource keys and bounded styling, with meaningful readable state/help and an explicit locale/accessibility test plan.

**Microsoft Learn:** [Resource declarations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resources); [RESX localization](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resx); [Code-component accessibility guidance](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-best-practices).

#### Step 6 - Build, understand outputs, and run local lifecycle tests

Run the generated project's scripts, not a handwritten substitute type definition:

```powershell
npm.cmd run refreshTypes
npm.cmd run build -- --buildMode production
```

Verify actual manifest validation, generated IInputs/IOutputs, lint, TypeScript and bundle results. Do not hide a mismatch with `any`, edit generated types, disable rules, or deploy a development bundle to make the check appear successful.

| Lifecycle surface | Example behavior | What an editor would additionally need |
|---|---|---|
| init | Create one owned root with three text paragraphs, then render the current context | Register owned interaction handlers once |
| updateView | Reevaluate current values/access/resources; reuse the same elements | Reconcile authoritative host updates with pending user changes |
| notifyOutputChanged | **Never called** by this read-only card | Notify deliberately after a valid permitted user change, not on every render |
| getOutputs | `{}`: no updated bound value is supplied | Return the correctly typed changed bound property with reviewed null/clear semantics |
| destroy | Remove the owned root and release element references | Also remove listeners, timers, subscriptions or framework mounts the editor owns |

Output notification is not a saved-record receipt. The host's binding/dirty/save behavior and server validation still decide persistence. Do not turn the read-only example into a stage editor by merely changing getOutputs or adding an OnChange loop.

For a first classifier test, compile the authored helper with the project's installed compiler:

```powershell
.\node_modules\.bin\tsc.cmd .\RequestStageCard\StageState.ts --target ES2020 --module commonjs --outDir .\.local-tests --skipLibCheck --types node
node --test .\tests\stage-state.test.cjs
```

Create `tests\stage-state.test.cjs` with:

```javascript
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { classifyStage } = require("../.local-tests/StageState.js");

test("configured stage classification", () => {
  const mapping = { open: 0, inProgress: 1, resolved: 2 };
  assert.equal(classifyStage(0, mapping), "open");
  assert.equal(classifyStage(1, mapping), "inProgress");
  assert.equal(classifyStage(2, mapping), "resolved");
  assert.equal(classifyStage(null, mapping), "missing");
  assert.equal(classifyStage(99, mapping), "unsupported");
  assert.equal(classifyStage(1, { ...mapping, resolved: 1 }), "setup");
});
```

Expect one passing test with six checks. The option numbers are synthetic test values, not environment mappings. This test proves neither PCF host security nor Dataverse binding.

Extend local tests with the real PCF types and an appropriate DOM/test fixture:

- All three mapped values, valid zero, null, unknown/noninteger values, missing/out-of-range/duplicate mappings.
- Error/unreadable properties, readable-but-not-editable data, delayed null-to-value and record/security changes; unreadable data must not expose an old value.
- init/update/destroy/remount, multiple component instances, no growth beyond one root/three paragraphs, no output notifications or record writes.
- At least 100 identical updates: same root/text nodes, no redundant text/attribute mutations and no focus movement.
- No added tab stops, complete localized keys, literal text rather than HTML injection, and explicit missing-resource failures.

Use `npm.cmd start` or the generated harness script for local visual checks. Harness metadata/security/API availability and exact layout differ from a deployed host; an unsupported harness capability should be recorded and checked with a focused mock or approved platform test, not replaced with guessed production values.

**Expected result:** a genuine component build plus helper/lifecycle/DOM/harness evidence, clearly separated from actual form/save/security acceptance.

**Microsoft Learn:** [Lifecycle methods](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control); [getOutputs contract](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/getoutputs); [destroy cleanup](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/destroy); [Harness/debugging limitations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/debugging-custom-controls); [Build/release practices](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-alm).

#### Step 7 - Package, attach and verify only in the approved environment

Obtain approval before push/import/form changes. A local `.pcfproj` build or bundle is not itself a configured form experience.

1. Use the reviewed publisher/solution and supported solution project (`.cdsproj`) referencing the component project; create the intended production/release solution artifact.
2. Record component/resource/solution versions, package contents, dependencies and build mode. `npm build` produces component artifacts; it does not prove a solution ZIP was built or imported.
3. If using `pac pcf push` for an explicitly approved development test, verify environment, publisher prefix and target solution first. Without a solution selection it can use a temporary PowerAppsTools solution; it is not a production ALM shortcut.
4. Import the reviewed artifact, add the code component to the intended custom Request Stage field on the actual main form, and configure all three numeric inputs from verified metadata.
5. Save/publish only the intended form/app components and test as approved non-admin personas. Keep a usable standard-control route for actual stage changes; this card intentionally provides no editor.
6. Verify fresh/empty records, known/unknown stage values, readonly and unreadable columns, record switching, form navigation and actual loaded version.

Prove that loading, rerendering, errors, unmounting and remounting cause **no dirty field, output-driven value clearing or unintended save**. Local `{}` outputs and a callback counter are not a substitute for this actual host check. Existing Part 16 guidance and Part 17/18 rules remain independent.

Check keyboard navigation past the card, screen-reader name/state/help announcements, 200% zoom, narrow containers, themes/high contrast and any intended device. Multiple instances must not collide or alter neighboring controls. A web-only test does not certify mobile/offline/Canvas/Power Pages.

Set a numeric performance budget appropriate to the approved host and measure actual load/update behavior. The local 100-update structural test is useful but does not prove tenant/browser/device timing or eliminate solution dependency costs.

**Expected result:** a reviewed package and verified form binding/version/no-write UX, or an explicit unperformed/Blocked deployment and host-test record.

**Microsoft Learn:** [Component ALM/build modes](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-alm); [Package/import a component](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/import-custom-controls); [Add code components to model-driven apps](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity); [PCF push behavior](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/pcf).

#### Step 8 - Complete the eight-item component evidence pack

1. Requirement/standard-control alternative, field/dataset choice, target host and intentionally read-only scope.
2. Tool/runtime/package/lockfile versions, generated project/types, source inventory and build/lint results.
3. Manifest identity/properties/resources, actual Choice binding/mappings, no guessed defaults or external features.
4. Pure helper and adapter evidence for missing/setup/unknown/unavailable states, lifecycle and resource failures.
5. Output/no-write/cleanup/focus behavior, multiple instances and the measured 100-update structural test.
6. Actual package/import/form/version/persona/binding/dirty-state tests, with unavailable host capabilities recorded honestly.
7. Keyboard/screen-reader/zoom/theme/device/localization and numeric performance results or explicit gaps/owners.
8. Approved solution/version/dependency/rollback plan and Ready or Blocked status.

Rollback should restore the intended form's standard control or reviewed previous component/solution version, with dependencies and other component instances checked first. Do not delete a shared component or assume removing a bundle reverses form configuration.

PCF is a scenario-dependent extension, not a compulsory deliverable when standard controls satisfy the requirement. Local type/DOM/harness success means **locally verified only** until actual host, security, persistence and accessibility tests run. Authoring this lesson does not import, push, publish, change a record or enable a tenant feature.

**Expected result:** an auditable component decision and evidence pack with supported APIs, explicit no-write behavior, meaningful failure feedback and honest deployment/accessibility gaps.

**Microsoft Learn:** [Best practices/host/API/accessibility boundaries](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-best-practices); [Host limitations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/limitations); [Component ALM/versioning](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-alm); [Framework overview/licensing](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview).

#### Official references for this part

- [PCF overview/availability/licensing](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview)
- [PCF CLI/scaffold/push](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/pcf)
- [Create/build component tooling](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/create-custom-controls-using-pcf)
- [First-component workflow](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/implementing-controls-using-typescript)
- [Manifest property types/usage](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/property)
- [Manifest resources](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resources)
- [RESX localization](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/manifest-schema-reference/resx)
- [StandardControl lifecycle](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control)
- [updateView/null behavior](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/updateview)
- [getOutputs](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/getoutputs)
- [destroy](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/control/destroy)
- [getString/missing keys](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/resources/getstring)
- [Model-driven field metadata/security tutorial](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/tutorial-create-model-driven-field-component)
- [Dataset API](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/dataset)
- [React/platform libraries](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/react-controls-platform-libraries)
- [Best practices/accessibility/security/host DOM](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-best-practices)
- [Harness/debugging limitations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/debugging-custom-controls)
- [Host limitations](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/limitations)
- [Build modes/solutions/versioning](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/code-components-alm)
- [Packaging/import](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/import-custom-controls)
- [Model-driven form association](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity)

**Practice goal:** justify and locally build/test the read-only stage card, or retain the standard control; only with explicit approval package/import/configure it and verify all eight evidence items.

**Readiness check:** explain manifest/binding/lifecycle/output behavior; test real mappings, null/invalid/unavailable input, no-write behavior, accessibility, cleanup, performance and solution dependencies. Do not treat a successful build, DOM mock, disabled field or attractive status card as proof of deployment, security or persistence.

### 21 - Canvas apps and custom pages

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

#### Start here

A **Canvas app** is a separately designed app experience. A **custom page** uses Canvas capabilities as a solution component inside a model-driven app; it is not the same thing as an embedded Canvas app, PCF control, or external website.

Choose **one** bounded learning path:

- **Canvas lane:** one screen to browse permitted synthetic requests and edit an existing request's approved text fields using an Edit form.
- **Custom-page lane:** a read-only review dialog for the saved request supplied by the host. Return to the standard model-driven form for changes.

Do not build both merely to finish the roadmap. Keep the standard app when its forms/views already meet the task. This part does not change system Status, bypass the Part 17 rule, implement a second Resolve operation, or make client formulas an authorization boundary.

App/page creation, connections, sharing, commands, publication, record reads/writes and tenant features all require their own approval. Local formula/navigation tests are not evidence that an app has been created or a tenant operation performed.

#### Step 1 - Choose the surface and define a measurable task

| Surface | Appropriate reason | Learning boundary |
|---|---|---|
| Standard form/view/dashboard | Existing supported UX already meets the need | No new app required |
| Standalone Canvas app | A justified task-led layout outside the model-driven shell | Separate sharing/navigation/app lifecycle |
| Custom page | A task inside the model-driven app, inline/dialog/pane as supported | Host parameters, limitations and publication apply |
| Embedded Canvas/PCF | A different supported extension with its own contract | Not interchangeable with a custom page |

For Canvas, agree the selected existing-row fields and save/discard behavior. The example uses Request Title and Resolution Summary only; Request Stage remains read-only. Server validation still decides whether a summary change is allowed.

For the custom page, agree that it reviews **exactly the supplied saved request**, not the first row in a table. Missing/malformed/wrong-table context and unavailable data must produce explicit feedback and no guessed record.

Record target devices, roles, data scope, allowed operations, expected request IDs and the reason a standard form is insufficient. Neither an attractive screen nor a successful launch proves the correct row or permission was used.

**Expected result:** one selected surface and an exact task/record/behavior agreement, without unnecessary UI technologies.

**Microsoft Learn:** [Canvas app foundations](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started); [Custom-page overview and embedded-app distinction](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-overview); [Custom-page supported controls/layout](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/design-page-for-model-app).

#### Step 2 - Prepare the approved solution, schema, connection and controls

Create only the selected app/page in the reviewed learning solution/environment. For a custom page, create it through the supported solution/model-driven app designer and add it to the intended host app.

These are **teaching aliases**, not instructions to rename actual components:

| Example name | Verify/substitute the actual value |
|---|---|
| `'Service Requests'` | Dataverse data-source/table display name in the formula editor |
| `'Request Id'` | GUID primary-key column, not the primary-name text |
| `'Request Title'` / `'Resolution Summary'` | Actual text columns and their permissions/constraints |
| `learn_servicerequest` | Actual request table logical name for navigation/context validation |
| `galRequests`, `txtSearch`, `frmRequest` | Controls created for the Canvas lane |
| `varRequest`, `varLoadState`, `varBusy` | Deliberate app variables, not Dataverse columns |

Use the formula editor's typed names/IntelliSense. Display names, logical names, Choice values, GUIDs and lookup records are different contracts. Do not compare a Choice to an English string or paste a numeric OptionSet value into an unrelated Canvas formula.

Verify actual connection/environment identity, roles, row/column permissions, policies, licenses and intended read/write scope. Canvas app sharing does **not** grant Dataverse permissions. A custom page's host-app availability is not proof of data access, and other connector/flow connections can have their own execution identities.

For the Canvas examples, use a classic text input (`txtSearch.Text`) and classic Edit form properties. Modern controls can have different property names; do not copy a `.Text` formula onto a control that expects another property. Custom pages also support only their documented control/API set.

Use containers, explicit labels and a visible status/error area. For the Canvas lane, keep the gallery/form on the first screen in this small example; this also avoids assuming cross-screen exit-confirmation references work under delayed-loading settings.

**Expected result:** a verified data/control naming sheet and least-privilege app setup, or explicit Blocked status without guessed bindings or new privileges.

**Microsoft Learn:** [Native Dataverse connection/types/delegation](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-common-data-service); [Canvas sharing and data permissions](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app); [Add a custom page](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-page-to-model-app); [Edit form properties](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-form-detail).

#### Step 3 - Learn Power Fx values, behavior, scope and delegation

| Concept | Meaning/example |
|---|---|
| Property formula | Calculates a value such as Text, Items, Visible or DisplayMode |
| Behavior formula | Runs an action such as Set, Navigate or SubmitForm from an appropriate event |
| Record/table | One typed row versus a set of typed rows |
| With | Names values within the formula's local scope |
| Set / UpdateContext | App-wide variable versus screen-context variable |
| Blank / Error | Missing value versus a failed computation/operation; do not merge them into fake success |
| IfError | Handles a failure explicitly; replacement/result types still need to be compatible |

Examples use English-style commas for function arguments and semicolons for behavior chaining. Authoring locales can use different separators. Do not "fix" a locale/type error by changing GUID columns to text or disabling formula-level error handling.

For the Canvas lane, use this **galRequests.Items** formula after mapping the aliases:

```powerfx
Filter(
    'Service Requests',
    StartsWith('Request Title', txtSearch.Text)
)
```

Check delegation for the exact Dataverse data source, functions, types and operators. Convert a supplied identifier to a GUID **outside** the row predicate, then compare the GUID key directly; avoid a conversion of every key to text.

Do not use `ClearCollect` over the entire remote table as a delegation fix. A collection/literal fixture is local data; its correct Filter/LookUp result says nothing about a remote query's completeness. Raising the app's row limit is not a substitute for delegable formulas.

Inspect warnings and Live Monitor queries. In an approved test, temporarily use a low data-row limit such as 1, select/search for a known fixture outside the first locally returned row, and compare the exact expected GUIDs with the server-backed result. Restore settings afterward; no warning or five visible rows alone proves completeness.

**Expected result:** understood formula/property/behavior scope and a typed, deliberately tested query rather than a silently truncated client-side copy.

**Microsoft Learn:** [Power Fx overview](https://learn.microsoft.com/en-us/power-platform/power-fx/overview); [Behavior formulas](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/working-with-formulas-in-depth); [With](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-with); [Filter/LookUp](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-filter-lookup); [Delegation](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview); [IfError and type compatibility](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-iferror).

#### Step 4 - Canvas lane: select and load an existing record deliberately

Skip this lane when building only the custom page. Configure the Canvas form:

- **DataSource:** `'Service Requests'`; **Item:** `varRequest`; **DefaultMode:** `FormMode.Edit`.
- Include only the reviewed text fields/cards. Preserve generated data-field/update/type/validation bindings; do not substitute defaults or expose a New/Defaults path.
- Show the form for Ready or ReviewRequired state; allow editing only when Ready, not busy, and without an unhandled app error.
- Set a visible error banner from `varLoadState` / `varAppError`, not from a guessed interpretation of a blank gallery.

For example, set **frmRequest.Visible** to `varLoadState = "Ready" || varLoadState = "ReviewRequired"`. For each intended editable data card, set its **DisplayMode** to `If(varBusy || varAppError || varLoadState <> "Ready", DisplayMode.Disabled, Parent.DisplayMode)` and preserve the inner controls' generated inheritance. A form's DisplayMode is derived from Mode and cannot be set independently. Disable Save for the same guards and when the form is invalid or has no changes; its OnSelect still rechecks them below.

Initialize the app's learning state in **App.OnStart**:

```powerfx
Set(varBusy, false);
Set(varAppError, false);
Set(varReadFailed, false);
Set(varRequest, Blank());
Set(varLoadState, "NoSelection")
```

The other typed assignments below establish varRequest's actual Dataverse record type. A blank selection is not permission to insert or display the first row.

Use this **gallery row OnSelect** pattern:

```powerfx
If(
    varBusy || frmRequest.Unsaved || varAppError,
    Notify("Finish or explicitly discard existing work and review any app error first.", NotificationType.Warning),
    Set(varTargetId, ThisItem.'Request Id');
    Set(varLoadState, "Loading");
    Set(varRequest, Blank());
    Set(varReadFailed, false);
    Set(
        varRequest,
        IfError(
            LookUp('Service Requests', 'Request Id' = varTargetId),
            Set(varReadFailed, true);
            Blank()
        )
    );
    Set(
        varLoadState,
        If(varReadFailed, "ReadError", IsBlank(varRequest), "Unavailable", "Ready")
    );
    If(varLoadState = "Ready", EditForm(frmRequest))
)
```

The error replacement ends in Blank so the record-valued result remains compatible, **and** sets a separate failure flag. An unavailable row is not automatically "not found": access filtering, deletion, consent or data availability can also matter. Do not fall back to ThisItem, First, a previous record, or fabricated default data after a failed read.

For unexpected runtime errors, configure **App.OnError**:

```powerfx
Set(varAppError, true);
Notify("The app encountered an error. Review the data connection and permitted diagnostics before continuing.", NotificationType.Error)
```

Inspect sanitized diagnostics in Live Monitor. Hide/disable the list and save controls while that flag is set; keep a clear error banner. Do not clear the flag merely to obtain a success state or discard a draft automatically.

**Expected result:** a deliberately selected, freshly queried typed existing row, with loading/read-error/unavailable states and preserved unsaved-work boundaries.

**Microsoft Learn:** [Form control/item/mode](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-form-detail); [Set](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-set); [Error handling](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-iferror); [App lifecycle/error/exit properties](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/object-app).

#### Step 5 - Custom-page lane: validate host context before any lookup

Skip this lane when building only the standalone Canvas screen. This branch is **read-only**, avoiding custom-page unsaved-edit/close limitations.

The selected route is **Xrm.Navigation.navigateTo** with `pageType: "custom"`, the actual custom-page **logical name**, `entityName` and `recordId`. This route exposes `Param("entityName")` and `Param("recordId")`. Other navigation routes can use different parameter contracts; do not mix the `id`/`etn` examples with this route without a separate verified adaptation.

Create a named formula **TriageContext** in App.Formulas: enter `TriageContext =`, the following expression, and the final formula separator required by the authoring locale. Substitute the actual expected table logical name:

```powerfx
With(
    {
        rawId: Param("recordId"),
        rawEntity: Param("entityName"),
        expectedEntity: "learn_servicerequest"
    },
    With(
        { candidate: IfError(GUID(rawId), Blank()) },
        If(
            IsBlank(rawId),
            { State: "MissingContext", RequestId: Blank() },
            rawEntity <> expectedEntity,
            { State: "WrongTable", RequestId: Blank() },
            IsBlank(candidate) || candidate = GUID("00000000-0000-0000-0000-000000000000"),
            { State: "InvalidContext", RequestId: Blank() },
            { State: "Ready", RequestId: candidate }
        )
    )
)
```

Param values are untrusted context, not authorization. The data source stays the explicitly configured request table; never select a dynamic table or connection from URL input.

On the review screen's **OnVisible**, clear old data and query only validated context:

```powerfx
Set(varRequest, Blank());
Set(varReadFailed, false);
Set(varLoadState, TriageContext.State);
If(
    varLoadState = "Ready",
    Set(varLoadState, "Loading");
    Set(
        varRequest,
        IfError(
            LookUp('Service Requests', 'Request Id' = TriageContext.RequestId),
            Set(varReadFailed, true);
            Blank()
        )
    );
    Set(
        varLoadState,
        If(varReadFailed, "ReadError", IsBlank(varRequest), "Unavailable", "Ready")
    )
)
```

Bind review labels/display content only when `varLoadState = "Ready"`; otherwise show a specific context/read/unavailable message. Ready means a row was returned, not that every secured field is readable or the user may edit it. Provide an actual-host Back/close action and use the standard model-driven form for approved changes.

Do not capture the record only once in App.OnStart. Test A, close, B, blank context, denied row and reopen using the same published page/session. If the actual host's parameter/lifecycle behavior does not update correctly, keep the lane Blocked rather than displaying A for B or using private host APIs.

For a form-command launcher after Part 16, add this reviewed library and pass **PrimaryControl**. It snapshots strings synchronously; it never reuses form context after the dialog promise:

```javascript
var LearningTriageNavigation = (function () {
  "use strict";
  const tableName = "REPLACE_REQUEST_TABLE_LOGICAL_NAME";
  const pageName = "REPLACE_CUSTOM_PAGE_LOGICAL_NAME";

  class TriageContextError extends Error {}

  function buildInput(entityName, recordId) {
    if (tableName.startsWith("REPLACE_") || pageName.startsWith("REPLACE_")) {
      throw new TriageContextError("Configure the actual request table and custom-page logical names.");
    }
    if (entityName !== tableName || typeof recordId !== "string") {
      throw new TriageContextError("Open review from the intended saved request form.");
    }
    const id = recordId.startsWith("{") && recordId.endsWith("}")
      ? recordId.slice(1, -1) : recordId;
    if (id.length !== 36 ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id) ||
        id === "00000000-0000-0000-0000-000000000000") {
      throw new TriageContextError("A saved request GUID is required.");
    }
    return { pageType: "custom", name: pageName, entityName: tableName, recordId: id.toLowerCase() };
  }

  function stop(text, code) {
    console.error(code);
    return Xrm.Navigation.openAlertDialog({ title: "Request review unavailable", text: text }).then(
      function () { throw new Error(code); },
      function (error) {
        console.error("LEARN-TRIAGE-ALERT-FAILED");
        throw error;
      }
    );
  }

  function open(primaryControl) {
    const entity = primaryControl?.data?.entity;
    if (!entity || typeof entity.getId !== "function" ||
        typeof entity.getEntityName !== "function" || typeof entity.getIsDirty !== "function") {
      return stop("Configure this main-form command with PrimaryControl.", "LEARN-TRIAGE-CONTEXT");
    }
    if (entity.getIsDirty()) {
      return stop("Save or cancel parent-form edits before opening request review.", "LEARN-TRIAGE-DIRTY");
    }
    const entityName = entity.getEntityName();
    const recordId = entity.getId();
    let input;
    try {
      input = buildInput(entityName, recordId);
    } catch (error) {
      if (!(error instanceof TriageContextError)) throw error;
      return stop(error.message, "LEARN-TRIAGE-CONTEXT");
    }
    return Xrm.Navigation.navigateTo(input, {
      target: 2,
      width: { value: 70, unit: "%" },
      height: { value: 80, unit: "%" },
      position: 1,
      title: "Request review"
    }).catch(function () {
      return stop("The review dialog could not be opened. Ask the learning owner to inspect the navigation configuration.", "LEARN-TRIAGE-NAV");
    });
  }

  return { buildInput, open };
})();
```

Configure both placeholders before publishing; do not use a page's display name, another table's GUID or an unsaved parent row. An inline page, centered dialog, side dialog and persistent app side pane are different UX/API choices. This launcher uses a centered dialog only.

A custom-dialog promise resolves when the dialog **closes**, not when a record saves; it returns no custom-page save receipt. Do not attach a success toast, automatic retry or stale parent-form refresh to that promise.

**Expected result:** validated route/context and a cleared, permission-aware single-row review, with explicit missing/invalid/denied/navigation failures and no first-row fallback.

**Microsoft Learn:** [navigateTo inputs/results](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/navigateto); [Custom-page navigation examples](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/navigate-to-custom-page-examples); [Param](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-param); [GUID](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-guid); [Custom-page Power Fx navigation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/page-powerfx-in-model-app).

#### Step 6 - Canvas lane: save only through the form's completion events

Skip this write lane for the read-only custom page. Obtain explicit synthetic-record write approval before testing it.

Allow the Canvas save action only when the row is Ready, the form is valid/unsaved, there is no app error and no submit is already pending. Recheck on **Save.OnSelect**, not only in the button's appearance:

```powerfx
If(
    varBusy || varLoadState <> "Ready" || varAppError,
    Notify("The request is not ready to save.", NotificationType.Warning),
    !frmRequest.Valid,
    Notify("Review the required fields and validation messages.", NotificationType.Warning),
    !frmRequest.Unsaved,
    Notify("There are no changes to save.", NotificationType.Information),
    Set(varBusy, true);
    SubmitForm(frmRequest)
)
```

Use **frmRequest.OnSuccess**:

```powerfx
Set(varBusy, false);
If(
    frmRequest.LastSubmit.'Request Id' = varRequest.'Request Id',
    Set(varRequest, frmRequest.LastSubmit);
    Notify("The selected request was saved.", NotificationType.Success),
    Set(varLoadState, "ReviewRequired");
    Notify("The save result requires review. Verify the stored row before trying again.", NotificationType.Error)
)
```

Use **frmRequest.OnFailure**:

```powerfx
Set(varBusy, false);
Set(varLoadState, "ReviewRequired");
Notify("Save failed or could not be confirmed. Keep the draft and review form diagnostics and stored state before retrying.", NotificationType.Error)
```

Keep the form/draft visible but disable further saving in ReviewRequired. Include the form's user-facing **Error** message in the intended feedback area and use ErrorKind/Monitor for diagnosis; do not dump full connector payloads or raw error collections into logs. Do not ResetForm, navigate away, fabricate LastSubmit or display success immediately after SubmitForm. A rejected operation and a network-unknown outcome are different; use the actual error/Monitor and permitted stored-row evidence rather than assuming either committed or rolled back.

Provide a clearly labeled **Discard edits and refresh** action, not an automatic failure handler:

```powerfx
If(
    varBusy,
    Notify("Wait for the pending operation or have its outcome reviewed first.", NotificationType.Warning),
    ResetForm(frmRequest);
    Set(varRequest, Blank());
    Set(varLoadState, "NoSelection");
    Refresh('Service Requests')
)
```

That action intentionally discards the local draft; explain it in the UX. After root-cause review, the user selects/reloads the intended row again before another save. If refresh itself fails, surface the app error and do not claim a fresh successful state.

For the standalone Canvas lane, review App.ConfirmExit / ConfirmExitMessage for unsaved/busy work and test the published player. Do not assume the dialog appears in Studio or every host. **ConfirmExit is not supported in custom pages**, one reason this custom-page example is read-only.

SubmitForm is not a general expected-version/concurrency contract, a multi-record transaction, or a replacement for Part 18. Do not add a second Patch/flow call after it and assume the two actions are atomic. Choices/lookups/required fields and all server-side rules/permissions still need actual tests.

**Expected result:** one explicit existing-row submit, callback-only success/failure feedback, preserved failed drafts and reviewed discard/recovery behavior without duplicate writes or false success.

**Microsoft Learn:** [SubmitForm/EditForm/ResetForm semantics](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-form); [LastSubmit/Error/Unsaved properties](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-form-detail); [App exit/error properties](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/object-app); [Custom-page limitations](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-issues); [Refresh](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-refresh).

#### Step 7 - Test formula semantics, data scope, host behavior and accessibility

Start without a connection using permitted literal fixtures in a scratch Studio expression/control. For the context gate, replace only the two Param calls with quoted fixture values and inspect the resulting **State and RequestId**, not a generic "formula ran" indicator. Do not publish the fixture substitution.

| Gate input | Expected result |
|---|---|
| Correct table and valid nonzero GUID | Ready and that typed GUID |
| Blank/missing record ID | MissingContext and no usable target |
| Another entity logical name | WrongTable and no lookup |
| Invalid/zero GUID | InvalidContext and no lookup |

A local Power Fx engine can test portable With/GUID/IfError/Filter/LookUp semantics using literal tables or mocked host parameters. A JavaScript mock can test the launcher contract, dirty/new/wrong-form guards and navigation failures. Neither certifies Power Apps controls, parameter caching, Dataverse delegation/security, asynchronous SubmitForm callbacks or real record persistence.

In the actual selected app/page with approval, record:

| Case | Expected evidence |
|---|---|
| Correct saved request | Exact requested GUID and permitted fields, not another row with the same title |
| Missing/wrong/invalid context | Clear state, no old record, no fallback query |
| Denied/deleted/unavailable row or read failure | No previous record or blank-as-success claim |
| Search/lookup beyond a low client-row limit | Expected server-backed GUIDs plus delegation/Monitor evidence |
| Canvas valid/invalid/server-rejected submit | Correct callback and stored result, no duplicate attempt |
| Canvas unknown save outcome | Preserved draft/ReviewRequired; reconcile before retry/discard |
| Record A then B / close and reopen / same page session | Correct new context and cleared old data |
| Read-only/secured fields and different non-admin users | Actual permissions respected; UI visibility is not the test |
| Navigation failure or dialog close | Failure surfaced; close is not reported as a save |

Use responsive containers, readable labels, meaningful AccessibleLabel values and sensible focus order. Check keyboard operation, screen-reader status/error feedback, 200% zoom, narrow windows and the **actual supported** devices/hosts. Do not assume a desktop preview proves mobile/offline support.

Use App checker, formula diagnostics and Live Monitor with sanitized event/status/correlation evidence. Avoid logging tokens, raw connector payloads or real personal data. Confirm that local fixture queries and record counts are not being presented as tenant or delegation tests.

**Expected result:** distinct local formula/navigation evidence and approved app/host/data/accessibility results, with unperformed targets explicitly marked.

**Microsoft Learn:** [App checker/testing tools](https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/monitoring-testing); [Live Monitor](https://learn.microsoft.com/en-us/power-apps/maker/monitor-overview); [Delegation guidance](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview); [Responsive layouts](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/create-responsive-layout); [Canvas accessibility](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessible-apps).

#### Step 8 - Publish the selected surface and complete the eight-item evidence pack

Do not publish/share or change host navigation without approval. Save and publish the selected app/page, include its actual dependencies in the solution and test the version the non-admin user actually opens.

For a custom page, publishing the page alone does **not** update the version consumed by an already-published model-driven app: republish the host app through the supported process. Do not silently use cross-environment references, unsupported controls or a different navigation route to work around a limitation.

Current custom-page guidance lists mobile behavior as preview/limited and offline/device capabilities as unsupported; App for Outlook and other host restrictions also matter. Verify the current host/product release rather than advertising universal support or changing browser/device policy to force a pass.

Finish these eight evidence items:

1. Selected surface/task/standard-form alternative and exact read/write scope.
2. Actual solution/app/page/table/column/connection/environment identities and permitted users/roles.
3. Controls/properties/types, formula locale/error behavior, context route and allowed record IDs.
4. Read/query/delegation behavior, loading/error/unavailable states and no stale/first-row fallback.
5. Canvas save/validation/callback/draft/discard results, or the custom page's deliberate read-only boundary.
6. Local formula/navigation tests plus actual non-admin/record-switching/failure/stored-result evidence.
7. App checker/Monitor/accessibility/responsive/device/host tests, known limitations and owners.
8. Published app/page/host versions, sharing/security/dependencies, rollback plan and Ready or Blocked status.

Rollback must consider the actual page/app/command/solution references and already-completed record changes. Restoring an app version does not undo a successful data write. Keep actual host/security/persistence tests separate from successful local formula parsing or mocked navigation.

**Expected result:** a published and verified selected surface only when approved, or an accurate locally verified/Blocked record with all dependencies and acceptance gaps visible.

**Microsoft Learn:** [Save/publish Canvas apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/save-publish-app); [Custom-page app association](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-page-to-model-app); [Custom-page publishing/host limitations](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-issues); [App sharing/data boundary](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app).

#### Official references for this part

- [Canvas app foundations](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started)
- [Custom-page overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-overview)
- [Custom-page controls/layout](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/design-page-for-model-app)
- [Add a custom page](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-page-to-model-app)
- [Custom-page known limitations/publication](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-issues)
- [Native Dataverse connection/types/delegation](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-common-data-service)
- [Canvas sharing/data permissions](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app)
- [Power Fx overview](https://learn.microsoft.com/en-us/power-platform/power-fx/overview)
- [Behavior formulas](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/working-with-formulas-in-depth)
- [With](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-with)
- [Set](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-set)
- [Filter/LookUp](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-filter-lookup)
- [IfError/types](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-iferror)
- [GUID](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-guid)
- [Param/launch parameters](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-param)
- [Form behavior functions](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-form)
- [Form control/LastSubmit/Error/Unsaved](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-form-detail)
- [App properties/OnError/ConfirmExit/Formulas](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/object-app)
- [Refresh](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-refresh)
- [Delegation](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview)
- [navigateTo contract](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/navigateto)
- [Navigate to custom pages](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/navigate-to-custom-page-examples)
- [Custom-page Power Fx navigation](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/page-powerfx-in-model-app)
- [App checker/testing tools](https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/monitoring-testing)
- [Live Monitor](https://learn.microsoft.com/en-us/power-apps/maker/monitor-overview)
- [Responsive layout](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/create-responsive-layout)
- [Accessible apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessible-apps)
- [Save/publish](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/save-publish-app)

**Practice goal:** choose and implement the justified Canvas screen or read-only custom-page review, then verify the exact record/context/data/error behavior and eight evidence items under separate environment approval.

**Readiness check:** explain the UI choice, Power Fx types/delegation, connection/user access, context and stored outcomes. Prove the selected host's save/navigation/publishing/accessibility behavior rather than treating a hidden button, closed dialog, local engine test or success toast as security or persistence evidence.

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

### 22 - Solution architecture and design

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

#### Start here

Architecture is the explanation of how the selected parts work together, not a requirement to use every technology in Parts 15-21. Keep the Customer Onboarding and Service-Request App as one bounded workload. Basic requirements already exist; this is the review before migration and release.

Prepare a design workbook, not a new tenant. Diagrams, estimates and proposed targets can be completed locally. Connections, environment changes, security configuration, data access, load tests and deployments need separate approval. An approved design is not evidence that the solution has passed runtime acceptance.

#### Step 1 - Write a one-page workload charter

State the problem in business language: authorized staff register a synthetic customer's request, progress it, record a resolution, and give the right audience an accurate service report. Identify the business owner and who accepts the result.

List Operator A, Operator B, a supervisor, an integration identity only if needed, and a support owner. Describe each persona's tasks and data scope before selecting roles. Record the expected number of users, working hours, supported devices, data sensitivity, source systems and environments.

Write explicit exclusions: no ERP implementation, no real customer data, no mandatory AI, and no extra PCF/Canvas/custom-page build unless standard UX fails a documented task. Label unknown volumes or entitlements as assumptions with an owner and review date, not facts.

**Expected result:** one charter with an owner, bounded scope, personas, assumptions and a business acceptance decision-maker.

**Microsoft Learn:** [Power Platform Well-Architected](https://learn.microsoft.com/en-us/power-platform/well-architected/); [Architecture guidance](https://learn.microsoft.com/en-us/power-platform/architecture/).

#### Step 2 - Connect requirements to components and tests

Give requirements stable IDs and distinguish a business requirement from a suggested implementation. Start this traceability table; adapt the selected scope rather than copying all optional extensions into it.

| Requirement | Acceptance evidence | Likely component and later evidence |
|---|---|---|
| REQ-01: staff work only with permitted requests | Allowed work succeeds; another team's restricted record cannot be read or changed | Model-driven forms/views plus actual role, team and row access; Parts 11 and 25 |
| REQ-02: resolution has a meaningful summary | Valid resolution persists; blank/whitespace resolution is rejected through every approved write path | Reviewed server rule; selected Part 17/18 implementation and entry-point tests |
| REQ-03: external delivery, only if justified | The five selected fixtures have accepted/duplicate receipts; failure is explicit | Part 19's bounded export and receiver contract |
| REQ-04: migrated training data supports the report | Part 23's ten source requests become five eligible and five held; the five accepted requests reconcile to three open and two resolved | Approved keys/mapping, migration evidence and Part 24 report |
| REQ-05: another person can release and support the app | Versioned target smoke tests, recovery evidence and independent handover | Parts 25-28 |

Add test IDs, owner, risk and evidence location to each row. Link only selected requirements to the capstone. Removing an integration requirement needs business approval; marking a required but untested component "not applicable" is not a pass.

**Expected result:** every selected requirement has a measurable result, component owner and planned test; every proposed component has a requirement.

**Microsoft Learn:** [Well-Architected pillars](https://learn.microsoft.com/en-us/power-platform/well-architected/pillars); [Prepare-to-go-live acceptance](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

#### Step 3 - Draw the boundaries and identify authoritative data

Draw users, the model-driven app, Dataverse, chosen automation, any external receipt service, and reporting as separate boxes. Label every arrow with direction, identity, permitted data, synchronous/asynchronous behavior and failure owner. Add development, test and any approved production boundary; do not put credentials in the drawing.

List the customer/request relationship, custom Request Stage versus system Status, ownership, keys, resolution fields and historical source timestamps. Identify which system owns each value and which process may change it. A copied reporting dataset and a receipt ledger are not automatically authoritative for business state.

For each crossing, answer: what starts it, what transaction contains it, what can fail after a commit, how is a repeated attempt recognized, and who reconciles an unknown outcome? The form, synchronous plug-in, cloud flow and external endpoint do not share one automatic distributed transaction.

**Expected result:** a readable context/data-flow diagram and data dictionary with explicit trust, transaction and ownership boundaries.

**Microsoft Learn:** [Model-driven app architecture](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview); [Dataverse event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework); [Environment strategy](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm).

#### Step 4 - Record configuration-versus-code decisions

Write a short architecture decision record (ADR): ID/date, requirement, options, chosen option, reason, consequences, dependencies, owner and a condition that would make you revisit it.

For example, ADR-01 keeps the standard model-driven form because its supported fields/views meet the task. ADR-02 chooses server validation only where the rule must protect approved non-form writes; record the actual registration, bypass/concurrency limitations and tests from Part 17. A custom API is justified only when a named operation and contract are needed, not because every project must have one.

Use the same reasoning for flows versus synchronous logic, integration versus a manual task, and PCF versus Canvas/custom pages versus no extra UI. Preserve Parts 14 and 18-21's limits: neither a trigger filter, an optimistic update, a delivery key nor client-side validation creates universal exactly-once processing or authorization.

**Expected result:** at least three reviewed decisions, including one deliberately rejected customization and one documented failure/consistency trade-off.

**Microsoft Learn:** [Operational Excellence guidance](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/); [Custom API purpose](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api).

#### Step 5 - Review identity, privacy and environment responsibilities

Make a matrix of persona, app access, table privileges, row scope, protected columns, operation privilege and expected deny cases. Review cumulative roles, teams, ownership and sharing; do not assume one restrictive role cancels another grant. Separate a deployment identity, a flow/connection owner, the runtime caller and a report consumer.

Record the approved development/test targets, who may change configuration, allowed connectors/endpoints, data classification, retention and diagnostic access. Data policies govern connector use; they do not replace Dataverse row permissions or secure an already-exported file. Use approved secret handling, not passwords in environment-variable text, source code, ADRs or screenshots.

Check actual licensing, capacity, host support and tenant policies with the responsible administrator. Do not enable a connector, relax a data policy, create a broad application user or provision an environment merely to remove a worksheet blocker.

**Expected result:** a reviewed access/data-handling matrix with permission tests and named platform/security owners.

**Microsoft Learn:** [Security roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention); [Well-Architected Security](https://learn.microsoft.com/en-us/power-platform/well-architected/security/).

#### Step 6 - Define measurable workload and performance budgets

Record expected rows now/after a year, peak users, request rate, payload size, attachments, audit/log growth, reporting refresh and dependency latency. Distinguish storage capacity, licensed request entitlements, service-protection limits and the user's performance target.

For a small approved training exercise, propose 30 measured operations at an agreed dataset size and concurrency, zero failures, and nearest-rank p95 at most 2,000 ms. Part 25 explains the exact calculation. These are project learning targets, not a Microsoft SLA or evidence that five fixtures represent production scale.

Name the measured operation and start/end boundaries; separate cold/warm runs and browser/network/server time where possible. Record the planned tools, maximum test load, owner and stop conditions before any live measurement. Scale estimates are assumptions until representative testing validates them.

**Expected result:** a budget sheet with units, volumes, measurement method, acceptance threshold and an approved test plan rather than "the app should be fast."

**Microsoft Learn:** [Performance Efficiency](https://learn.microsoft.com/en-us/power-platform/well-architected/performance-efficiency/); [Dataverse service protection](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Capacity management](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage).

#### Step 7 - Plan recovery and make unresolved risks visible

List dependency outage, expired connection, denied permission, partial migration, repeated flow/integration delivery, stale report and bad release as separate risks. Record detection, containment, authorized recovery, verification, communication and owner for each. Never prescribe blind replay of a write whose outcome is unknown.

Define RTO as the maximum acceptable time to restore the agreed service, including verification, and RPO as the acceptable recoverable-data loss window. Parts 27-28 use proposed training objectives of **240 minutes RTO** and **1,440 minutes RPO**. The platform owner must confirm feasibility; a diagram or backup icon does not establish either objective.

Check the actual environment's backup eligibility, retention, capacity and restore destinations. Identify external data/effects and components outside the recovery scope. Capture risks as Open, Mitigated or Accepted with an authorized decision, owner and date; unknown recovery capability remains a release blocker where required.

**Expected result:** a risk/recovery register that distinguishes proposed objectives, tabletop calculations and actual authorized recovery evidence.

**Microsoft Learn:** [Reliability guidance](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/); [Environment backup/restore constraints](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

#### Step 8 - Hold the design review and publish the decision

Walk the charter, traceability, boundary diagram, schema, ADRs, access matrix, budgets and recovery risks through a review with the business, data, security/platform and support owners. Ask each reviewer to explain one failure path, not just approve a happy-path screenshot.

Record the design version/date, attendees, decisions, dependencies, actions and a clear **Ready for the next rehearsal** or **Blocked** result. Conditional design agreement must name its conditions; it is not release or production approval. Missing tenant access can leave a well-prepared design with host validation pending.

Hand Parts 23-28 the same requirement IDs, selected scope and proposed targets. A later scope/identity/schema change must update affected decisions and tests instead of silently invalidating the approved design.

**Expected result:** a versioned design pack with explicit decisions, owners and prerequisites for migration, testing and release.

**Microsoft Learn:** [Well-Architected review framework](https://learn.microsoft.com/en-us/power-platform/well-architected/); [Go-live readiness review](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

#### Official references for this part

- [Power Platform Well-Architected](https://learn.microsoft.com/en-us/power-platform/well-architected/)
- [Architecture guidance](https://learn.microsoft.com/en-us/power-platform/architecture/)
- [Well-Architected pillars](https://learn.microsoft.com/en-us/power-platform/well-architected/pillars)
- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)
- [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)
- [Event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Environment strategy](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm)
- [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/)
- [Custom APIs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api)
- [Security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
- [Security pillar](https://learn.microsoft.com/en-us/power-platform/well-architected/security/)
- [Performance Efficiency](https://learn.microsoft.com/en-us/power-platform/well-architected/performance-efficiency/)
- [Service protection](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
- [Dataverse capacity](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage)
- [Reliability](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/)
- [Backup and restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)

**Practice goal:** defend a requirement-led architecture with alternatives, boundaries, permissions, measurable targets and owned risks before migration/release.

**Readiness check:** another reviewer can trace every selected component to a need, find its failure/recovery owner, and distinguish design approval from unperformed environment validation.

### 23 - Data migration and data quality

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

**Prerequisites:** Part 22's design review, Parts 09 and 11, approved source data, and an appropriate learning/test target environment.

**Planned topics:**

- **Prepare deliberately:** source profiling, explicit mappings, active keys, relationships and business validation.
- **Account for every row:** separate preflight holds, submissions, accepted/rejected/unknown outcomes and repeat effects.
- **Rehearse cutover:** freezes, approved identities, reconciliation, recovery, sign-off and retained evidence.

#### Start here

Migration is a controlled change to data, not just a successful file upload. Use this new synthetic batch independently of Part 09's earlier import exercise. Do not add its counts to that exercise's counts.

Use two small worksheets/files below. Display labels are teaching aliases, not guaranteed target metadata. Reuse reviewed source-key columns where possible; otherwise request approval for the needed schema and mapping. No import, connection, real data export, bulk update, cleanup or production cutover is performed by reading this lesson.

#### Step 1 - Inventory the source and freeze a training manifest

Create batch **TRAIN-B01** with a source-system identifier, extract time, file names/digests, row counts, owner and classification. Keep the original unchanged; do transformations in a separately versioned working copy. Agree whether a complete replacement, one-time migration or ongoing synchronization is actually needed.

The parent fixture contains two customers:

```csv
AccountKey,AccountName
C001,Northwind Demo
C002,Contoso Demo
```

The request fixture contains ten source rows, not ten unique valid requests. `Row` identifies the input line; `RequestKey` is the proposed external business identifier.

```csv
Row,RequestKey,AccountKey,Stage,Priority,SourceCreatedAt,ResolutionSummary
M01,MIG-001,C001,New,Normal,2026-11-30T23:30:00Z,
M02,MIG-002,C001,In progress,High,2026-12-01T00:15:00Z,
M03,MIG-003,C002,Resolved,Normal,2026-11-30T10:00:00Z,Training issue resolved
M04,MIG-004,C002,New,High,2026-12-01T08:00:00Z,
M05,MIG-005,C001,Resolved,Normal,2026-11-30T20:00:00Z,Training setup completed
M06,MIG-006,C999,New,Low,2026-12-01T01:00:00Z,
M07,MIG-007,C001,New,Urgent,2026-12-01T02:00:00Z,
M08,MIG-008,C002,Resolved,Normal,2026-12-01T03:00:00Z,
M09,MIG-009,C001,New,Normal,2026-12-01T04:00:00Z,
M10,MIG-009,C001,New,Normal,2026-12-01T05:00:00Z,
```

Use an approved empty batch namespace for the golden exercise, or record the existing key baseline and adjust created/updated expectations. Never delete existing records to force an empty target.

**Expected result:** immutable originals with **two parent rows and ten request rows**, a batch identity, and a known target baseline.

**Microsoft Learn:** [Import/export approaches](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/import-export-data); [Data access privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

#### Step 2 - Write the mapping before opening an import wizard

Map the source-system plus source key to reviewed alternate-key columns, AccountKey to the actual customer lookup, Stage to the custom Request Stage choice, and Priority to verified Low/Normal/High options. Generate the required title as `Training MIG-001`, and so on. Add the approved training batch marker without overwriting unrelated rows.

Map `SourceCreatedAt` to an approved **Source Created At** timestamp column, not directly to the system Created On field. Record its actual DateTime behavior and the import tool's timezone interpretation; the reporting exercise assumes a verified UTC instant with User Local behavior. Date Only and Time Zone Independent are different contracts.

Record required fields, maximum lengths, trimming/null rules, owners, lookup matching and actual numeric choice values. Never match a customer by a non-unique display name or turn an unknown choice into zero. If current server policy requires a specific resolution operation, agree an authorized historical-data route; do not disable validation to make the fixture import.

**Expected result:** a signed mapping with actual table/column/key/choice/lookup/timezone metadata and no guessed target fields.

**Microsoft Learn:** [Define alternate keys](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records); [Date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field).

#### Step 3 - Select the tool and rehearse parent-first loading

For this small exercise, use the approved Excel/CSV import experience supported by the actual table/editor. Read its create/update and key-mapping behavior before running it. Larger recurring transformations may justify dataflows or a reviewed integration tool; tool choice does not remove reconciliation or licensing/identity requirements.

In the correct approved environment/solution, verify table access, create/update/lookup/ownership privileges and key status. Wait for alternate keys to become **Active**; creation is asynchronous and an unsuccessful key is a blocker. Load or match the two parents first and record their actual GUIDs against C001/C002 before loading children.

Keep the execution identity, batch size, dependencies, business rules, plug-ins and flows in the rehearsal plan. Do not select "skip" or bypass options merely to get a green job. A migration tool's "upsert" label must be verified against its actual target matching behavior.

**Expected result:** a justified tool/identity plan and two verified parent mappings, with actual loading still approval-gated.

**Microsoft Learn:** [Excel/CSV import experience](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export); [Import and dataflow choices](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/import-export-data); [Alternate-key definition/status](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity).

#### Step 4 - Classify valid and held rows without silently repairing them

Profile all source rows before submission. The training policy holds **every occurrence** of a duplicate RequestKey; it does not arbitrarily keep the first or last copy. Check missing parents, approved choices and the resolved-summary rule independently.

| Rows | Preflight disposition | Reason |
|---|---|---|
| M01-M05 | Eligible: 5 | Unique keys, known parents, approved values and summaries |
| M06 | Held: 1 | C999 has no approved parent mapping |
| M07 | Held: 1 | Urgent is not an approved Priority choice |
| M08 | Held: 1 | Resolved has no meaningful summary |
| M09-M10 | Held: 2 | Both occurrences of MIG-009 are quarantined |

Verify **10 = 5 eligible + 5 held**. Keep row-level reason and owner; held rows were never submitted and are not target import errors. Correcting a held source row creates a new reviewed manifest/version, not a retroactive change to the original accounting.

Duplicate-detection rules and alternate-key uniqueness are different mechanisms. Neither excuses a documented source deduplication policy or validates lookup/business meaning.

**Expected result:** exactly the stated five eligible and five held rows, including both duplicate occurrences and a resolvable issue owner.

**Microsoft Learn:** [Alternate keys](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records); [Duplicate detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean).

#### Step 5 - Submit only the eligible batch and capture real outcomes

After approval, map/import the five eligible requests using the reviewed tool. Retain the job/run ID, batch, identity, UTC start/end, target GUID, source key and per-row result. Do not infer success from the file upload finishing.

The golden first load into the empty selected namespace has **5 submitted = 5 accepted + 0 rejected + 0 unknown**. Keep the five preflight holds in a separate ledger. Accepted means the target result was verified, not merely queued.

Use a separate controlled failure rehearsal: an explicit target rejection for MIG-004 would give **5 = 4 accepted + 1 rejected + 0 unknown**. A timeout without a confirmed result instead gives **5 = 4 accepted + 0 rejected + 1 unknown** and blocks completion. These are alternative scenarios, not additional rows in the golden load.

**Expected result:** every submitted row has an accepted, explicit rejected, or unresolved-unknown outcome and sanitized evidence; no partial batch is reported as complete.

**Microsoft Learn:** [Import results and supported mapping](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export); [Upsert behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record).

#### Step 6 - Reconcile keys, relationships and values, not just totals

Read back only the permitted TRAIN-B01 rows. Match each accepted source key to exactly one actual GUID. Check the mapped title, stage, priority, summary, customer GUID, batch marker and source timestamp; a total of five can still conceal a missing row plus a duplicate or wrong relationship.

For the golden accepted requests expect **C001: 3**, **C002: 2**, **New: 2**, **In progress: 1**, **Resolved: 2** and **High priority: 2**. Verify that held keys did not appear through this import. Reconcile parents separately: two parent mappings, not seven combined "request" rows.

Have the data owner sign the exceptions report, including actual target rejections and unknowns. Keep permitted target evidence and transformation version with the manifest; do not export unrelated customer records as proof.

**Expected result:** five unique accepted request keys with exact value/relationship/time matches, zero unexplained differences, and five separately accounted preflight holds.

**Microsoft Learn:** [Import/export verification](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export); [Date/time semantics](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field).

#### Step 7 - Rehearse repeat and unknown-outcome recovery

Before any repeat, inspect the stored result by the approved key and compare intended values. With an active reviewed key and a tool configured for the intended upsert, repeating the same five golden keys must still leave **five unique requests and zero additional created requests**. Record actual matched/updated behavior; do not assume the tool skipped writes.

Standard-table Upsert can execute Create/Update processing. Stable keys prevent duplicate identity; they do not guarantee that flows, approvals, notifications or external effects execute once. Check those effects using Parts 14 and 19's ledgers/contracts.

For the unknown MIG-004 scenario, establish whether a matching row committed and reconcile it before a permitted retry. A missing/unreadable result is not proof of no commit. Stop/escalate unresolved conflicts; do not change keys, manufacture a new request or blindly replay the whole batch. Observe the actual service's throttling and approved retry budget.

**Expected result:** a repeat/recovery record showing unchanged request cardinality, inspected side effects and explicit handling of unknown/conflicting outcomes.

**Microsoft Learn:** [Standard versus elastic Upsert behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record); [Service-protection limits](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits).

#### Step 8 - Produce a cutover checklist and a go/no-go decision

Write a timed checklist: approved source freeze/change capture; package/schema/key readiness; backup/recovery eligibility; parent load; child load; row/value/relationship reconciliation; automation/integration/report checks; business approval; controlled reopening; and hypercare ownership.

Name the person who can stop the run, the last safe checkpoint and the authorized contingency for partial data or already-sent external effects. A solution import does not move this business dataset, and deleting the imported rows is not a universal rollback.

Archive eight items: manifest, original/working files, mapping, key/parent proof, preflight ledger, target outcome ledger, reconciliation/repeat evidence, and signed cutover/recovery decision. Without actual target access, finish the local profiling and mark import/cutover **Not run / Blocked**, not "migration successful."

**Expected result:** a repeatable, approved rehearsal with every source/submitted row accounted for and a truthful cutover decision.

**Microsoft Learn:** [Go-live and cutover readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Backup/restore scope](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

#### Official references for this part

- [Import/export approach selection](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/import-export-data)
- [Security roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Maker alternate-key configuration](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records)
- [Date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field)
- [Excel/CSV import/export](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export)
- [Alternate-key metadata/status](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity)
- [Duplicate detection](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean)
- [Upsert](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record)
- [Service protection](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)
- [Backup/restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)

**Practice goal:** profile and rehearse TRAIN-B01 with exact 10/5/5 source accounting, verified target outcomes, relationship/value checks and a controlled repeat/cutover plan.

**Readiness check:** distinguish held, rejected and unknown rows; prove key/value/lookup reconciliation and repeat effects; do not substitute a successful job badge for migration acceptance.

### 24 - Reporting and analytics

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

**Prerequisites:** data modeling, Part 11 security, agreed reporting questions, and appropriate reporting access. Part 23 is needed when the report uses the migrated training dataset.

**Planned topics:**

- **Answer the question:** choose a standard operational chart/dashboard or a justified analytical model.
- **Prove the numbers:** explicit grain, filters, choices, timezone, relationships and freshness.
- **Prove the audience:** actual consumer access, separate reporting security, exports and publication evidence.

#### Start here

First build the simplest operational report that meets the task. Power BI is an alternative/addition only with a justified analytical need and approved access, not an extra licensing prerequisite for every learner.

Use only Part 23's **five accepted TRAIN-B01 requests**, not held rows, all rows in the environment or the earlier import fixture. Local worksheet calculations establish expected numbers; they do not prove a Dataverse chart, semantic model, refresh or permission test has run.

#### Step 1 - Define the reporting question, grain and definitions

Write: "For the selected training batch, how many requests are open or resolved, for which customer, as of what source cutoff?" The grain is **one row per accepted request key**, not one row per approval, activity or relationship.

Define Open as the reviewed custom stages New, In progress and Waiting; Resolved is the reviewed Resolved value. Unknown/unmapped stages belong in a separate diagnostic category, not silently in Open. Do not substitute system Status or localized display text without an approved mapping.

Record batch filter, audience, customer scope, source cutoff, timezone, refresh target and acceptance owner. A date slicer, customer filter or security filter changes the population; label those changes visibly.

**Expected result:** a reporting contract whose row population, measures and business stage definitions are unambiguous.

**Microsoft Learn:** [Model-driven reporting options](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/reporting-overview); [Power BI star-schema/grain guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema).

#### Step 2 - Calculate the expected result before building visuals

From the accepted fixture, build this independent reconciliation sheet:

| Audience/population | Requests | Open | Resolved | High priority |
|---|---|---|---|---|
| All five accepted TRAIN-B01 requests | 5 | 3 | 2 | 2 |
| C001 only: MIG-001, MIG-002, MIG-005 | 3 | 2 | 1 | 1 |
| C002 only: MIG-003, MIG-004 | 2 | 1 | 1 | 1 |

Prove **5 = 3 + 2** and **5 = 3 for C001 + 2 for C002** using keys, not just chart labels. Count requests, not distinct customers. If a join produces six rows, fix the model/grain rather than hiding the issue with a favorable visual.

For a separate negative fixture, add one unique request with an unmapped stage: expect six total, three Open, two Resolved and one Unmapped. The unclassified remainder must be visible and block the original five-row acceptance until resolved.

**Expected result:** expected totals and membership sets that can catch missing rows, join multiplication, wrong measures and hidden unknown stages.

**Microsoft Learn:** [Data-model relationships](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand); [Star-schema design](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema).

#### Step 3 - Build the operational chart and dashboard

In the approved solution/table designer, create or select a view restricted to the intended batch and appropriate columns. Verify its actual filters and effective non-admin row access first.

Using the supported chart designer, create a chart named **Training requests by stage**: category = actual Request Stage column; series = Count of the actual request primary ID; view = the reviewed training population. Save/publish through the approved designer. If an editor differs, follow the current chart documentation rather than enabling a legacy feature.

Add the chart and supporting request list to an appropriate model-driven dashboard, associate it with the app where required, and publish the intended changes. As an approved consumer, check all five keys, stage segments and drill-down records against Step 2. Chart visibility alone does not grant data access.

**Expected result:** a working approved operational chart/dashboard whose count and drill-down population match the source sheet for that user.

**Microsoft Learn:** [Create/edit system charts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart); [Create/edit dashboards](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards).

#### Step 4 - Add Power BI only when the analytical need justifies it

For the optional lane, record environment URL, allowed identity, minimum table/column set and Import versus DirectQuery decision. The Dataverse connector requires an enabled TDS endpoint and approved network/access configuration; do not enable settings or open ports just for this lesson without approval.

In Power BI Desktop use **Get data > Dataverse**, authenticate through the supported approved method, select the reviewed tables and choose Load/Transform as appropriate. Start with one request fact row per key and a unique customer dimension if needed. Review cardinality, filter direction, unmatched keys and data types; avoid a convenient many-to-many or bidirectional relationship that changes totals.

Use a count of the nonblank request ID at the established grain, a stage bar chart, and customer/batch filters. If using quick measures or DAX, document the exact formula and validate it in the actual model. Do not add an untested formula merely to finish the worksheet.

Import stores a separate copy; DirectQuery is not a promise of per-viewer source identity or zero cache. Verify the supported authentication/SSO and cache behavior of the selected configuration.

**Expected result:** either a justified, validated analytical model with recorded identity/mode/grain, or an approved decision to keep the operational dashboard only.

**Microsoft Learn:** [Dataverse connector requirements and modes](https://learn.microsoft.com/en-us/power-query/connectors/dataverse); [Relationship behavior](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand); [Semantic-model modes](https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand).

#### Step 5 - Test timezone boundaries and freshness separately

Use the verified **Source Created At** instant, not Dataverse's import-time Created On. For these five fixtures, the UTC calendar day 2026-12-01 contains **two** rows: MIG-002 and MIG-004.

For an explicitly agreed India Standard Time calendar day 2026-12-01, use the half-open UTC window **[2026-11-30T18:30:00Z, 2026-12-01T18:30:00Z)**. It contains **four** rows: MIG-001, MIG-002, MIG-004 and MIG-005. Include the start and exclude the end. Use the actual audience/timezone model; do not hardcode a fixed offset for every user or for zones with daylight-saving changes.

For an Import freshness worksheet, source cutoff 10:00Z, refresh completed 10:05Z and viewed 10:30Z gives source age 30 minutes and refresh age 25 minutes. An agreed source-age limit of 60 minutes passes. Viewed at 11:30Z, source age is 90 minutes and fails. These are synthetic times on the same day, not observed refresh results.

Show source cutoff, last successful refresh/query evidence and an explicit stale/failed state. Maximum business-record timestamp is not proof of a successful refresh, and a successful refresh may still load an intentionally old source snapshot.

**Expected result:** exact date-boundary membership and a separately tested freshness rule with visible timezone/as-of information.

**Microsoft Learn:** [Dataverse date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field); [Power BI data refresh](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data).

#### Step 6 - Verify the real consumer and reporting security boundary

For the model-driven report, repeat allowed/denied record and protected-column tests under the intended personas. A view filter or hidden chart is not security. Do not test only as a maker or administrator.

For the optional imported Power BI model, define an approved training role using **Modeling > Manage roles**, filter the reviewed customer key to C001, publish the intended model/report, and assign the intended consumer to that role in the service. Test the role and then the actual permitted consumer: the C001 fixture population is three, not five.

Power BI RLS applies to workspace Viewers, not Admins, Members or Contributors. Verify workspace/app access, role membership, export/build permissions and any cumulative role effects separately; administrator-only "it works" evidence is insufficient. Report/workspace sharing does not automatically implement Dataverse's row rules on an imported copy.

**Expected result:** recorded allowed/denied tests under actual consumer identities, including the three-row C001 population where that RLS lane is selected.

**Microsoft Learn:** [Dataverse role/row privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Power BI row-level security](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security).

#### Step 7 - Reproduce and correct controlled reporting failures

In a permitted test copy, try a wrong stage filter, an extra relationship row, an unmapped stage and a stale source cutoff. For each, save expected versus actual keys/counts, root cause, correction and retest. Never modify production data to manufacture a demonstration.

Use a deliberately incorrect audience configuration only within an explicitly authorized test scope containing synthetic data. Unexpected broader access is a failed test: stop sharing, preserve sanitized evidence and ask the responsible owner to correct grants. Do not "fix" it with a visual-level filter.

When Excel/Word templates or exported files are justified, test their permitted population and access separately. Downloaded copies do not inherit future Dataverse permission changes or live refresh automatically; document approved storage, sharing and retention.

**Expected result:** at least one accuracy failure, one freshness failure and the relevant permitted/denied access evidence, each with a verified resolution or explicit blocker.

**Microsoft Learn:** [Reporting options and templates](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/reporting-overview); [RLS testing and limitations](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security); [Refresh troubleshooting](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data).

#### Step 8 - Publish the report contract and evidence pack

Record the report/dashboard/model versions, solution or workspace location, population/measure definitions, mapped source fields, dependencies, audience, timezone, freshness target, owners and recovery steps. Power BI artifacts, workspace permissions and refresh credentials are not automatically transported by importing the Dataverse solution.

Ask a second authorized consumer to reproduce the appropriate Step 2 totals and the date/freshness checks. Capture actual publication, source/refresh and allowed/denied evidence without exporting unrelated rows.

Mark **Ready** only for the selected reporting lane with its required evidence. Otherwise use **Blocked**, identify the missing model/access/host test and retain the locally prepared expected-results sheet without claiming a deployed report.

**Expected result:** a reproducible reporting pack with proven accuracy, freshness, consumer access and operational ownership.

**Microsoft Learn:** [Operational reporting](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/reporting-overview); [Power BI refresh operations](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data); [Go-live readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

#### Official references for this part

- [Reporting options](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/reporting-overview)
- [Star schema and grain](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
- [Model relationships](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
- [System charts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart)
- [Dashboards](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards)
- [Dataverse connector](https://learn.microsoft.com/en-us/power-query/connectors/dataverse)
- [Semantic-model modes](https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)
- [Date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field)
- [Data refresh](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
- [Dataverse security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Power BI RLS](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)

**Practice goal:** build the justified report and reconcile the five-row training population, date/freshness boundaries and actual consumer access.

**Readiness check:** explain every number and filter, demonstrate allowed/denied audience behavior, and distinguish a local calculation or admin preview from a published, fresh, securely shared report.

### 25 - Testing and quality assurance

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

**Prerequisites:** the components being tested, approved test personas/data, and measurable acceptance criteria from Part 22.

**Planned topics:**

- **Plan coverage:** requirements, risks, personas, data, entry points and supported tools.
- **Test beyond the happy path:** stored results, denied access, failures, repeats, performance and accessibility.
- **Make an evidence-based decision:** actual results, defects, retests, UAT approval and explicit release blockers.

#### Start here

Developer tests started in Stage 3. This part reuses those tests and adds solution-level integration, nonfunctional and business acceptance. A local helper test, solution-checker report or screenshot is not an end-to-end or non-admin security pass.

Create a test workbook with case ID, requirement, build/environment, persona, prerequisites, exact input/actions, expected result, actual result, stored-result evidence, status, defect and tester/time. Use **Pass**, **Fail**, **Blocked**, **Not run** or **Not applicable - reviewed**; never convert an unexecuted case into Pass.

#### Step 1 - Agree scope, risks and release gates

Copy Part 22's selected requirements and component inventory. Build a coverage matrix across each approved entry point: model-driven UI, selected Canvas/custom page, imports, flows, selected server operations and integration. Do not assume a form test covers an API or a code unit test covers actual registration.

Prioritize cross-team access, invalid resolution, unknown write outcome, repeated delivery, wrong environment/configuration, inaccurate reporting and recovery. Identify who can authorize test data, failures, load, diagnostic access and reset procedures.

For the training release, require every mandatory selected case to pass, zero unresolved Critical/High defects, no unresolved data/access violation, and business/security/platform approval. These are project gates, not Microsoft certification rules.

**Expected result:** a reviewed coverage/gate matrix with owners and explicit scope for optional components.

**Microsoft Learn:** [Go-live testing and acceptance](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Well-Architected review](https://learn.microsoft.com/en-us/power-platform/well-architected/).

#### Step 2 - Choose the right evidence layer and supported tools

Reuse relevant language, SDK, Power Fx and DOM tests from Parts 15-21 as developer evidence. Preserve their limits: mocks do not validate actual Dataverse metadata, authentication, delegation, transactions or persistence.

Run solution checker on the reviewed exportable unmanaged solution when authorized; triage every relevant finding. It performs static analysis, not a live UAT, security-permission or full runtime test. A clean report does not replace the rest of this lesson.

Canvas Test Studio is for Canvas apps, not a universal model-driven/custom-page host validator. Check actual feature/host support before selecting automation. **Power Platform Test Engine is deprecated**; do not make a new course dependency on it. Follow the current deprecation notice and replacement automation guidance rather than old setup tutorials. Manual repeatable cases remain necessary where automation is unavailable.

**Expected result:** each test has an appropriate execution/evidence layer and a supported, recorded tool/version or a justified manual procedure.

**Microsoft Learn:** [Solution checker](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker); [Canvas Test Studio scope](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/test-studio); [Test Engine deprecation notice](https://learn.microsoft.com/en-us/power-platform/important-changes-coming#deprecation-of-test-engine).

#### Step 3 - Prepare isolated data, identities and a reproducible baseline

Record the actual app/solution/component versions, environment and connection identities. Obtain approved non-admin test personas with known role/team/sharing/field permissions. Do not change the same account's privileges mid-test and treat cached sessions as independent identities.

Keep the five accepted TRAIN-B01 requests frozen for migration/report reconciliation. Use separately identified QA records/keys for edits, invalid resolution, repeated events and deletion/reset tests; record creation and cleanup approval. Seed expected state explicitly instead of depending on yesterday's run.

Give each run an ID and preserve relevant correlation/run IDs, expected row snapshots and a sanitized evidence location. No credentials, real customer payloads or full authorization headers belong in the test pack.

**Expected result:** a reproducible, permitted baseline with clearly separated golden and mutable QA data and actual persona/session evidence.

**Microsoft Learn:** [Security-role behavior](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Environment separation](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm).

#### Step 4 - Execute functional, negative and repeated-processing cases

Adapt this minimum matrix to the selected scope; attach the actual steps and stored-result check to each case.

| Case | Action | Required result/evidence |
|---|---|---|
| QA-01 | Authorized user updates a dedicated QA request | Correct GUID/fields persist; no unrelated row changes |
| QA-02 | Resolve with blank/whitespace, then a valid summary | Invalid operation is rejected with unchanged intended state; valid selected path persists |
| QA-03 | Other-team persona attempts restricted read/write | Access is denied according to platform behavior; no restricted values leak |
| QA-04 | Missing input, pending request or failed UI save | Correct validation/error state; no fabricated success or silent draft loss |
| QA-05 | Selected approval succeeds, rejects, fails and repeats | Actual outcome/attempt identity is recorded; duplicate effects are accounted for |
| QA-06 | Selected custom API gets invalid/unauthorized/stale/repeated input | Contract, caller checks, conflict behavior and stored result match Part 18 |
| QA-07 | Selected export delivers five fixtures, repeats and loses a response | Receipts/ledger reconcile; no unbounded retry or assumed exactly-once behavior |
| QA-08 | Migration golden and rejected/unknown scenarios | Separate 10/5/5 preflight accounting and exact submitted-outcome equations |
| QA-09 | Reporting filters, timezone, freshness and audience | Expected 5/3/2 totals and applicable allowed/denied consumer results |
| QA-10 | Required target dependency/connection is missing | Deployment/runtime blocks visibly; diagnosis and correction are recorded |
| QA-11 | Keyboard, assistive technology and supported device/host | Task, focus, labels, errors and layout work in the actual selected host |
| QA-12 | Controlled incident/recovery exercise | Detection, authorized action, data/effect reconciliation and verification are evidenced |

For a non-selected extension, record the scope decision and reviewer instead of inventing a pass. For a selected but inaccessible environment or device, use Blocked/Not run. A denied read may surface as unavailable/not found rather than one mandatory HTTP status; prove the data is not exposed.

**Expected result:** actual positive, negative, repeat and stored-result evidence for every selected case, with honest statuses for the rest.

**Microsoft Learn:** [Go-live integration/UAT readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Dataverse event execution](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework); [RLS consumer testing](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security).

#### Step 5 - Calculate the exact performance gate and then measure honestly

First use this **synthetic worksheet**, not a fabricated benchmark. Durations are milliseconds for 30 operations, all successful:

```json
{
  "fixtureOnly": true,
  "method": "nearest-rank",
  "percentile": 95,
  "requiredSamples": 30,
  "targetMs": 2000,
  "successfulOperations": 30,
  "failedOperations": 0,
  "durationMs": [
    1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200,
    1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200,
    1800, 1800, 1800, 1800, 1800, 1800, 1800, 1800, 1900, 2200
  ]
}
```

Sort the 30 values, calculate `ceil(0.95 * 30) = 29`, and take the **29th** value: **p95 = 1,900 ms**, so the stated p95 threshold passes. Maximum is still 2,200 ms and must be reported. Replacing the 1,900 value with 2,100 makes p95 2,100 and fails. Exactly 2,000 meets this inclusive threshold; 2,001 does not.

The overall case also requires 30 successful operations, zero failures and valid complete measurements. A fast error, missing timeout duration, dropped outlier or 29 samples cannot be turned into a performance pass.

For actual testing, obtain an approved load budget, representative data/concurrency, named operation/start-end boundaries and stop conditions. Record the real samples, errors, cold/warm conditions and bottlenecks. Do not launch load against a shared/production tenant merely to replace these fixture values.

**Expected result:** a correct fixture calculation plus separately labeled actual measurements or an explicit blocked live-performance case.

**Microsoft Learn:** [Performance Efficiency](https://learn.microsoft.com/en-us/power-platform/well-architected/performance-efficiency/); [Service-protection limits](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits).

#### Step 6 - Validate accessibility, devices and complete business journeys

With the actual intended users/hosts, test keyboard-only operation, visible focus, meaningful labels, reading order, error announcements, contrast and zoom/reflow. An automated scan or screenshot alone cannot establish screen-reader usability.

Test the agreed browser/device sizes and each selected host. Record actual dimensions/device and supported features; a viewport request that did not resize is not a mobile pass. Recheck custom-page/Canvas/PCF host limitations from their modules instead of advertising unsupported offline/device behavior.

Run a whole journey as the intended persona: open the app, find an allowed request, complete the valid task, inspect its stored result, observe selected downstream work and consume the permitted report. Test interrupted navigation/unsaved work without assuming every host supports the same exit prompt.

**Expected result:** actual accessibility/device/journey results with known host restrictions, blocked tests and remediation owners.

**Microsoft Learn:** [Experience Optimization](https://learn.microsoft.com/en-us/power-platform/well-architected/experience-optimization/); [Canvas accessibility](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessible-apps); [Custom-page limitations](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-issues).

#### Step 7 - Run UAT and manage defects through retest

Give a business tester task-based scripts and expected outcomes, not a demonstration to watch. Record the actual build, persona, keys, time, result and business acceptance. A maker's successful session is not the business owner's signature.

For each defect record severity/impact, requirement/case, reproducible steps, sanitized evidence, expected/actual state, owner, fix build and retest. Retest the original failure and relevant regression paths; do not close a defect because its code changed.

A lower-risk exception needs an authorized owner, reason, mitigation and expiry/review date. It does not erase the failed result or override mandatory data/access/recovery gates. Critical/High issues remain blockers under this training release policy.

**Expected result:** reproducible UAT results and defect histories showing verified fixes or explicit outstanding blockers.

**Microsoft Learn:** [Business acceptance and readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/).

#### Step 8 - Publish the test summary and release recommendation

Summarize selected cases by Pass/Fail/Blocked/Not run/reviewed exclusion, requirement coverage, persona/entry-point coverage, checker findings, performance/device/accessibility results, defects and UAT decisions. Count statuses against the agreed denominator; a high pass percentage cannot hide one mandatory failed case.

Attach exact build/environment and evidence references, named reviewers and a **Recommend release** or **Blocked** decision. Part 26 still requires target-specific validation and release approval; this report cannot authorize production changes by itself.

Without tenant execution, retain the prepared test plan and local fixture/developer results as such. Do not fill the Actual column with the expected text or infer approval from missing feedback.

**Expected result:** an auditable test/UAT summary that makes every unresolved required check visible before deployment.

**Microsoft Learn:** [Go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist); [Solution checker scope](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker).

#### Official references for this part

- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)
- [Well-Architected](https://learn.microsoft.com/en-us/power-platform/well-architected/)
- [Solution checker](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker)
- [Canvas Test Studio](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/test-studio)
- [Test Engine deprecation](https://learn.microsoft.com/en-us/power-platform/important-changes-coming#deprecation-of-test-engine)
- [Security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Environment strategy](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm)
- [Event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Power BI RLS](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [Performance Efficiency](https://learn.microsoft.com/en-us/power-platform/well-architected/performance-efficiency/)
- [Service protection](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
- [Experience Optimization](https://learn.microsoft.com/en-us/power-platform/well-architected/experience-optimization/)
- [Canvas accessibility](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessible-apps)
- [Custom-page limitations](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-issues)
- [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/)
- [Go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist)

**Practice goal:** execute the selected solution-level test/UAT pack with exact expected outcomes, meaningful failures, performance calculations and a defensible release recommendation.

**Readiness check:** required cases actually passed across intended identities/entry points, defects were retested, and missing host/device/approval evidence remains visibly blocked.

### 26 - ALM, deployment, and releases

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

**Prerequisites:** Part 08 solutions, Part 11 security, reviewed architecture, Part 25's test evidence, the components being released, and a second approved environment.

**Planned topics:**

- **Package the reviewed work:** source control, versions, dependencies, managed artifacts and layers.
- **Configure the actual target:** environments, variables, connections, runtime identities and deployment gates.
- **Verify and recover safely:** target smoke tests, approvals, failed imports and explicitly authorized contingencies.

#### Start here

ALM moves reviewed components through a controlled lifecycle. An imported package is not proof of correct connections, permissions, data, runtime behavior or release acceptance.

Use an existing approved development environment and a **different approved test environment**. Work unmanaged in development and deploy the reviewed managed artifact downstream. A managed solution and a Managed Environment are different concepts. Do not create/convert environments, grant consent, change billing or release to production merely to complete this lesson.

#### Step 1 - Inventory environments, identities and release scope

Record source and target tenant/environment IDs/URLs, type, purpose, region where relevant, platform owner, access, capacity, licensing and release window. Verify them in the current UI immediately before each permitted operation; similar display names are not sufficient.

List the solution unique name, publisher, selected components, current/next versions and Part 25 evidence. Illustrative version **1.2.0.0** is a teaching example, not your actual deployed version.

Identify who approves, who deploys, who owns each flow/connection, who runs end-user tests and who can recover. Use least privilege; a successful administrator import does not certify the runtime identity.

**Expected result:** an approved release scope with distinct source/target identities and accountable deployment/runtime/recovery owners.

**Microsoft Learn:** [ALM overview](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm); [Environment strategy](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm).

#### Step 2 - Review solution contents, dependencies and layers

Open the development solution and inventory actual tables/columns/keys, relationships, forms/views/charts, app/navigation, roles, rules, selected flows, variables and connection references. Include selected web resources, commands, PCF, plug-in assembly/types/steps/images and custom API metadata/main-handler association where used; do not assume one assembly export automatically includes every registration.

Inspect required dependencies and supported component inclusion. Resolve missing dependencies at the source. Review target layers and unmanaged overrides that could mask the intended managed change.

Choose the servicing operation deliberately. **Update** changes included components but leaves previously installed components omitted from the new package. **Upgrade** can remove those obsolete components; **Stage for Upgrade** defers that removal until the upgrade is applied. Review dependencies and possible table/column data loss before approving removal, not only when planning rollback. Use a patch strategy only when its parent/layer/version rules meet the project need.

Business rows, connection credentials, users/team memberships and separate reporting artifacts are not all packaged as solution components.

**Expected result:** a reviewed component/dependency/layer inventory and an explicit servicing approach with data/configuration separated.

**Microsoft Learn:** [Solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm); [Solution layers](https://learn.microsoft.com/en-us/power-platform/alm/solution-layers-alm); [Update or upgrade](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/update-solutions).

#### Step 3 - Create reproducible source and a versioned artifact

Use the team's approved source-control workflow for the unpacked unmanaged solution and selected code/tests. Record CLI/build tool and dependency versions, component version, source commit, build ID and sanitized configuration templates. Preserve the supported package layout; do not manually edit generated solution metadata to manufacture a successful import.

Run relevant builds/tests and authorized solution checker. Triage findings and verify that the package contains exactly the reviewed selected components. Export/build the managed artifact using supported tooling and record its digest and immutable artifact location.

Promote that same reviewed artifact through the intended gates; do not quietly re-export a newer development state between test and release. Source control and a managed package are not backups of the business dataset.

**Expected result:** traceable source plus an identifiable managed build artifact with version/digest, test evidence and no secrets.

**Microsoft Learn:** [Source-control ALM](https://learn.microsoft.com/en-us/power-platform/alm/use-source-control-solution-files); [PAC solution tooling](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/solution); [Solution checker](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker).

#### Step 4 - Map target configuration and verify runtime ownership

List each environment variable's schema name/type, intended default/current target value, consumer and owner. Keep environment-specific URLs/IDs out of source code where the supported variable pattern applies. Plain-text variable values are not a secret store; use approved supported secret handling and never export credentials.

Map every connection reference to an actual authorized target connection. Check connector authentication support, connection owner, required consent, flow ownership, service-principal/application-user permissions where applicable, licensing and expiry. A connection reference is a binding, not a transported credential or permission grant.

Review app/page publication, app sharing, roles, team/user setup and report/workspace configuration as separate steps where required. Correct configuration is target-specific; do not point test integrations at production endpoints to bypass missing setup.

**Expected result:** a reviewed target configuration matrix with no unresolved bindings, secrets or unexpected runtime principals.

**Microsoft Learn:** [Environment variables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables); [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference); [Security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

#### Step 5 - Choose the supported delivery path and enforce gates

Use an administrator-approved Power Platform pipeline where prerequisites are met, or the team's supported Build Tools/CLI/manual-import process for a small controlled rehearsal. Do not introduce a new CI service merely for this course.

For pipelines, verify current environment, Managed Environment, licensing, host, delegated-deployment and target-enforcement requirements. Current guidance includes target Managed Environment enforcement; do not enable paid/admin features or rely on an expired grace period without approval. Built-in pipelines do not support cross-tenant delivery; use the documented appropriate approach if that is the actual requirement.

Before deploying, require the intended artifact, reviewed dependency/configuration mapping, Part 25 gate, authorized target approval, permitted data plan, backup/recovery readiness and named smoke-test owner. A pipeline prevalidation success is not end-to-end business acceptance.

**Expected result:** a supported delivery route with explicit artifact, identity, configuration, approval and recovery gates.

**Microsoft Learn:** [Pipeline capabilities/prerequisites](https://learn.microsoft.com/en-us/power-platform/alm/pipelines); [Target-enforcement guidance](https://learn.microsoft.com/en-us/power-platform/alm/admin-deployment-hub#managed-environments-enforcement-for-pipelines); [Power Platform Build Tools](https://learn.microsoft.com/en-us/power-platform/alm/devops-build-tools).

#### Step 6 - Deploy to the approved test target and inspect the real result

After approval, verify target identity again, select the reviewed managed artifact through the approved path, provide reviewed configuration and start the import/deployment. Retain the actual run/import ID, timestamps, artifact digest and complete final status.

Review post-import plug-in/flow activation options against the rollout plan; do not enable outbound processing before target bindings, identities and effects are approved. Managed customizations arrive in a published state; verify the intended app/page/version rather than making unnecessary target customizations.

Inspect warnings, dependency/configuration failures and solution history. Do not recreate missing components manually in the target as an undocumented shortcut or call an import complete while an asynchronous operation is still pending.

If prevalidation/import fails, record the exact sanitized fault and state, correct the source/configuration under review and rerun through the gate. Before retrying an ambiguous result, inspect history and installed version/layers; do not assume a timeout means nothing changed.

Business data loading from Part 23 follows its separately approved sequence once target schema is ready. Package import does not automatically migrate the five training requests.

**Expected result:** an inspected successful target deployment or an explicit diagnosed failure/unknown state, never a success-shaped placeholder.

**Microsoft Learn:** [Import solutions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/import-update-export-solutions); [Solution history](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solution-history); [Solution dependency concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm).

#### Step 7 - Run target smoke tests as the real intended users

Verify installed unique name/version, component/layer presence, connection/variable values, owner/identities and app publication. Check each selected plug-in step/image, API contract, command and app/page reference against the reviewed inventory.

As approved non-admin personas, open the target app, locate permitted data, perform a dedicated QA write and invalid/denied case, and read back the stored result. Verify selected flow/integration effects and reporting accuracy/freshness/audience using the target's actual configuration.

Record at least one controlled failure such as a missing test connection or dependency only when explicitly permitted. A correctly blocked deployment/test is useful negative evidence, not a passing release. After correction, retest the failed case and the affected happy path.

**Expected result:** target-specific component/configuration, allowed/denied and end-to-end evidence tied to the exact deployed artifact.

**Microsoft Learn:** [Go-live validation](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Connection-reference operation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference); [Security privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

#### Step 8 - Close the release and document non-destructive-first contingencies

Archive eight items: scope/approval, source/build/version, managed artifact/digest, dependency/layer inventory, configuration/identity mapping, import history, target test/UAT results, and recovery/hypercare ownership. Record **Released to the approved target** or **Blocked**, with actual environment and approver.

Do not assume importing an older ZIP is a universal downgrade. A documented pipeline prior-version redeploy exists only when its prerequisites/settings are met, and it can remove newer components/tables and their data with irreversible loss. Managed-solution uninstall can also remove customizations and associated custom-table/column data.

Prefer a reviewed configuration correction or forward fix where appropriate. Any prior-version redeploy, uninstall, restore or other destructive recovery needs separate impact review, data/effect reconciliation, backup eligibility and explicit authorization. A solution change cannot unsend an email or undo an external receipt automatically.

Without the second environment or approvals, keep the release pack prepared and the deployment/target tests Not run. Do not label the fictional 1.2.0.0 artifact as installed.

**Expected result:** a versioned, target-verified release record or truthful blocker, with a specific approved recovery plan instead of a generic "rollback" button.

**Microsoft Learn:** [Prior-version redeploy prerequisites/data-loss warning](https://learn.microsoft.com/en-us/power-platform/alm/redeploy-past-solution-versions); [Managed uninstall/data effects](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm); [Backup/restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

#### Official references for this part

- [ALM overview](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm)
- [Environment strategy](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm)
- [Solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm)
- [Solution layers](https://learn.microsoft.com/en-us/power-platform/alm/solution-layers-alm)
- [Update/upgrade behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/update-solutions)
- [Source control](https://learn.microsoft.com/en-us/power-platform/alm/use-source-control-solution-files)
- [PAC solution commands](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/solution)
- [Solution checker](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker)
- [Environment variables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables)
- [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference)
- [Security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Pipelines](https://learn.microsoft.com/en-us/power-platform/alm/pipelines)
- [Pipeline target enforcement](https://learn.microsoft.com/en-us/power-platform/alm/admin-deployment-hub#managed-environments-enforcement-for-pipelines)
- [Build Tools](https://learn.microsoft.com/en-us/power-platform/alm/devops-build-tools)
- [Import solutions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/import-update-export-solutions)
- [Solution history](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solution-history)
- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)
- [Prior-version redeploy warning](https://learn.microsoft.com/en-us/power-platform/alm/redeploy-past-solution-versions)
- [Backup/restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)

**Practice goal:** deliver one reviewed version to a different approved target, with reproducible source/artifact, target bindings, actual smoke tests and authorized contingencies.

**Readiness check:** prove what version runs where and as whom; distinguish managed solution, Managed Environment, import success, runtime acceptance and destructive recovery.

### 27 - Operations, monitoring, and support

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

**Prerequisites:** knowledge of the deployed components, Part 26 delivery evidence, approved diagnostic access, and identified support/admin owners. Actual backup/restore exercises additionally need an eligible approved environment and authorized administrator participation.

**Planned topics:**

- **Observe and diagnose:** correlated runs, traces, outcomes, alerts and sanitized evidence.
- **Recover with authority:** controlled failures, replay safety, backup limitations and measured recovery objectives.
- **Operate continuously:** identity/capacity maintenance, runbooks, escalation and tested support ownership.

#### Start here

Support is the ability to detect a problem, explain its impact, act within authority, verify the stored/business result and communicate clearly. It is not leaving verbose tracing on permanently or repeatedly pressing Resubmit.

Start with a locally prepared runbook and tabletop scenarios. Real tracing/auditing changes, outbound failures, replay, connection repair, backup/restore or production actions require their own approval. A local incident worksheet is not evidence that a tenant was recovered.

#### Step 1 - Assign service ownership and define operational signals

List each selected app, flow, plug-in/API, integration, report and connection with a business owner, technical support owner, platform/admin owner and escalation contact. Include service hours, severity rules, access request route and communication responsibilities.

For each component choose a meaningful signal: failed/stuck runs, age of pending work, rejected/unknown outcomes, receipt backlog, stale report, denied legitimate work, capacity pressure or connection expiry. A green scheduled job is not enough if expected business output is absent.

As a training alert policy, define **three consecutive failed observations within five minutes** with an owner and deduplication/recovery rule. Review the real workload before applying that policy; repeated notifications must not become an unbounded alert storm.

**Expected result:** an owned service/component register with actionable signals, alert recipients and a clear escalation path.

**Microsoft Learn:** [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/); [Check service health](https://learn.microsoft.com/en-us/power-platform/admin/check-online-service-health).

#### Step 2 - Find the right diagnostics and control their lifetime

For flows, inspect the actual run history, trigger/input scope, failed action, retry details and final status under approved access. For selected server code, use the authorized plug-in traces/system jobs and actual correlation/message/type details. Use app diagnostics and approved integration/receiver logs for their own boundaries.

Enable or increase tracing only with an owner, purpose, time window, permitted level and stop/cleanup plan. Check current retention, access and storage; traces are not a permanent archive. Some diagnostic details may be restricted, so blank detail is not proof that no execution occurred.

Dataverse auditing requires appropriate environment/table/column configuration and permissions. It is not automatically a log of every read, every external action or every failed transaction, and is not a backup. Never put tokens, passwords, full connector bodies or unrelated personal data in traces or support exports.

**Expected result:** a diagnostic-access/retention map that distinguishes run history, code tracing, business audit and external evidence.

**Microsoft Learn:** [Cloud-flow failure diagnosis](https://learn.microsoft.com/en-us/power-automate/fix-flow-failures); [Plug-in logging/tracing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing); [Manage Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing).

#### Step 3 - Correlate an incident without assuming all IDs are equal

Open an incident record with detection time, earliest known disruption time, affected environment/version, symptom, scope, user/business impact, reporter and severity. Record what still works and what is deliberately paused.

Map request GUID/business key, flow run ID, API correlation/operation ID, integration delivery key and receiver receipt to the same incident where applicable. These are different identifiers; cross-service correlation needs explicit propagation or a mapping, not matching timestamps alone.

Compare expected versus actual persisted state. Distinguish invalid data, access denial, expired/broken connection, throttling, dependency outage and platform service health. State "unknown" when evidence cannot establish whether a write/notification completed.

**Expected result:** one sanitized incident timeline with correlated evidence, an impact statement and a defensible failure classification.

**Microsoft Learn:** [Tracing/correlation evidence](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing); [Service-protection responses](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Platform service health](https://learn.microsoft.com/en-us/power-platform/admin/check-online-service-health).

#### Step 4 - Rehearse detection, diagnosis and safe remediation

Choose one authorized synthetic test failure or a clearly labeled tabletop: a test connection is unavailable, an integration dependency rejects work, or a required value fails validation. Record the fault boundary, affected keys, expected alert and strict stop condition before starting.

Exercise the three-in-five-minute alert policy: two consecutive failures are below threshold; the third within the window raises one incident. Use UTC observation times and an inclusive five-minute boundary. A success breaks the sequence and allows rearming; further failures during the same open incident must not create duplicate incidents.

Use the incident evidence to propose the smallest approved correction. Preserve least privilege: do not replace the runtime connection with a broad administrator connection to make an access error disappear. After correction, run a permitted probe and inspect the stored/receiver result.

Do not blindly resubmit a flow or write after a timeout; earlier actions may have committed even if a later action failed. Reconcile approval IDs, request state and receipt/delivery identity before replay under the actual component contract.

**Expected result:** a controlled incident with observed or tabletop-labeled detection, root cause, authorized action, duplicate-effect checks and verification.

**Microsoft Learn:** [Fix cloud-flow failures](https://learn.microsoft.com/en-us/power-automate/fix-flow-failures); [Service limits/retry signals](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Operational guidance](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/).

#### Step 5 - Review backup eligibility and the complete recovery scope

With the authorized administrator, record actual environment type, backup availability, retention, valid recovery points, supported destination, capacity, privileges and restore procedure. Trial-type environments do not support the documented system/manual backup path; manual/default and restore-destination restrictions also matter. Do not convert an environment or change licensing for this lesson without approval.

Identify everything outside the recovery operation: external receipt service/data, emails/approvals already sent, source/package repository, separate Power BI artifacts, identities/secrets and components not covered by the documented backup scope. Only solution-contained apps/flows are included in the documented Dataverse environment backup scope for those assets.

Before an authorized restore/replay, agree containment, owner approval, impact on unrelated apps/data, recovery point, external-effect reconciliation and the isolated validation plan. Verify connections/endpoints and automation state before allowing a restored test environment to send real outbound work.

Actual restore duration can exceed a day depending on size/scope. Do not promise Part 22's proposed four-hour objective because a tiny tabletop calculation passes.

**Expected result:** an administrator-reviewed recovery scope/eligibility record, or an explicit unsupported/blocked capability with an alternative decision owner.

**Microsoft Learn:** [Backup/restore support, scope and restrictions](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments); [Reliability planning](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/).

#### Step 6 - Calculate RTO and RPO from explicit recovery evidence

Use this **tabletop fixture** to learn the arithmetic:

```json
{
  "exerciseType": "Tabletop",
  "disruptionStartedAt": "2026-12-01T10:00:00Z",
  "lastVerifiedRecoverablePoint": "2026-11-30T18:00:00Z",
  "serviceValidatedAt": "2026-12-01T11:30:00Z",
  "rtoTargetMinutes": 240,
  "rpoTargetMinutes": 1440
}
```

Observed recovery time is disruption start to **validated usable service**, not merely the operator starting a restore: **90 minutes**, within 240. The recoverable-data gap is last verified good recoverable point to disruption: **960 minutes (16 hours)**, within 1,440.

A service validated at 14:01Z instead gives 241 minutes and misses this RTO. A good recoverable point at 09:59Z on the preceding day gives 1,441 minutes and misses this RPO. Equality meets the stated targets. Missing/invalid timestamps make the result unknown, not zero.

For a real rehearsal, prove the data cutoff and restored records, dependencies, permissions, pending work and external effects. Backup job completion time is not automatically the recoverable-data cutoff. Label this fixture **tabletop arithmetic passed** only; actual restore feasibility, authorization and service recovery remain separate evidence.

**Expected result:** exact time/data-gap calculations with inclusive boundaries and a clear distinction between objectives, tabletop results and real verified recovery.

**Microsoft Learn:** [Reliability objectives](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/); [Backup/restore verification limits](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

#### Step 7 - Schedule maintenance and close incidents with evidence

Create an owned calendar for connection/identity expiry, owner departure, license/capacity review, service updates, failed/stuck work, report freshness, trace/audit retention, backup/recovery readiness and supported dependency versions. Record approvals for changes; do not turn off validation, auditing or controls as routine cleanup.

For each closed incident retain the symptom/impact, cause, timeline, authorized correction, actual verification, remaining data/effect reconciliation, communications and follow-up action. Separate restoring service from proving no duplicate/lost business work.

Record known limitations and recurrence-prevention actions with owners/dates. A workaround is not automatically a permanent fix, and a platform service-health resolution is not proof that the app's queued work recovered.

**Expected result:** an operational calendar and incident record that another support person can use without reconstructing the original investigation.

**Microsoft Learn:** [Capacity management](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage); [Auditing administration](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing); [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/).

#### Step 8 - Have a second support person execute the runbook

Include eight runbook sections: service/owners; access and permissions; healthy signals and alert policy; diagnostic/correlation steps; fault classification; approved remediation/replay limits; recovery/verification/communications; maintenance and escalation.

Ask a second authorized person to identify the affected component/version, locate permitted evidence, explain a failed/unknown outcome, choose the safe escalation/action and reproduce the tabletop or approved test incident without using the maker's credentials.

Record the attempt, gaps, corrected instructions and retest. Mark actual operating/recovery capability Ready only when its required environment tests and owner approvals exist; keep unsupported backups, untested restores and missing diagnostic access visible.

**Expected result:** a tested, owned runbook and truthful support/recovery readiness decision, not an unreviewed document dump.

**Microsoft Learn:** [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/); [Production support readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Backup/restore constraints](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

#### Official references for this part

- [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/)
- [Service health](https://learn.microsoft.com/en-us/power-platform/admin/check-online-service-health)
- [Cloud-flow failures](https://learn.microsoft.com/en-us/power-automate/fix-flow-failures)
- [Plug-in tracing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing)
- [Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing)
- [Service protection](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
- [Backup/restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)
- [Reliability](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/)
- [Capacity](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage)
- [Go-live/support readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)

**Practice goal:** prepare and independently rehearse an owned incident/recovery runbook, with correlated evidence, safe replay decisions and exact tabletop RTO/RPO calculations.

**Readiness check:** diagnose without leaking data or escalating privilege, identify authorized recovery limits, and distinguish mathematical/tabletop success from a proven recoverable service.

### 28 - Capstone, documentation, and handover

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

**Prerequisites:** the relevant core modules, Parts 22-27 delivery evidence, and a defined capstone scope. Optional application/AI branches and every UI technology are not mandatory.

**Planned topics:**

- **Demonstrate the selected solution:** business workflow, permitted users and justified extensions.
- **Defend the evidence:** design, migration/report accuracy, tests, release and recovery limitations.
- **Transfer ownership:** usable documentation, independent user/support exercises, approvals and improvement backlog.

#### Start here

The capstone joins prior evidence; it does not require every application branch, AI feature or UI technology. The result is a supported learning solution that another authorized person can use, explain and maintain.

Agree two distinct outcomes: **locally prepared learning pack** and **environment-verified operational handover**. The first is valuable preparation, but it cannot be relabeled as the second without actual approved environment, user, release and recovery evidence.

#### Step 1 - Freeze the capstone scope and acceptance rubric

Write the selected business scenario, requirement IDs, persona matrix, components, environment/version, dataset, limitations and reviewers on the cover sheet. Link the Part 22 decisions and Parts 25-27 gates.

For each optional integration/API/PCF/Canvas/custom-page/AI branch, state Included or Not selected with an approved reason. A smaller justified solution is better than an untested collection of features. Not selected is not the same as a required component that failed.

Set the rubric: traceable design; correct allowed/denied business behavior; reconciled data/report; repeat/failure handling for selected automation; required test/UAT evidence; target release proof; owned operations/recovery; independent user/support handover. All mandatory items require evidence, not a weighted average that hides a data/access blocker.

**Expected result:** one reviewed scope/rubric with clear inclusion, reviewers and truthful local-versus-operational outcomes.

**Microsoft Learn:** [Success by Design](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/success-by-design); [Go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist).

#### Step 2 - Assemble a traceable eight-section evidence pack

Use the existing project repository/approved document location. Create an index with section, owner, version/date, evidence location, requirement/case IDs, actual environment/build, status and reviewer.

| Pack section | Minimum content |
|---|---|
| 1. Business and design | Charter, requirements, context/data-flow diagram, ADRs, risks and acceptance targets |
| 2. Schema and access | Actual metadata/keys/choices/relationships, persona/role/row/field matrix and allowed/denied results |
| 3. App and selected extensions | Configuration/build instructions, supported registrations/contracts, developer tests and host limitations |
| 4. Automation and integration | Selected flow/API/export contracts, identities, attempts/receipts, repeat/unknown-outcome evidence |
| 5. Migration and reporting | Manifest/mapping, held/submitted outcomes, key/value/lookup reconciliation, report definitions/access/freshness |
| 6. Quality and UAT | Cases, actual results, defects/retests, performance/accessibility/device evidence and business decisions |
| 7. Release and configuration | Source/build/artifact version/digest, approved target mappings, import/smoke tests and recovery plan |
| 8. User and support handover | Task guides, owners/contacts, monitoring/runbook, recovery limits, training and improvement backlog |

Keep secrets out of the pack; provide access-request/secret-reference procedures through approved systems. Missing evidence remains Not run/Blocked, not an empty link or copied expected result.

**Expected result:** a navigable pack where a reviewer can trace an assertion to actual appropriately scoped evidence.

**Microsoft Learn:** [Operational documentation/ownership](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/); [ALM traceability](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm).

#### Step 3 - Demonstrate the business journey with separate demo data

Use a separately marked synthetic DEMO/QA population for writes so the frozen TRAIN-B01 report fixture remains reproducible. Identify the actual user, environment, solution version and intended row before each action.

Show an authorized customer/request journey, valid progression/resolution and read-back of the stored result. Demonstrate blank/invalid resolution and another persona's restricted read/write. Show useful feedback without exposing restricted data. If a custom API, flow, integration or extra UI is selected, demonstrate its real registered/published behavior and one meaningful failure.

Keep the operator non-admin. An administrator may explain approved configuration separately, but must not silently perform the operator's denied action to rescue the demonstration. A toast, dialog close or successful HTTP response alone is not final business-state evidence.

**Expected result:** reproducible positive/negative business behavior under intended personas, with exact stored-result and selected downstream evidence.

**Microsoft Learn:** [Security-role behavior](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Event/transaction execution](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework); [Business acceptance](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

#### Step 4 - Defend data, report and repeated-processing correctness

Explain the independent ledgers: ten source requests become five eligible plus five preflight holds; the golden first target load has five accepted and no unresolved rejected/unknown outcomes. Show the five unique keys and actual customer/value/time matches, not just totals.

Demonstrate the report population **5 = 3 Open + 2 Resolved**, C001's three/C002's two, the UTC versus agreed local-day boundary and current freshness evidence. For selected Power BI, demonstrate actual consumer/RLS behavior rather than administrator visibility.

For selected automation/integration, explain how stable attempts/keys and receipts are used, what an unknown write outcome means, what is safe to retry, and what is not guaranteed exactly once. Show actual repeat/outage evidence under the selected contract. Do not mix the independent migration/report and Part 19 export fixtures just because both contain five accepted items.

**Expected result:** a reviewer can reconcile every population/effect and identify the documented limits of the selected repeat/recovery design.

**Microsoft Learn:** [Import/export evidence](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export); [Upsert processing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record); [Reporting RLS](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security).

#### Step 5 - Prove quality and target delivery for the same version

Walk the Part 25 summary: selected mandatory case statuses, denied/invalid paths, fixed and retested defects, real performance/device/accessibility evidence, checker findings and UAT approvers.

Match that evidence to Part 26's source/build, managed artifact/digest, actual target environment/version, configuration/identities, final import history and non-admin smoke tests. If the code/configuration changed after testing, identify affected checks and rerun them.

State pending approvals and recovery gaps explicitly. A locally calculated p95, prepared managed package or tabletop RTO/RPO is not proof of actual target performance, deployment or restore capability. A production release is outside this capstone unless separately authorized.

**Expected result:** one consistent version/evidence chain or an explicit blocked chain with owned actions.

**Microsoft Learn:** [Go-live readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Managed solution lifecycle](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm); [Backup/restore limits](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

#### Step 6 - Train another authorized user using the task guide

Write short role-specific instructions for opening the correct app, locating permitted work, entering valid values, saving/verifying results, understanding rejection/validation, protecting unsaved work and requesting help. Include actual supported host/device limitations and sanitized screenshots where approved.

Ask a second user to complete one valid and one invalid/denied task using only that guide and their own approved identity. Record where they hesitate, the actual outcome and whether the instructions correctly distinguish "saved", "pending" and "failed/unknown."

Revise the guide and repeat the problematic task. Do not hand over the maker's account, a privileged connection or passwords as a substitute for provisioning the correct approved role.

**Expected result:** independently tested user instructions with real feedback, corrections and evidence of the intended access boundary.

**Microsoft Learn:** [Experience Optimization](https://learn.microsoft.com/en-us/power-platform/well-architected/experience-optimization/); [Security roles and permissions](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Training/go-live preparation](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

#### Step 7 - Transfer support through an independent runbook exercise

Have the named support owner use Part 27's runbook to identify the version/component, inspect permitted diagnostics, correlate a sample incident, explain business impact and choose an authorized action/escalation.

Use a labeled tabletop or separately approved test failure. Ask the owner to explain unknown-outcome replay safety, alert thresholds, backup eligibility, the 240/1,440-minute proposed objectives and which actual recovery evidence exists. They must not promise a restore the environment cannot support.

Record contact/escalation coverage, access gaps, maintenance calendar, connection/owner changes, external dependencies and unresolved limitations. Correct the runbook and retest gaps. Ownership is accepted by the receiving person, not merely assigned by the author.

**Expected result:** a receiving support owner can operate the documented procedure independently and explicitly accepts its scope and limits.

**Microsoft Learn:** [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/); [Backup/restore responsibilities](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments); [Support transition/readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

#### Step 8 - Record the final decision and the next learning branch

Review every mandatory rubric item with the business, quality, platform/security and support owners. Record actual signatures/decisions, versions, dates, unresolved defects/risks, accepted lower-risk exceptions and next review. Do not infer acceptance from silence.

Use **Ready for the agreed operational handover** only when mandatory runtime, UAT, release, access and required recovery evidence is complete. Otherwise record **Locally prepared / Operational handover blocked** with specific missing checks, owner and next action. Course reading completion is not a vendor certification, production approval or evidence of environment work.

Create a prioritized improvement backlog with business value, risk and owner. After the core roadmap, select an appropriate existing application or AI branch according to the job and actual entitlements. Specializations remain optional and separate from the 28 core parts.

**Expected result:** a defensible handover decision, independently usable documentation/support ownership and an honest next-step backlog.

**Microsoft Learn:** [Go-live checklist and decisions](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist); [Dynamics 365 guidance and specializations](https://learn.microsoft.com/en-us/dynamics365/guidance/).

#### Official references for this part

- [Success by Design](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/success-by-design)
- [Go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist)
- [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/)
- [ALM overview](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm)
- [Security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)
- [Import/export](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export)
- [Upsert](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record)
- [Power BI RLS](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [Solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm)
- [Backup/restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)
- [Experience Optimization](https://learn.microsoft.com/en-us/power-platform/well-architected/experience-optimization/)
- [Dynamics 365 guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/)

**Practice goal:** complete and defend the selected project, then transfer a traceable eight-section pack through independent user/support exercises and an explicit acceptance decision.

**Readiness check:** another authorized person can use, explain and support the actual agreed solution without undocumented knowledge; missing runtime/release/recovery evidence remains blocked rather than disguised as completion.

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
