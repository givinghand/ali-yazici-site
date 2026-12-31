---
title: "Electrical, sensor and safety parts, and the software handshake"
seo: "AS/RS electrical and safety parts"
description: "Earthing, busbar, collector, sensor, PLC, limit switch, safety catch, buffer and cabinet in photos."
answer: "The machine draws power from a busbar, moves by sensors and PLC, and safety devices stop uncontrolled motion. Messages between WCS and PLC are confirmed with a unique task number."
date: 2026-12-31
tags: [AS/RS, electrical, sensors, safety, PLC]
---

Some faults start not in the mechanics but in a loose terminal or a lost message.

<aside class="anlati" aria-label="Short example">
<p>On the phone you do not count the address as given until the other side says OK.</p>
</aside>

## Power line

**Cables and earthing:** Power lines run with braided bonding straps; earth continuity is measured.

<div data-foto="kablo-ve-topraklama-baglantisi" data-alt="Cables and earthing"></div>

**Power busbar:** Feeds a moving machine without trailing cables.

<div data-foto="enerji-barasi-akim-alici" data-alt="Power busbar"></div>

**Busbar joints:** Joints and feed points get a thermal check at service.

<div data-foto="koridor-bakir-baralari" data-alt="Busbar joints"></div>

**Current collector:** Carbon brushes press on the bar; worn brushes cause arcing and stops.

<div data-foto="akim-toplayici-fircalar" data-alt="Current collector"></div>

## Control, safety

**Sensor:** Reports arrival and position of the load; heated types are chosen for cold stores.

<div data-foto="fotosel-sensor-konveyor" data-alt="Sensor"></div>

**PLC and I/O:** Collects sensor signals and commands motors; leave spare space in the cabinet.

<div data-foto="plc-giris-cikis-modulu" data-alt="PLC and I/O"></div>

**Limit switch:** Cuts motion mechanically if the carriage leaves its allowed range.

<div data-foto="sinir-anahtari-direk" data-alt="Limit switch"></div>

**Safety catch:** A spring closes it to hold the carriage if the rope or chain goes slack.

<div data-foto="yayli-emniyet-mandali" data-alt="Safety catch"></div>

**Rail end buffer:** Absorbs the impact energy of a car that fails to stop.

<div data-foto="ray-sonu-tamponu" data-alt="Rail end buffer"></div>

## Data trust

**Cabinet and screen:** The operator reads faults on screen; the OT network is firewalled and UPS-fed.

<div data-foto="pano-ve-operator-ekrani" data-alt="Cabinet and screen"></div>

The sending system issues no new task without acknowledgement; a message received twice is not executed twice; a ghost pallet shown in the wrong place is cleared by a count.

Next: [abbreviations](/en/posts/automated-warehouse-abbreviations), [maintenance](/en/posts/automated-warehouse-maintenance).

## Frequently asked questions

**Does an ERP outage stop the warehouse?**
The WMS should run from its own queue for a set time; test backup and restore.

**What safety level?**
Set by risk assessment; EN ISO 13849 PLd is a common target.
