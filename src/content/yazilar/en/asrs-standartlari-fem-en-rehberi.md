---
title: "Which AS/RS requirements belong in the acceptance plan?"
seo: "ASRS standards guide: FEM, EN and VDI"
description: "See which documents to check for rack tolerances, machine safety and cycle time in an AS/RS specification, with links to the official sources."
answer: "In AS/RS projects, EN 15512 is used for racking design, EN 15620 for rack tolerances, EN 16681 for seismic design, EN 528 for stacker crane safety, FEM 9.851 for cycle time and FEM 9.222 for acceptance testing and system availability. EN are European standards, FEM documents are industry guidelines and VDI are guidelines of the Association of German Engineers; the reference in the contract decides whether they bind the parties."
date: 2026-12-11
updated: 2026-12-26
tags: [AS/RS, FEM, EN 15512, EN 528, standards, racking, stacker-crane, automated-warehouse]
---

An AS/RS specification should identify which standards apply to rack design, machinery and acceptance testing. A standard number next to an offer is not enough: for each clause write the edition, the quantity to be measured, the acceptance limit and who signs the result. Record the rack survey and the system performance test separately.

This post covers the documents found in automated storage and retrieval system (**AS/RS**) specifications. First comes the difference between FEM, EN and VDI, then a table that sorts the documents by job, with the scope and source of each one.

> Note: the list was checked against the official publishers' pages in December 2026. Standards get revised; confirm the current edition with the publisher before you write it into a contract.

<aside class="anlati" aria-label="Short example">
<p>A restaurant kitchen may turn out ten plates a minute, but if the waiter can carry only two, guests do not see ten. A machine’s catalogue cycle time and the real pallet flow can differ in the same way.</p>
</aside>

## FEM, EN and VDI basics

- **EN (European Norm):** the official standard published by CEN. National bodies adopt it unchanged and sell it under their own prefix (BS EN in the UK, DIN EN in Germany, TS EN in Türkiye). This is usually the binding reference in contracts.
- **FEM:** technical rules of the European Materials Handling Federation (Fédération Européenne de la Manutention). Not an official standard but an **industry guideline**; it becomes part of the contract when the specification refers to it. Some EN standards were developed from FEM documents.
- **VDI:** guidelines of the Association of German Engineers, used for performance and reliability measurement.
- **Eurocodes (EN 1990–1999):** general structural design standards that racking standards refer to where they do not cover something themselves.

<aside class="anlati" aria-label="Short example">
<p>On the road there are rules everyone has to follow, and then there are the driving habits good drivers teach one another. EN standards are like the traffic rules, while FEM guides are like the handbook written by those experienced drivers; the handbook binds you only when you write it into the contract.</p>
</aside>

## Standards at a glance

| Job | Main document and edition | Supporting | Scope | Team | Record to ask for at acceptance |
|---|---|---|---|---|---|
| Structural design of the racking steel | **EN 15512:2020 + A1:2022** | FEM 10.2.20 (2021), EN 1993 | Pallet racking; with Eurocodes when the rack carries the building | Structural | Approved calculation report |
| Erection tolerances, deflections, clearances | **EN 15620:2021** | FEM 9.831-1 (2012), FEM 9.832 (2001) | Rack and pallet clearances; machine and floor excluded | Erection, survey | Survey record, unloaded and loaded |
| Seismic design of racking | **EN 16681:2016** | FEM 10.2.08 (2011), EN 1998 | Pallet racking in seismic areas | Structural | Calculation stating spectrum and soil class |
| Specification when ordering racking | **EN 15629:2008** | FEM 10.2.03 (2003) | Load, pallet and floor data given by the client | Client, procurement | Signed data sheet |
| Use, damage and inspection | **EN 15635:2008** | FEM 10.2.04 (2001), FEM 10.2.16 (2017) | Operating period, damage classes | Operations | Annual inspection report |
| Terms and definitions | **EN 15878:2010** | FEM 9.001, FEM 9.101 (2016) | Shared vocabulary | Contracts | Definitions clause in the specification |
| Stacker crane safety | **EN 528:2021 + A1:2022** | FEM 9.842 (2014), FEM 9.754 (1988) | Rail-dependent S/R machines | Mechanical | CE declaration, protective function test |
| Crane structure and mechanisms | **FEM 9.311 (1978), FEM 9.512 (1997)** | FEM 9.881 (2000) | Steel structure, drives and hoist | Mechanical | Fatigue and class calculation |
| Cycle time and throughput | **FEM 9.851 (2003)** | FEM 9.860 (2017, shuttle) | Single and double cycles | Automation | Measured cycle table |
| Acceptance test and system availability | **FEM 9.222 (1989)** | FEM 9.221 (1981), VDI 4486, FEM 9.201 (2025) | Whole system, downtime accounting | Commissioning, client | Test duration and downtime log |
| Rack-to-machine interfaces | **FEM 9.841 (2012)** | FEM 10.2.10 (2012) | Limits of rack, rail, machine, building | Coordination | Signed interface list |
| Warehouse floor flatness and settlement | **FEM 10.2.14-1 (2018)**, measuring basis stated in the project | Survey plan annexed to the contract | Floor; EN 15620:2021 covers rack and pallet clearances, not the floor's own tolerance | Civil, survey | Level map before erection |
| Conveyor safety | **EN 619:2022** | — | Unit load conveyors | Mechanical | CE declaration, emergency stop test |
| Machinery legislation (CE) | **2006/42/EC; (EU) 2023/1230 from 20 Jan 2027** | National implementation | Machine and complete line | Mechanical, legal | Technical file and declaration |
| Fire and sprinklers | **EN 12845:2015 + A1:2019, FM DS 8-9, NFPA 13** | EN 12845-2:2024 (ESFR) | Edition accepted by the insurer | Fire, insurer | Insurer approval, flow test |

## 1. Racking

### EN 15512 — Structural design of adjustable pallet racking

**What it does:** defines how uprights, beams, bracing and connections of pallet racking are calculated. The racking supplier's structural report is prepared to it. Current edition **EN 15512:2020** (with amendment A1:2022). In **rack-supported** buildings, where the racking also carries roof and cladding, the Eurocodes come in as well.

**Who uses it:** the racking manufacturer's structural team, building control, the client's checking engineer.

**Official source:** [BSI — EN 15512:2020](https://knowledge.bsigroup.com/products/steel-static-storage-systems-adjustable-pallet-racking-systems-principles-for-structural-design-1)

### EN 15620 — Tolerances, deformations and clearances

**What it does:** defines how out-of-plumb racking may be erected, how much it may deflect under load and what clearance must remain between pallet and rack. Single- and double-deep racking served by stacker cranes is in scope. Current edition **EN 15620:2021**.

**Key detail:** the standard does not cover tolerances of the stacker crane or the floor; write the project's measuring basis and the applicable document for floor and settlement criteria separately in the specification.

**Official source:** [BSI — EN 15620:2021](https://knowledge.bsigroup.com/products/steel-static-storage-systems-tolerances-deformations-and-clearances)

### EN 16681 — Seismic design of pallet racking

**What it does:** sets out how pallet racking in seismic zones is designed; think of it as Eurocode 8 (EN 1998) adapted for racking. In seismic regions it directly affects steel tonnage. Edition **EN 16681:2016**. For rack-supported buildings, agree early with the authority which building code applies, since the racking is also the building.

**Official source:** [BSI — EN 16681:2016](https://knowledge.bsigroup.com/products/steel-static-storage-systems-adjustable-pallet-racking-systems-principles-for-seismic-design) · [FEM 10.2.08 (seismic recommendations)](https://www.fem-rands.org/publications)

### EN 15629 and EN 15635 — Ordering and using

- **EN 15629 (Specification of storage equipment):** lists what the client must provide when ordering racking: loads, pallet type, truck or machine data, building and floor data. It lets every bidder price the same input. [BSI — EN 15629](https://knowledge.bsigroup.com/products/steel-static-storage-systems-specification-of-storage-equipment)
- **EN 15635 (Application and maintenance):** explains how racking damage is classified (green, amber, red) and who inspects how often. Used during the operating period. [BSI — EN 15635](https://knowledge.bsigroup.com/products/steel-static-storage-systems-application-and-maintenance-of-storage-equipment)
- **EN 15878 (Terms and definitions):** the shared vocabulary of the specification. [BSI — EN 15878](https://knowledge.bsigroup.com/products/steel-static-storage-systems-terms-and-definitions)

### FEM Racking & Storage (10.2.xx) codes

The FEM racking group publishes codes that fill the gaps between EN standards. The most used for AS/RS:

- **FEM 10.2.07:** drive-in and drive-through racking design
- **FEM 10.2.09:** cantilever racking design
- **FEM 10.2.10:** interfaces in systems with rail-dependent S/R equipment
- **FEM 10.2.11:** accidental kinetic energy action in rail-dependent systems
- **FEM 10.2.14:** warehouse floors
- **FEM 10.2.16:** design and use of rack protection
- **FEM 10.2.18:** racking on mobile bases
- **FEM 10.2.19:** shuttle racking design
- **FEM 10.2.20:** worked example of pallet racking to EN 15512:2020

**Official source:** [FEM Racking & Storage publications](https://www.fem-rands.org/publications)

## 2. Cranes and conveyors

### EN 528 — Safety of rail-dependent S/R machines

**What it does:** defines safety requirements for stacker cranes: modes from manned operation to fully automatic, end-of-aisle and collision measures, safe access for maintenance, electromagnetic compatibility. It is the main reference for the manufacturer placing the machine on the market with a CE mark. Current edition **EN 528:2021 + A1:2022** (replacing the 2008 edition).

**Official source:** [BSI — EN 528:2021](https://knowledge.bsigroup.com/products/rail-dependent-storage-and-retrieval-equipment-safety-requirements-for-s-r-machines)

### FEM 9.xxx — Stacker crane design and performance

Documents from the FEM Intralogistic Systems group are technical guidelines that can be added to a specification by reference:

- **FEM 9.311:** design rules for the steel structure of S/R machines
- **FEM 9.512:** design rules for S/R machine mechanisms
- **FEM 9.881:** project data for drive selection
- **FEM 9.851:** **cycle time calculation.** It gives the single and double cycle time of one machine. The hourly capacity of the whole warehouse also needs conveyor and station waiting times. Check that the tenders used the same method.
- **FEM 9.860:** cycle times for shuttle-type automated systems
- **FEM 9.221 and 9.222:** performance data, reliability, **acceptance testing and system availability**. They define how a "98% availability" promise is measured. [Text of FEM 9.222](https://www.fem-eur.com/wp-content/uploads/2016/03/FEM-9_222_Englisch.pdf)
- **FEM 9.831-1 and 9.832:** basis for tolerances and clearances in high-bay and miniload warehouses
- **FEM 9.841:** interfaces in rail-dependent systems (racking, rail, machine, building boundaries)
- **FEM 9.842:** accidental kinetic energy according to EN 528
- **FEM 9.754:** safety rules for automatic miniload machines
- **FEM 9.865:** determining energy consumption of intralogistics equipment
- **FEM 9.871:** logbook for S/R machines

**Official source:** [FEM Technical Guidance list](https://fem-eur.com/technical-guidance/) · [FEM Intralogistic Systems](https://fem-eur.com/intralogistic-systems/)

### VDI 4486 — Reliability and performance availability

**What it does:** measures availability not only as "is the machine running" but as "is it delivering the required performance". In 2025 FEM published a note (FEM 9.201) relating FEM 9.222 to VDI 4486. When you draft the acceptance clause, state which method applies.

**Official source:** [VDI 4486](https://vdi.de/en/home/vdi-standards/details/vdi-4486-reliability-for-intralogistics-performance-availability)

### EN 619 — Safety of unit load conveyors

The safety standard for pallet conveyors, lifts and transfer cars in the front zone, treated as machinery separate from the stacker crane.

## 3. CE marking

An AS/RS is **machinery** and must carry a CE mark. The [Machinery Directive 2006/42/EC](https://eur-lex.europa.eu/eli/dir/2006/42/oj) is replaced from **20 January 2027** by the [Machinery Regulation (EU) 2023/1230](https://eur-lex.europa.eu/eli/reg/2023/1230/oj). For projects commissioned in 2027 and later, the contract should state which legislation the declaration of conformity follows.

## 4. Fire and sprinklers

3 sources are common in sprinkler design for high-bay warehouses:

- **EN 12845:** European sprinkler design, installation and maintenance standard
- **FM data sheets (especially DS 8-9):** insurer FM's in-rack sprinkler rules; [free access](https://www.fm.com/resources/fm-data-sheets)
- **NFPA 13:** the US sprinkler standard; [NFPA 13 page](https://www.nfpa.org/codes-and-standards/nfpa-13-standard-development/13)

Which rule applies is often decided by the **insurer**; that choice changes rack layout and in-rack sprinkler cost directly, so settle it at tender stage. I covered the cost effect in the [aisle comparison](/en/posts/what-drives-asrs-warehouse-cost).

## 5 specification tips

1. **State the edition:** write "to EN 15620:2021", not "to EN 15620". Without the edition it is unclear which limit applies at acceptance.
2. **Make capacity measurable:** state the cycle method first (for example double cycles to FEM 9.851). Then write the measuring points, the task mix and the expected number of inbound and outbound pallets per hour.
3. **Define the acceptance test up front:** FEM 9.222 or VDI 4486; duration, target rate and excluded stoppages. The [downtime record example](/en/posts/asrs-test-downtime-record) shows how the boundary changes the result.
4. **Split the interfaces:** who owns floor, racking, rail, machine and software boundaries? FEM 9.841 and 10.2.10 exist for this.
5. **Decide seismic and fire early:** EN 16681 and the sprinkler choice directly change steel tonnage and rack layout.

To see the budget effect of these decisions, use the [automated warehouse budget tool](/en/tools/asrs-turnkey).

## Change log

| Date | What changed? |
|---|---|
| 22 Dec 2026 | Floor row separated from the scope of EN 15620; availability and access separated as terms; measuring points and task mix added to the capacity tip. |
| 21 Dec 2026 | Edition year, scope, team and acceptance record columns added to the table. A1:2022 for EN 528, the 2022 edition of EN 619 and EN 12845-2:2024 for ESFR sprinklers added. FEM years checked against the federation's publication list. |
| 11 Dec 2026 | First published. |

Next change to watch: the Machinery Regulation (EU) 2023/1230 applies from 20 January 2027. For machines delivered after that date, ask which legislation the CE declaration refers to.

## Frequently asked questions

**Are FEM codes mandatory?**
No, they are industry guidelines. They bind the parties once the contract refers to them.

**What is the difference between EN 15512 and EN 16681?**
EN 15512 covers racking under normal loads; EN 16681 adds the seismic action on top. In seismic zones both are used together.

**Which standard is a stacker crane designed to?**
EN 528 for safety, FEM 9.311 for the steel structure, FEM 9.512 for mechanisms, FEM 9.851 for performance.

**Where can I download the standards for free?**
EN standards are paid (bought from national bodies such as BSI, DIN or TSE). Some older FEM documents are free on the [FEM website](https://fem-eur.com/technical-guidance/), and FM data sheets are free.

New to AS/RS? Start with [What is an AS/RS?](/en/posts/what-is-asrs-automated-warehouse) and [types of warehouse racking](/en/posts/warehouse-racking-system-types).
