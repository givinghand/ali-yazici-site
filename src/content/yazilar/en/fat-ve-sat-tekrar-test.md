---
title: "Does an item closed at the factory test reopen on site?"
seo: "FAT vs SAT: Which Tests Need Repeating?"
description: "Decide when a factory test result still holds on site by checking the serial number, software version, load and interface changes."
answer: "An item that passed the factory acceptance test (FAT) stays closed if the tested condition is unchanged on site. If the serial number, software version, load or site interface has changed, only the part affected by that change is tested again in the site acceptance test (SAT). Items that could not be tested at the factory go on the SAT list from the start."
date: 2026-12-22
updated: 2026-12-26
tags: [AS/RS, FAT, SAT, acceptance-test, automated-warehouse, stacker-crane, software-version]
---

A pallet size check passed at the factory. Then the infeed conveyor on site was replaced. Which part of that test still holds?

Not all of it, and not none of it. Go row by row: what was tested at the factory, and what has changed on site? The equipment, versions and dimensions below are illustrative. You test-drove the car at the dealer and liked it, then you changed the tyres. No need to test the engine again, but you would be wise to try the brakes once more.

<aside class="anlati" aria-label="Short example">
<p>The coffee machine that worked in the shop may not suit your socket at home. Equipment that passed factory acceptance also runs with the site software, sensors and conveyors for the first time.</p>
</aside>

## What FAT and SAT measure

| | Factory acceptance test (FAT) | Site acceptance test (SAT) |
|---|---|---|
| Place | Manufacturer’s plant | Site, after installation |
| Tested | The equipment itself, basic functions | Equipment, site interface and other systems together |
| Load | Test load or simulation | The pallets actually used on site |
| Software | The version of that day | The version installed on site |
| Outcome | Release for shipment | Evidence for the acceptance file |

A FAT record shortens the SAT; it does not replace it. To shorten it, the record must say what was tested and under which conditions. A form that only says “passed” is no help on site.

## 4 change questions

For every item closed at the factory, ask on site:

1. **Same serial number?** Is this the unit that was tested, and has any part been replaced?
2. **Same software version?** Check the parameter file as well as the main version.
3. **Same load?** Do pallet type, load height and weight match the factory test?
4. **Same interface?** Has the equipment before or after it, or the level, speed or signal list, changed?

If all 4 answers are “same”, the item stays closed. If one is “changed”, write down which measurement the change affects. Change one ingredient and you do not reinvent the recipe; you taste the part it touched.

## Example: size check

The size-check gate was tested at the factory with a 1,200 × 800 mm pallet and a load height of 1,800 mm. On site the infeed conveyor was replaced by a faster model and the gate software was updated.

| Requirement | FAT evidence | Difference on site | SAT result |
|---|---|---|---|
| Reject loads above 1,800 mm | 20 of 20 correct, version 2.3 | Version 2.4, same height setting | Confirmed with 5 trials, passed |
| Reject loads overhanging by 30 mm | 20 of 20 correct at 0.30 m/s | Conveyor at 0.45 m/s | **20 trials repeated**, 2 errors; passed after speed adjustment |
| Send rejected pallets to a separate line | Simulated | Real reject line connected for the first time | First tested on site, passed |
| Read the barcode | 100 of 100 labels read | Same labels and reader | Not repeated, FAT record stands |
| Gate frame to drawing dimensions | Dimension report, serial no. BK-07 | Same serial number, no transport damage | Visual check, FAT record stands |

Of 5 items on one gate, 2 stood as tested, one was repeated in shortened form, one in full, and one was tried for the first time on site. “The size check was repeated” loses that distinction.

## Deciding on a retest

| Situation | Decision |
|---|---|
| Same condition, detailed evidence | FAT record stands, visual check in the SAT |
| Condition changed, limited effect | Only the affected measurement, fewer trials |
| Condition changed, directly affects the result | Full repeat with the factory number of trials |
| Not tested at the factory, or simulated | First test in the SAT, with real equipment |
| FAT record does not state the condition | Treated as no evidence, test repeated |

Do not decide on fewer trials alone. Write down the reason and have the manufacturer and the client’s representative approve it; if the contract states a number, that number applies.

## What goes in the SAT file

- The FAT report, with serial number and software version,
- A list of parts and settings changed after shipment,
- The 4-column table above, one row per requirement,
- Raw results of the repeated tests, failed trials included,
- Open items and their numbers in the [snag list](/en/templates/snag-list).

This file is part of the evidence required for provisional acceptance. For the committee, the certificate and the final account, see [final account and acceptance](/en/posts/final-account-and-acceptance). How to log waiting time during a test is covered in the [downtime record](/en/posts/asrs-test-downtime-record) example.

## Frequently asked questions

**Does a software update mean repeating every test?**
No. Check the release note for the functions that changed and repeat the tests that use them. If there is no note, ask the manufacturer for one; the scope cannot be narrowed for a version whose changes are unknown.

**Is an SAT enough if no FAT was done?**
It can be, but it takes longer and defects are corrected on site. A part replaced in a day at the factory can turn into a wait for shipment. Allow for that time in the SAT plan.

**Who closes an item that failed on site?**
The company that made the repair reports it as “rectified”; the authorised person who watched the retest signs it off. Keep the 2 steps separate in the list.
