---
title: 01 - What is CRM?
summary: Understand CRM through the fictional Northstar and Contoso story, guided practice, and an explained knowledge check.
type: chapter
level: beginner
updated: "2026-12-02"
draft: false
legacyAnchors:
  start-here: start-here
  meet-the-business-in-our-example: meet-the-business-in-our-example
  step-1-understand-what-crm-means: step-1-understand-what-crm-means
  step-2-identify-the-business-problem: step-2-identify-the-business-problem
  step-3-identify-the-customer-and-the-related-information: step-3-identify-the-customer-and-the-related-information
  step-4-follow-the-customer-lifecycle: step-4-follow-the-customer-lifecycle
  step-5-understand-employee-responsibilities: step-5-understand-employee-responsibilities
  step-6-build-a-useful-interaction-history: step-6-build-a-useful-interaction-history
  step-7-explain-the-value-and-avoid-common-mistakes: step-7-explain-the-value-and-avoid-common-mistakes
  step-8-complete-the-beginner-exercise: step-8-complete-the-beginner-exercise
  guided-practice-produce-your-customer-story-worksheet: guided-practice-produce-your-customer-story-worksheet
  worked-solution-compare-the-reasoning: worked-solution-compare-the-reasoning
  knowledge-check-answer-before-looking-below: knowledge-check-answer-before-looking-below
  explained-answers: explained-answers
  completion-checkpoint: completion-checkpoint
  official-references-for-this-part: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: One customer connects the teams
    accDescr: In this fictional example, relevant Contoso and Alex history connects Northstar's sales, onboarding and support work. Access still depends on permissions.
    CUSTOMER["Contoso + Alex"] --> SALES["Sales: Morgan"]
    CUSTOMER --> SETUP["Onboarding: Jordan"]
    CUSTOMER --> SERVICE["Support: Casey"]
```

**Prerequisites:** none beyond basic computer skills. No login, installation or code.

**In this lesson:**

- Know who is who.
- Follow one customer story.
- Record a clear next action.

## Start here

Take one short section at a time. Use paper or a note: **nothing needs to be created in Dynamics 365**. The Microsoft links are optional background reading.

### Meet the business in our example

**Northstar Device Services** sells ten laptops to **Contoso Ltd** and provides agreed setup help. Later, one laptop has a Wi-Fi issue.

| Who | Person or business |
|---|---|
| Seller | Northstar Device Services |
| Customer | Contoso Ltd |
| Customer contact | Alex Taylor |
| Northstar team | Morgan: sales; Jordan: onboarding; Casey: service; Riley: manager |

All people/data are fictional. Day 1-Day 5 mean story working days in one fictional office timezone, not real appointments. Share relevant history only with authorized colleagues.

## Step 1 - Understand what CRM means

**CRM means Customer Relationship Management.** In simple words: **remember the customer, keep useful history, and know what to do next.**

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 20, rankSpacing: 26, padding: 12}
---
flowchart LR
    accTitle: CRM in three small actions
    accDescr: Understand the customer's need, keep useful context, and give someone the next action.
    NEED["Understand the need"] --> CONTEXT["Keep the context"] --> NEXT["Follow up"]
    classDef customer fill:#EAF4FF,stroke:#3674B5,color:#193A5C;
    classDef memory fill:#E8F8F3,stroke:#167A69,color:#173D32;
    classDef action fill:#FFF4DC,stroke:#A76E10,color:#553F18;
    class NEED customer;
    class CONTEXT memory;
    class NEXT action;
```

**Example:** Alex at Contoso asks for **10 laptops and setup help**. Morgan records the need and will confirm the requirements on **Day 2 at 11:00**.

![Fictional CRM note: Alex at Contoso needs ten laptops and setup help. Morgan owns the follow-up to confirm requirements on Day 2 at 11:00.](../images/crm-shared-memory.svg)

*Original illustration with fictional data, not a Dynamics 365 screen.*

Shared information is for **authorized colleagues**. People still need to follow through.

Dynamics 365 can support this work; it is **not the definition of CRM**.

**Try it:** "We saved Alex's number." What is missing?

**Worked answer:** the customer's need, who's responsible, and the next action.

**Expected result:** explain CRM as customer context plus follow-up, not just a contact list.

**Microsoft Learn:** [Dynamics 365 overview](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index); [Dynamics business-process guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/overview).

## Step 2 - Identify the business problem

Alex has to repeat the purchase story because Casey cannot find Morgan's earlier agreement.

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: Missing context versus shared context
    accDescr: A private agreement leaves Casey asking Alex again. A relevant shared note helps an authorized colleague understand the agreement.
    subgraph BEFORE["Missing context"]
      EMAIL["Private email"] --> REPEAT["Alex repeats the story"]
    end
    subgraph AFTER["Shared context"]
      NOTE["Relevant shared note"] --> KNOW["Casey knows the agreement"]
    end
    style BEFORE fill:#FFF3E8,stroke:#CB996B
    style AFTER fill:#EAF7F0,stroke:#6FA98D
```

The problem is **missing context, ownership and follow-up**, not spreadsheets themselves. Software alone cannot fix an unclear process.

**Try it:** what could cause the promised setup call to be missed?

**Worked answer:** the agreement, owner or follow-up time was not passed on.

**Expected result:** explain one business problem that shared customer context can help address.

**Microsoft Learn:** [Dynamics business-process guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/overview).

## Step 3 - Identify the customer and the related information

Keep **who the customer is** separate from **the work being done**.

![Contoso is the organization, Alex is its contact, a potential deal and a later support request are different work, and calls, emails and tasks are activities.](../images/crm-people-and-work.svg)

| Name | In our story |
|---|---|
| Account | Contoso, the organization; not a sign-in account |
| Contact | Alex, the person at Contoso |
| Lead | Alex's early enquiry |
| Opportunity | The potential ten-laptop deal, not a confirmed sale |
| Request/case | The laptop Wi-Fi issue |
| Activity | A call, email, meeting or task about the work |
| Owner | Casey, responsible for the request |
| Business state | In progress, not resolved |

A **record** is one saved item; a **field** is one detail on it. A customer can also be an individual: this is a company example.

Available records depend on the app, configuration and license. A custom request is not automatically a Dynamics Customer Service case.

**Try it:** which item is "Casey calls Alex": customer, deal or activity?

**Worked answer:** an activity around the existing customer work, not another customer.

**Expected result:** tell the customer, person, deal, request and interaction apart.

**Microsoft Learn:** [Accounts and contacts](https://learn.microsoft.com/en-us/dynamics365/sales/accounts-contacts); [Sales process and lead/opportunity concepts](https://learn.microsoft.com/en-us/dynamics365/sales/nurture-sales-from-lead-order-sales); [Dataverse data terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro); [Records, lists and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation).

## Step 4 - Follow the customer lifecycle

Follow the **same customer** through this example:

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: Contoso's five-event customer story
    accDescr: Morgan handles enquiry, potential sale and purchase; Jordan handles onboarding; Casey handles the later support request.
    ASK["Day 1: Enquiry"] --> DEAL["Day 2: Potential sale"]
    DEAL --> BUY["Day 3: Purchase"]
    BUY --> SETUP["Day 4: Onboarding"]
    SETUP --> HELP["Day 5: Support"]
    classDef sales fill:#EAF4FF,stroke:#3674B5,color:#193A5C;
    classDef setup fill:#E8F8F3,stroke:#167A69,color:#173D32;
    classDef service fill:#FFF4DC,stroke:#A76E10,color:#553F18;
    class ASK,DEAL,BUY sales;
    class SETUP setup;
    class HELP service;
```

| Event | Owner | Next action |
|---|---|---|
| Day 1 - Enquiry | Morgan | Confirm requirements: Day 2, 11:00 |
| Day 2 - Potential sale | Morgan | Confirm Contoso's decision: Day 3, 10:00 |
| Day 3 - Purchase | Morgan | Hand over to Jordan: Day 3, 15:00 |
| Day 4 - Onboarding completed | Jordan | Share the relevant service handover: Day 4, 16:00 |
| Day 5 - Wi-Fi issue | Casey | Request non-sensitive error details: Day 5, 11:00 |

This is **one example, not a mandatory path**. Not every enquiry becomes a sale. Purchase confirmation does not prove payment or delivery.

**Try it:** Alex calls again about the same issue. New customer or new interaction?

**Worked answer:** a new interaction. Link it to the verified customer/request; do not create or merge customers by name alone.

**Expected result:** retell the five events and their handovers without duplicating the customer.

**Microsoft Learn:** [Dynamics 365 Sales overview](https://learn.microsoft.com/en-us/dynamics365/sales/overview); [Sales process](https://learn.microsoft.com/en-us/dynamics365/sales/nurture-sales-from-lead-order-sales); [Customer Service overview](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/overview).

## Step 5 - Understand employee responsibilities

A handover needs **the right customer, the agreement, the remaining work, an owner and a next-action time**.

At **Day 5, 09:15**, our paper snapshot is:

| Item | Current value |
|---|---|
| Request | SR-001: Contoso/Alex, one laptop's Wi-Fi issue |
| Owner | Casey |
| Business state | In progress |
| Next action | Get non-sensitive error details by Day 5, 11:00 |
| Resolution | Not yet confirmed |

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart TD
    accTitle: Casey keeps ownership while waiting for the customer
    accDescr: Casey owns the request. If Alex replies, Casey reviews the details. Otherwise Casey follows up. Waiting does not transfer internal ownership to Alex.
    OWNER["Owner: Casey"] --> REPLY{"Alex replied?"}
    REPLY -->|Yes| REVIEW["Casey reviews details"]
    REPLY -->|No| FOLLOW["Casey follows up"]
```

Morgan sells, Jordan onboards, Casey supports, and Riley arranges help. **Job responsibilities do not grant app permissions.** These business states are not instructions to change system Status.

**Try it:** while waiting for Alex, who owns the internal follow-up?

**Worked answer:** Casey. Alex is the customer contact, not the assigned internal owner.

**Expected result:** name the owner and next action even when work is waiting.

**Microsoft Learn:** [Dynamics implementation and user roles](https://learn.microsoft.com/en-us/dynamics365/guidance/roles/overview).

## Step 6 - Build a useful interaction history

**Record what happened, not what you hope happened.**

![The phone call is completed, but SR-001 remains In progress because the Wi-Fi issue is unresolved. Casey still owns the follow-up.](../images/crm-call-vs-request.svg)

**Weak note:** "Called customer. Wi-Fi problem."

**Useful fictional note:**

> Day 5, 09:15. Casey spoke with Alex Taylor at Contoso Ltd about SR-001. Alex reported that one of the ten laptops cannot connect to office Wi-Fi. Cause not confirmed. Agreed next step: Casey requests non-sensitive error details by Day 5 at 11:00. Request: In progress; resolution not confirmed.

Include **who, customer/work reference, when, what happened, agreement, next-action owner and follow-up time**.

A real timeline depends on capture, configuration and access. Never record passwords, tokens or unrelated personal details.

**Try it:** name three things missing from "Called customer."

**Worked answer:** the customer/request, what was agreed, and who acts next with a follow-up time.

**Expected result:** write a factual note and distinguish a completed call from a resolved request.

**Microsoft Learn:** [Timeline and activities](https://learn.microsoft.com/en-us/power-apps/user/add-activities).

## Step 7 - Explain the value and avoid common mistakes

CRM supports relationships **before and after the sale**.

| It helps with | People still must |
|---|---|
| Less repeated explanation | Record accurate, useful facts |
| Clear follow-up | Actually do the work |
| Better handovers | Accept responsibility and use the right access |

It does **not** guarantee sales, fix laptops, make every record correct or give everyone unlimited access.

**Try it:** give one benefit and one limit for Casey.

**Worked answer:** Casey can find the relevant agreement, but must still investigate the new issue.

**Expected result:** explain practical value without promising automatic outcomes.

**Microsoft Learn:** [Dynamics business-process guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/overview); [Dataverse access and security](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

## Step 8 - Complete the beginner exercise

### Guided practice - produce your customer-story worksheet

Use Northstar/Contoso or a consistent fictional alternative:

1. Identify the seller, customer, contact and internal team.
2. Draw the five lifecycle events.
3. Give each event an owner, next action and follow-up time.
4. Describe the current request, including its unresolved state.
5. Write one note using Step 6's seven ingredients.
6. Explain two improvements and their privacy/process limits.

### Worked solution - compare the reasoning

- **People:** Northstar sells; Contoso buys; Alex is its contact. Morgan, Jordan, Casey and Riley are internal staff.
- **Journey:** Morgan owns Days 1-3, Jordan Day 4, Casey Day 5. Use Step 4's handovers.
- **Current work:** at Day 5, 09:15, Casey owns SR-001. It is In progress; error details are due at 11:00. Resolution is not confirmed.
- **History:** Step 6 shows a complete factual note.
- **Value:** less repetition and clearer follow-up; accurate records, authorized access and people acting are still necessary.

### Knowledge check - answer before looking below

| Question | Explain briefly |
|---|---|
| Q01 | What does CRM mean? Is it a product name? |
| Q02 | Contoso, Alex and Casey: who is each? |
| Q03 | Does an opportunity mean a sale is complete? |
| Q04 | Does Alex's next call require a new customer record? |
| Q05 | Call completed: is SR-001 therefore resolved? |
| Q06 | Waiting for Alex: who still owns the follow-up? |
| Q07 | What is missing from "Called customer"? |
| Q08 | Should every employee see every customer's information? |

### Explained answers

- **Q01 answer:** Customer Relationship Management: looking after customer relationships. Software supports it; Dynamics 365 is not its definition. See Step 1.
- **Q02 answer:** Contoso is the organization, Alex its contact, Casey Northstar's service employee. See Step 3.
- **Q03 answer:** No. A potential deal is not a confirmed sale or received payment. See Steps 3-4.
- **Q04 answer:** No. Verify the identity and record the interaction against the appropriate existing work. See Step 4.
- **Q05 answer:** No. The conversation ended, but the issue is still In progress. See Step 6.
- **Q06 answer:** Casey. Waiting for the customer does not remove internal responsibility. See Step 5.
- **Q07 answer:** For example: who/which request, when, the agreement and the next owner/action/time. Explain any three. See Step 6.
- **Q08 answer:** No. Share only relevant information with authorized people. A job title is not unlimited access. See Steps 5-7.

### Completion checkpoint

Check the six worksheet items and explain all eight answers. Then tell the story aloud in two minutes: **who, what happened, who acts next, and why shared history helps**.

This is a learning check, not certification or environment work. Keep the issue unresolved unless you add a verified outcome.

**Expected result:** a short, consistent customer story and useful note, without signing in or creating anything.

**Microsoft Learn:** [Dynamics business-process guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/overview); [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro).

## Official references for this part

- [Dynamics 365 overview](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index)
- [Dynamics business-process guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/overview)
- [Accounts and contacts](https://learn.microsoft.com/en-us/dynamics365/sales/accounts-contacts)
- [Understand the sales process](https://learn.microsoft.com/en-us/dynamics365/sales/nurture-sales-from-lead-order-sales)
- [Dataverse data and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro)
- [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation)
- [Dynamics 365 Sales overview](https://learn.microsoft.com/en-us/dynamics365/sales/overview)
- [Customer Service overview](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/overview)
- [Dynamics implementation and user roles](https://learn.microsoft.com/en-us/dynamics365/guidance/roles/overview)
- [Timeline and activities](https://learn.microsoft.com/en-us/power-apps/user/add-activities)
- [Dataverse ownership and role access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds)

Continue to [Part 02 - Dynamics 365 and Power Platform](#/learn/dynamics-365-crm/dynamics-365-and-power-platform) when you can explain the business story; the next part introduces how the platform pieces support it.

**Practice goal:** draw the customer story, assign clear follow-up, write one useful note and explain the eight answers.

**Readiness check:** distinguish customer/contact/deal/request/activity and explain who acts next. No sign-in, license purchase, app creation or environment changes are needed.
