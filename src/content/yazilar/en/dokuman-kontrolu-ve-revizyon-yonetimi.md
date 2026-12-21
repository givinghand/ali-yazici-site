---
title: "Document control and revisions"
description: "Numbering, revision codes, distribution lists, withdrawal of old drawings and RFI logs: the basic rules of document control in the technical office."
answer: "Document control is the system that stops work being built from an out-of-date drawing. Its core rules: a numbering scheme set at project start, revision and status codes, an up-to-date document register, distribution lists and withdrawal of superseded drawings, clouded changes, an RFI log and a common data environment."
date: 2026-09-04
updated: 2026-12-21
category: Dijital inşaat
tags: [document-control, revision, RFI, technical-office, quality]
---

One of the most expensive mistakes on site is building from an **old revision** of a drawing. Demolition, rework, delay and dispute all come from a single wrong sheet of paper. Document control is the way to bring this risk systematically close to zero.

## 1. One numbering system

Each document's number should contain the project, discipline, document type, zone and sequence number. For example *PRJ-STR-DWG-B1-0102*. The numbering should be set by a written procedure at the start of the project, and all designers and subcontractors should use the same system.

## 2. Revision and status codes

The revision number (A, B, C or 00, 01, 02) and the document's **status** are different things. Status codes such as "for information", "for approval" and "for construction" should be clear. Only *for construction* drawings should go to site.

## 3. Document register

The technical office keeps a **register** showing the current revision, status and date of every document. This list is the only correct answer to the question "which is the latest revision?". Quantities, payments and purchasing should be done with reference to this register; I covered the quantity side in the [quantity take-off post](/en/posts/quantity-takeoff-accuracy).

## 4. Distribution and withdrawal

When a new revision is issued, two things are done at the same time: the new drawing is sent to everyone on the distribution list, and **the old drawings are withdrawn**. On printed drawings, old ones should be stamped "superseded" or collected. Distribution should be kept with a record of receipt.

## 5. Making the change visible

Revision clouds and the short description in the revision table should show at first glance what changed. A "general revision" description means nobody on site knows what changed.

## 6. RFIs and technical queries

Questions from site (RFIs) should be logged with a number, a date and a set response time. If the answer requires a design change, it should be linked to the revision process. The list of unanswered RFIs should be a standing item on the weekly meeting agenda.

### One drawing from A to B

Follow the whole chain on the stair reinforcement drawing *PRJ-STR-DWG-B1-0102*:

| Date | Event | Record |
|---|---|---|
| 20 August | Revision A issued for construction | 2 copies to site, 1 to the rebar subcontractor |
| 1 September | The rebar crew asks about the lap length | RFI-001, reply requested by 8 September |
| 6 September | The structural designer replies; the reply changes the drawing | RFI-001 answered two days early |
| 6 September | Revision B issued | Related RFI: RFI-001, status "for construction" |
| 6 September | **All 3 copies of revision A withdrawn** | Line A "superseded", withdrawal noted |
| 7 September | The crew signs for the copy of B | RFI-001 **closed** |

What closes an RFI is not the reply but the reply reaching the site. If even one of the three copies of A is still out there, the RFI stays open. The two sheets of the template make this link: the number in the RFI log goes into the "Related RFI" column of the document register.

## 7. Common data environment

A cloud-based common data environment (CDE) automates version control and distribution; the tablet on site always shows the current drawing. But the tool does not replace the procedure: without numbering and status rules, the digital environment becomes messy too. I covered its relationship with BIM in the [5D post](/en/posts/bim-quantity-takeoff-and-5d-cost).

## Document control checklist

- Was the numbering procedure written at project start and shared with all parties?
- Is the document register updated on the same day as every new revision?
- Are drawing sets on site regularly checked against the register?
- Are superseded revisions withdrawn and archived with a "superseded" stamp?
- Are changes marked on drawings with clouds and revision triangles?
- Are RFIs tracked with numbers, dates and response periods?

## Frequently asked questions

**What is the difference between a revision code and a status code?**
The revision code shows which version a document is (A, B, C or 00, 01, 02); the status code shows what it may be used for (information, approval, construction). Only drawings with "for construction" status should be used on site.

**What is an RFI and how is it written?**
A Request for Information is a written technical question from site to the designer or client. A good RFI covers one topic, names the drawing and grid line, proposes a solution where possible and asks for a reply by a date.

**Is a common data environment (CDE) necessary?**
On small projects a disciplined folder structure and register may be enough. On multi-party projects, a CDE following the ISO 19650 approach gives a single, current source of documents.

**Who pays for work built from an old revision?**
It depends on the distribution and withdrawal records. If the current drawing was distributed on time, the risk lies with the party that built from the old one, which is why distribution lists and transmittals matter.

For how to keep daily records on site, see [how to write a daily site report](/en/posts/daily-site-report-guide).

**[Download the RFI log and document register (.xlsx)](/sablonlar/rfi-ve-dokuman-kayit-listesi.xlsx)** · [All templates](/en/templates)

## In short

Document control is a single numbering system, clear status codes, a current register, recorded distribution and withdrawal of old drawings. Once these five are in place, the sentence "we built it from the wrong drawing" disappears from site.
