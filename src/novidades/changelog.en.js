const hV = `# Changelog

English version of CHANGELOG.md, shown in the game ("News" button, one tab per release) when it is set to English.
Same sections as the Spanish file: «Unreleased» is the draft for the next block and players don't see it; when the
block goes live it is renamed to its version and date (\`## Beta 0.2 — November 20, 2026\`; 1.0 is kept for leaving beta).
Since Beta 0.2 every item starts with its tag: \`[New]\`, \`[Change]\`, \`[Improvement]\` or \`[Fix]\` (shown as a coloured badge).

## 1.0 «The Last Ride» — December 1, 2026

### Event

- [New] Ms008's Challenge: talk to Ms008 in the middle of the Prontera square. First, 45 seconds of Porings with elite Porings that drop 1 z chests; at the 1-minute mark every MVP and boss in the game appears at once, spread across the map, and they come for you. No time limit or difficulty, solo or in a party, with level-ups right away or saved up.
- [New] If every boss falls, each player gets a Baphomet Card [Prize] from the Mail Carrier (one per account). The Challenge gives no loot and no character EXP.

## Beta 0.9.1 — November 30, 2026

### Tier 3: Geffen
- [Change] Tier 3 gear: fewer daggers, maces and one-handed swords (Gladius, Dirk, Flail, Rapier, Mace, Stiletto and Chain are gone). In their place, with the same odds: Two-Handed Sword, Tjungkuletti, Guisarme, Eagle Eyes, Glove and Gangster Mask.
- [Change] Every piece that drops in tier 3 stages comes with its ★.
- [Change] The Goblin King (also the one in the Throne) is now Wind and medium size, and two of the regular goblins swap elements (Poison and Earth), as in RO. The stage sheet shows the element without a level.
- [Change] The Goblin Steamrider card now drops from the regular Goblin Steamrider in the Goblin Camp (the boss no longer showed up in any stage).
- [Improvement] Shamanistic Totem and Shamanistic Caster: they get a lilac mini-boss bar under their feet and no longer spawn on top of mounds you can't climb. Pulls (Shield Bash, whirlwinds) no longer move them and they no longer respawn near you.
- [Fix] Goblin Throne: after beating the Goblin King the final screen always shows; "To be continued..." sits on top only as a notice (closing it with Esc or a gamepad left the run stuck).
- [Fix] Goblin Throne: when resuming a saved run or when the group host changes, waves keep coming and the Goblin King resumes his descents where he was.
- [Fix] Goblin Throne: in a group, the Goblin King is untouchable on his throne for teammates too, and lightning (chain lightning and Deity) no longer damages or jumps to an untouchable boss, including those that burrow underground.

### Pets
- [New] Two tier 3 pets: the green Petite (Geffen Fields and Goblin Throne; +2 AGI and +2 Haste, with its Stellar Hairpin) and the Goblin Leader (Goblin Camp; +5% damage, with its Beautiful Badges). Their eggs drop like the other pets' eggs. The Rune-Midgard Zoo achievement still asks for 24 pets.

### Merchant
- [New] Trade: new Double Prize talent where Efficient Load used to be: double cast affects Vending capsules, so each one can come out twice.
- [Change] Trade: Efficient Load moves right below Double Prize and gives Vending capsules +5% double cast per point (3 points) instead of pickup radius. If you had points in it, they are refunded.
- [Change] Cart Rush cooldown is 8 s (7 s before).

### Classes
- [Change] Damage-taken marks (Provoke, Magnum Flames...) no longer overwrite each other: each skill puts its own, they add up and each one lasts its own time. Before, only the highest counted and the last one to land reset the timer.
- [Change] Thief: with a bow, Envenom shoots a purple poison arrow instead of stabbing, with the same damage, poison and cooldown (each extra target is another arrow).
- [Change] Thief: Shadowstep's Flee (up to 50%) is a separate roll from your Flee: you dodge if either succeeds, 80% at most. It no longer has duration cards. Before, it added to Flee and, chained, could dodge everything.
- [Change] Mage: with a dagger, the infused slash grows with melee reach and gets Reach and Targets cards instead of Area.
- [Fix] Mage: in a group, each player's Frozen Burst only shatters what they kill (two bursts came out of the same monster, or a teammate's kills shattered too).

### Stats and gear
- [Change] Legendaries: basic attack damage rolls like one more skill of the piece (it was a fixed 25%).
- [Change] Jeweler: the basic attack ruby works for any job, including those already crafted (before, only for the crafter's job line, and it said "Not your job").
- [Change] Jeweler: the piercing citrine for Shield Bash and Arrow Repel can no longer be crafted, since they already pierce everyone. The ones you have can be broken for gem dust.

### Improvements
- [Improvement] Minimap: group teammates are marked (grey when down and stuck to the edge when far away), and bosses, Shamanistic Totems and Casters show bigger and above chests and magnets.
- [Improvement] Damage meter: the extra damage taken by provoked monsters shows in the Provoke row.
- [Improvement] Two-handed weapons have a "Two-handed" tag on their item sheet.
- [Improvement] Upgrade cards: the buttons below (Reroll, Banish +, Banish) are smaller and, if they don't fit, wrap to two lines.

### Fixes
- [Fix] Strong knockbacks no longer push monsters off the map or into walls.

## Beta 0.9 — November 29, 2026

Tier 3 is here: Geffen.

### Tier 3: Geffen
- [New] Three tier 3 stages: Geffen Fields, Goblin Camp and Goblin Throne, with their own monsters, gear and a card for every goblin and kobold. They are always played at x1.
- [New] New bosses: Argiope, the kobold trio and the Kobold Leader in the Fields; the Goblin Leader and the Goblin King in the Camp. In the Goblin Throne, the Goblin King comes down from his throne three times and adds a new skill each time.
- [New] Difficulty checks in tier 3 stages: Stronger bosses, Vengeance, Shamanistic Totem and Shamanistic Caster. Each check makes legendaries 25% more likely and asks for more Gearscore (+20% of the stage minimum per check). In a party, the lowest Gearscore in the party counts.
- [New] Relic quality: with all four checks on, 1% of tier 3 gear drops as Relic, above legendary and with two gem slots.
- [New] Jeweler, in the plaza: bosses and mini-bosses in tier 3 stages drop emeralds (one for each player in a group), and tier 3 gear has a jewel socket besides its card slots (Relics have two). At the Jeweler you break jewels into gem dust, craft jewels in five colours (main stat, damage or utility for a skill, damage or defence stats) and socket them. A piece with a jewel becomes bound to your account. Everything is in the wiki, Jewels section.
- [New] Chronicler › Achievements: 16 tier 3 achievements.

### Classes
- [Change] Swordman: with Chained Slashes, Sword Dance uses your melee basic attack range and its +area cards no longer show up. Sword Dance hits with its full power for Knight and Crusader too. The Magnum Break Deity gives a burning weapon: for 5 s after each Magnum Break, basic attacks and your other skills burn. Auto Berserk with a two-handed sword gives +25% range (was +50%). Provoke has a taunt duration card.
- [Change] Archer: the bow damage card also brings speed, Double Strafe has Salvo Storm cards and the Improve Concentration Deity gives +5% crit while it lasts.
- [Change] Mage: Frost Diver gets +target cards (up to +2), Firestorm +10% damage and Napalm Beat +15% area.
- [Change] Acolyte: Holy Smite blesses 8 basic attacks (cap 15), and Fleeting Blessing gives +2% crit per rank with Blessing.
- [Change] Merchant: the Maximize Power splash grows with range and has its own damage card. Meltdown, new: your basic attack melts the enemy for Mammonite, and Mammonite for your basic attack.
- [Change] Thief: Throw Stone fans its stones out, with cards for up to +3 stones and +1 target. With a dagger, the last jump of Wandering Shadow lands where the most enemies are.

### Stats and gear
- [Change] STR, INT and DEX past 50: they keep adding less and less, now with no ceiling.
- [Change] Area, range and speed you bring from outside the run (gear, cards, talents, pet) count in full and don't use up the curve of what you gain in the run.
- [Change] Artifacts: Hugin gives cast speed, Munin adds damage to the next target after piercing and Loki's Nail gives damage after dodging.
- [Change] Gearscore: two-handed weapons count for more, since they don't let you carry a shield.

### Improvements
- [Improvement] Vendor: tier filter (several at once) and a «Select all» button. Inventory: tier filter.
- [Improvement] Playing solo, an «End run» button while you wait for the loot after beating the last boss.
- [Improvement] The run stats window adds up your active buffs (Blessing, Endure, Haste...).
- [Improvement] Soft lightning and a «Rain and lightning» option.
- [Improvement] Chronicler: Banish card improvement (removes one upgrade of a skill for the rest of the run), and more ranks for Reroll deck and Focus.

### Fixes
- [Fix] After playing solo at x2 or x3, your next party, story or tower run starts at x1.
- [Fix] Festival: when White Lady falls, the countdown stops while the rare boss is decided (meteors were falling with no victory).
- [Fix] Party loot: the loot of a run that is still going is no longer lost.

## Beta 0.8.6 — November 27, 2026

### Stages
- [New] Easy mode on every stage: monsters at half HP and half damage, with less loot (fewer epic and legendary items, no boss cards and half the regular monster card rate). Clearing it also unlocks the next stage.
- [New] x2 and x3 speed in Normal mode too: when playing solo you pick it before heading out, in the difficulty window, and it stays the same for the whole run. Loot is divided by it (x2, half; x3, a third), so per real minute you get the same as at x1. In a party and in stories, x1.
- [Change] In a corner or against a wall or the map edge, monsters that would spawn outside the map or behind the wall now spawn on the patch of ground closest to that spot, even right next to you (with a puff of smoke if you can see it). Before, they all came from far away through the only open gap.
- [New] Lantern Festival: monsters now drop Festival gear like in the other stages: 33 of its pieces, spread across the regular monsters and the bosses. Regular monsters also drop their card, at the same rate as in the other stages. In a party, gear and cards are rolled at the end of the run with Need / Greed, like the loot in the other stages; balls are each player's own.
- [Change] Festival balls: they no longer give gear or the cards of regular monsters. Each ball gives a cosmetic from its collection and, very rarely, a boss card: the mini bosses' cards in the Festival Ball, and White Lady's and Evil Snake Lord's in their own balls. The Festival gear you already have does not change.
- [New] Lantern Festival: Easy mode and x1/x2/x3 speed when playing solo. Balls always drop at 100%, not divided by the speed.

### Gear and cards
- [New] Character › Cosmetics: the headgears, weapons and shields that monsters drop are now cosmetics too. They unlock when you get the item and stay even if you sell it; the ones you already have count. The ones you are missing show up locked, with who drops them.
- [New] Legendaries: one in four brings, instead of damage to a skill, +5% basic attack damage per map tier (+5% at tier 1, +10% at tier 2...). It works for any job.
- [Change] Diminishing returns: each chest card and each passive counts on its own, with its own curve, instead of all slowing down together. The number each card shows is what it really gives. Run EXP has a higher ceiling.
- [New] Equipment: «Remove all cards» button on the avatar. After a warning, the cards from everything you wear go back to the album.
- [Fix] Presets: a card you move from one item to another between presets now moves to the preset's item instead of saying you're missing it.
- [Improvement] Reroll deck and Reroll card: you get different cards from the ones you had whenever possible.
- [Change] Chests: with a ranged weapon (bow, rod, gun, huuma, instrument) Potion and Blessing of Reach no longer show up.

### General
- [Change] Basic attack Deity: the streak also builds by itself every 3 s and turns red at stacks 8-10.
- [Improvement] Character select: playtime for each character.
- [Improvement] Run stats: the «Basic attack pierce» row shows the real pierce of your ranged basic attack.

### Bosses
- [Change] Bash hits them at 65% (was 35%). Envenom, Throw Stone and Mammonite, at 65% too.
- [Change] Bow: the extra arrows of the basic attack (all but the first on each target) hit them 25% less.

### Classes
- [Change] Bash: no more stun cards; its damage cards stun from 1% (white) to 5% (legendary) each, up to 40%.
- [Change] Endure: capped at 50%.
- [Change] Shield Bash: no Deity; it deals +40% to the boss it targets.
- [Change] Vending: throws a capsule every 0.5 s at bosses in its circle, even if they don't hit the machine.

## Beta 0.8.5 — November 26, 2026

### Stats
- [Change] STR, INT and DEX count in full towards ATK and MATK up to 50; past that, each point adds less and less.
- [Change] Skill cards, chests and passives give less and less past a threshold.
- [Change] Artifacts: the stats that rolled too high now have their own range per roll.
- [Change] 1st job skills: more damage to make up for the STR, INT, DEX and Artifact changes.

### General
- [New] Basic attack Deity, the same for every weapon and class: attacks in a row build a streak that grants Haste and multiplies damage (+5% per attack, up to ×1.5 at 10, plus 1% more per attack for each rank). The streak shows in the buff bar with its counter.
- [Change] Melee basic attack: the cone's main target takes +60% damage, and cards give at most +3 targets (was +4).
- [Change] Talents: 30 1st job talents also give you their skill at the start of the run.
- [Change] If your talents no longer fit in the tree, they are placed again point by point under the current rules instead of all being refunded.
- [Improvement] The skill Deity can always be picked by hand, also with "Auto skills" or "Auto chests".
- [Improvement] Chest and passive cards show what you have and what it becomes, like skill upgrades. The % on upgrade cards only counts the cards from the run.
- [Improvement] When a skill's area cards reach their cap (+200%), the skill marks it.
- [Improvement] Run stats window: names no longer get squashed, and on landscape mobile it uses two columns.
- [Improvement] Preset Kafra: presets can be renamed with the pencil next to the name.

### Bosses
- [Change] The Archer line's basic attack hits them at 65%, like the Swordsman's.

### Classes
- [Change] Swordsman: the two-handed basic attack goes from +125% to +91.5%. The first Weapons column is now Tempered Edge → Deep Cut → Sword Mastery.
- [Change] Knight and Crusader: their skills use ×0.8 of the power from ATK; the basic attack is unchanged.
- [Change] Sword Dance: repeated pulses on the same enemy hit at 80%.
- [Change] Shield Bash: repeated shields hit at 25% and it reaches at most 3 targets. Magnum Break: its Deity does +15%, and the Infernal Magnum burn lasts 5 s instead of 10, with the same total damage.
- [Change] Bastion (Endure Deity): the burst grows with area (1.5 m base) and returns twice what it absorbed.
- [Change] Archer: the bow basic attack does +20% and Double Strafe −15%.
- [Change] Acolyte: Holy Light does +15% (Judex too), and Judex now also appears on Divine Judgment columns.
- [Change] Merchant: Vending reworked. The machine pulls 40 monsters by default (its cards add +5 to +15) and keeps refilling with those that enter its circle. The burst hits in full up to a third of the circle and drops to 50% at the edge; with the Deity you can see its area. Capsules hit at 30% (25% on bosses).
- [Change] Merchant and Thief: reworked Deities (60% and 30% bounces, Unhealed Wound and Greater Fan). Cart Termination gives +50% cart speed instead of +20% area.

## Beta 0.8.4 — November 25, 2026

### Prontera
- [New] Preset Kafra: 3 slots per character to save and load stats, talents, gear with cards, cosmetics, dye and pet all at once. When loading, it tells you anything that can no longer be equipped.

### General
- [Change] Skill area: the skill's own area (talents, cards, Deity) and the global one add up on a single curve, like Celerity, and the radius never goes past ×3.
- [Fix] Level 20 Deity: with "Auto skills" or "Auto chests" it no longer stays unpicked; it goes to the skill with the most upgrades.
- [Fix] Level 20 Deity: the "!" on the slot can always be tapped while the Deity is missing, on mobile too.
- [Improvement] Gear comparison: it only shows what you gain and what you lose between the two pieces.
- [Improvement] Healing numbers are light green and bigger.

### Bosses
- [Change] Mini-bosses and MVPs resist more: the 50% group goes to 35%, the 60% group to 40% and Holy Light to 65%. Pulse areas reach them at 40%, basic attacks of the Swordsman line at 65% (with Wandering Shadow, 20%) and every poison at 65%. The table is in the wiki.

### Classes
- [Change] Mage: Fire Bolt, Cold Bolt and Lightning Bolt have less range (380 px; 520 when searching farther).
- [Change] Fire Arrow: the burn goes from 150% to 200% of the hit. Contagion (Deity): an enemy killed by Fire Arrow explodes in 1 m for 15% of its max HP (+5% per level) and sets everything it reaches on fire.
- [Change] Merchant: Master Merchant reworked. Vending capsules deal +50% damage and mark for 10 s; a marked enemy that dies drops extra zeny.

### Stages
- [Change] In a corner or against an edge, if most of the area where monsters spawn falls outside the map, they spawn where they fit: also behind you and, if needed, closer (up to 4 m).

## Beta 0.8.3 — November 25, 2026

### General
- [Fix] Resumed stage run: a save from before Beta 0.8.2 no longer brings a skill Deity in the Artifacts slot.
- [Improvement] Level-up cards: the same sentence as always, now with what you already have and what it becomes ("+30% → +50% damage").

### Party
- [Fix] Chests: if the host doesn't open one a party member touched, it's requested again shortly instead of staying unopened.
- [Fix] A chest opened by the party no longer takes away the card you're choosing: it shows up when you're done.

### Stages
- [Change] Payon Cave with fewer daggers: Sohee drops the Stiletto [4] and Poporing the Main Gauche.

## Beta 0.8.2 — November 24, 2026

### General
- [Change] Deity: they no longer come from chests. When you reach Lv 20 you pick the Deity of one of your skills (any you carry) and it goes up a rank every 10 levels (Lv 30, 40, 50…), with no cap. It has its own slot in the item list, locked until Lv 20. With “Auto skills” the choice isn’t skipped: the slot shows “!” and you pick it when you press it. Nothing changes in the Endless Tower.
- [Change] The old stat Deity (Brisingamen, Mjolnir, Valkyrie Armor…) are now called Artifacts. They still come from chests, in their slot.
- [Change] Chronicler: the “Shifting Deity” perk is removed, since it no longer made sense. If you had it, you get its points back.
- [Change] Bosses: the 5% max HP cap per cast is gone. Instead, mini bosses and MVPs resist part of the damage from some skills: half from Bash, Double Strafe, Holy Smite, Ruwach, Envenom, Throw Stone, Mammonite, Heel Drop, Triple Action and Tracking; 40% from Fire Bolt, Cold Bolt, Lightning Bolt, Soul Strike and Sight, and 20% from Holy Light. The list is in the wiki.
- [Change] Bash Deity: no bleed; gives +1 target and another every 3 ranks (outside the card cap).
- [Change] Mammonite Deity: no Stroke of Fortune; gives +1 target and another every 3 ranks.
- [Change] Sword Dance Deity: the charged weapon deals 60% extra lightning damage (+5% per rank).
- [Change] Shield Bash Deity: throws all its shields at once in a circle around you, evenly spread and without aiming (shields per target); +10% damage per rank and no holy trail.
- [Change] Endure Deity: when the Bastion bursts it also casts a free Demoralizing Shout and Provoke.
- [Change] Fire Bolt Deity (Embers): each cast raises your burn damage by 1% for 4 s, stacking up to 20%. Replaces the fireball.
- [Change] Cold Bolt Deity (Deep Chill): each hit has a 20% chance (+10% per rank) to strike as Deep Freeze at 100%, double damage, even if the enemy isn’t frozen. Replaces Built-up Frost.
- [Change] Sharp Shooting (Double Strafe Deity): the straight arrow always deals 60% of an arrow’s damage; against bosses, without the extra crit.
- [Change] Fire Arrow Deity: Contagion ignites at most 2 enemies per burst.
- [Change] Decrease AGI Deity: with Silentium, slowed enemies also take 15% more damage.
- [Change] Sand Attack Deity: the Sandstorm also slows by 50% for 3 s.
- [Change] Shadowstep Deity: the shadow wave no longer deals damage; it still stuns.
- [Change] Caltrops Deity: +50% area and those who step on them bleed 22% of the hit.
- [Change] Artifacts of Avarice and Wisdom: besides zeny or EXP, they give 4–12% discovery per roll, depending on quality.
- [Change] Reworked Artifacts (per roll, depending on quality): Memory (Munin), 3–5 DEX and 1–3% pierce chance (at the 75% pierce cap it keeps adding DEX); Thought (Hugin), 3–5 INT and 3–5 cast speed; Might (Megingjord), 3–5 STR and 3–5% double cast; Bulwark (Valkyrie Armor), 1 armor and 5–10% max HP; Life (Odin’s Blessing), 2–6 HP every 5 s and 5–10% max HP.
- [Change] Bow attack: more than double the damage per arrow (13 → 30). Since it scales with the square root of ATK it hit half as hard as a dagger or sword. It goes up the same for Archer, Hunter, Bard/Dancer and any Thief or Rogue carrying a bow.
- [Change] Thief with a bow: their projectiles have a 20% base chance to pierce, like the Archer’s.
- [Improvement] Acolyte: the orbs Holy Smite adds spin in the same circle as your Ruwach, between its orbs, instead of in a separate circle.
- [Change] Fan of Knives, Sword Dance and Arrow Shower: the cap on fans, pulses and volleys (3, 4 and 5) now only limits what cards give. What the tower, talents, the Deity or Crazy Uproar add goes on top and is no longer lost once you hit the cap. Arrow Shower still can't go past 5 volleys from levels.

### Gear and cards

- [Change] Cards: normal monster cards go back to what they gave before Beta 0.8 (for example, Wolf +3% damage and +2% crit, Kobold +5% crit and Goblin +8% damage), with their usual effects. Cards you already own update on their own.

### Stages
- [Change] Hugging a wall, the map edge or a corner no longer leaves sides without monsters: the ones that would come from there now come along the wall, and they keep coming just as often.

### Mage
- [Change] Cold Bolt: slow and freeze chance upgrades no longer show up. It always slows for 1.7 s and only freezes with the Freeze talent.
- [Change] Sight: the flames orbit close to you and area no longer pushes them away: it now makes the wave reach farther. The wave goes out and back at a steady speed and stays at its farthest point for a moment.

### Thief
- [Change] Sand Attack: more damage (14 → 18) and more reach (150 → 180).
- [Change] Envenom: its poison deals 10% more damage.
- [Change] Poison Bomb: 10% more poison in total, dealt over 4.5 s instead of 6. Toxic Cloud (its Deity) poisons 10% more.
- [Change] Assassin: Enchant Poison, Venom Dust and Venom Knife poison 10% more.

### Archer
- [Change] Arrow Shower: each volley hits for 90% of the previous one (was 80%).
- [Change] Arrow Rain: 15% more damage.

### Merchant
- [Change] Cart Revolution: cooldown from 11 to 9 s and 50% more area.
- [Change] Zeny Rain: 10% more damage and 15% more area.
- [Change] Cart Rush: double damage, wider, reaches farther and its cooldown drops from 9 to 7 s. You are immune to damage while charging and, when you stop, you stun enemies within 3 m for 1 s.
- [Change] Run Down (talent): instead of stunning, Cart Rush has a 20% chance per rank to cast Cart Revolution when it stops, with its upgrades if you have it. It still reaches farther.
- [Change] Vending: 25% more damage, stays for 3.5 s instead of 2 and its cooldown drops from 16 to 13 s. The final burst reaches the circle you see, which is 15% bigger and grows with area.
- [Change] Enlarge Weight Limit: when it triggers it heals 20% of your max HP and only slows you by 25% (was 80%).

## Beta 0.8.1 — November 23, 2026

### General
- [Change] In every stage, all monsters have 5% less HP, bosses and MVPs included. The Endless Tower is unchanged.

### Lantern Festival
- [Change] Festival monsters have less HP: 25% less halfway through a run and 30% less at the end. They hit just as hard and the bosses are unchanged.

### Gear and cards
- [Change] Mini boss and MVP cards give the same as before Beta 0.8 again: they no longer go down with the tier.
- [Improvement] Equipment: a «Remove cards» button takes every card out of a piece at once; they go back to the album. In the card socket window, «Remove all» does the same.

## Beta 0.8 — November 23, 2026

Class balance patch: almost every skill changes, 2nd jobs hit 25% harder than their 1st job, and elemental damage and card tiers arrive.

### General
- [Change] 2nd jobs: ATK and MATK give skills less power. The 2nd job uses the same curve as the 1st and hits 25% harder than its 1st job with the same stats, basic attacks included (before, a steeper curve, at least ×1.5). 1st jobs do not change.
- [New] Elemental damage: each skill's element counts against the monster's. Against its weakness it deals x1.5 (Water > Fire > Earth > Wind > Water; Holy > Shadow and Undead; Ghost > Ghost) and against its own element x0.75; neutral works as always. The damage number shows orange when effective and grey when resisted, and each monster's tooltip in the stage selector says what it is weak to and what it resists.
- [Change] Holy skills (Acolyte, Priest and Crusader) and Soul Strike no longer deal x2 to undead: the element counts now (holy: x1.5 to undead and shadow; Soul Strike: x1.5 to ghosts). Aspersio stays the same.
- [Change] Bosses: each cast of a skill takes at most 5% of their health, adding up everything that cast does (pulses, every stone or knife, its zones, double casts, bleeds, poisons and burns). Basic attacks have no cap.
- [Change] Every skill gets at most +4 targets from in-run cards, and skills with pulses or volleys (Arrow Shower, Arrow Rain, Zeny Rain, Thunderstorm…) at most +4 pulses; where that is their main upgrade, one at a time and on a white card. Talents, Deity, gear and Endless Tower upgrades add on top.
- [Change] The caps on Stroke of Fortune (Mammonite: only from the Mammonite hit and on 4 monsters at most), the Arrow Repel Vortex (8 at most) and Oratio (Signum Crucis: 3 per burst, each at 30% of the previous one) always apply, not only with a 2nd job.
- [Fix] Oratio, Stroke of Fortune, Ambush, the holy wave, Duple Light, Throw Stone's shards and bounce, the 2nd job finisher Zone and the Ghost Trail added your damage, crit and marks again on a hit that already had them. Now they share that hit's damage as is.
- [Change] Cards: they now have a tier, the one of the stage where their monster drops. What each card gives comes from a base that grows with the tier; with two effects, each gives a bit less. Almost all go down: for example, Wolf gives +2.4% damage and +0.9% crit, and Kobold +2.3% crit. Mini and MVP cards do not change. Some that repeated an effect give a different one: Mandragora, Familiar and Poison Spore, poison, burn and bleed damage; Hydra, penetration; Skeleton Archer, crit and crit damage; Drainliar, damage at low health; Rocker and Baby Desert Wolf, cast speed; Horong, double cast; Roda Frog, regeneration while standing still; Condor, discovery. The cards you already have change on their own.

### Swordsman
- [Change] Bash deals 39% less damage. Crushing Bash no longer gives +30% damage and enemies around the target take 35% of the hit (before 60%).
- [New] Bash has its own Deity (it no longer has the generic Deity splash): on top of +damage and bleeding, each enemy it hits gives you 0.5 s of 10% less damage taken (those from the same Bash add up).
- [Change] Berserk gives +20% damage (before +40%) and its bleed healing is capped at 10% of max health per second. Bloodlust bleeds 15% of the hit per rank (before 30%).
- [Change] With Infernal Magnum, Magnum Break deals 35% of its damage on hit (before 15%); the burn stays the same. When cast, Magnum Break briefly marks the area it covers on the ground.
- [Change] Sword Dance deals 35% less damage and reaches 4 pulses at most.
- [Change] Increase HP Recovery heals 1% of your max health per second for 10 s and can only be cast below 80% health. Its cards raise that healing (from 0.1% to 0.5% depending on quality) or its duration.
- [Change] Shield Bash is twice as big and hits twice as wide, with more impact: the screen shakes and a wave bursts on the ground when you cast it, each hit pushes more than twice as far and it slams the ground at the end. With several shields you see them all (up to 6, 3 on mobile) and its Deity trail is drawn once with the width of all of them. At most 2 +shield cards per run; +targets still go up to 4.

### Mage
- [Change] Fire Bolt, Cold Bolt and Lightning Bolt deal 44% less damage, add one more bolt on each target every 4 upgrades (before with each one) and no longer get damage cards. Each «+target» on bolts and Soul Strike counts as 1 (before double). All three aim the same way: at random among the enemies in range, without stacking on the same ones. With Lingering Frost, bolts deal 40% less damage.
- [Change] Fire Bolt Deity: Fire Ball splashes 15% (+1% per level; before 30% +2%). Lightning Bolt Deity: each Chain Lightning jump deals 25% (+2% per level; before 50% +3%).
- [Change] Thunderstorm deals 64% more damage. Lord of Vermilion (its Deity) deals 15% (+1% per level) of a pulse's damage for each pulse of the storm (before, 1.5 times a single pulse).
- [Fix] Lord of Vermilion rolls blindness for each monster it hits; before it rolled once per cast and almost never blinded.
- [Change] Napalm Beat deals 25% more damage, has 35% more area and leaves a ghostly echo just after each hit that stuns those in the zone for 0.8 s (except bosses).
- [Change] Fire Wall deals 25% more damage, its flames are 50% bigger and monsters inside move 25% slower. Each +flame card gives 2 flames, one at each end of the wall, up to 4 cards per run. Its Deity changes: the wall slowly spins around its center while it lasts (45° per second); before, Fire Pillar made each flame burst when it went out.
- [Change] Sight reworked: its flames circle you for 10 s (was 8), 25% farther out and 50% faster, are twice as big and every 3 s shoot out to mid range and come back, burning everything they cross. It has a 20 s cooldown (was 14) that starts when you cast it. It deals 50% more damage, can get +flame cards (up to 4) and no longer gets duration cards. Sightrasher, its Deity: every 2 s, each flame releases a 1.5 m fire pulse with 35% of its damage; with Combustion, it also burns.
- [Change] Combustion burns 22.5% of the hit per rank (before 10%).
- [Change] Ice branch rework. Deep Freeze moves to Ice Rain's spot (row 5, same points): 5 ranks of +20% damage of your ice spells against frozen or chilled enemies (slowed by an ice spell, bosses too). Ice Rain is gone. The final talent is Frozen Burst: when a frozen enemy dies, it bursts and deals 10% of its max health to those within 1.5 m (grows with area).
- [Change] The Frost Diver Deity changes: when it freezes its main target, it casts a free Cold Bolt on it (yours, with its upgrades; if you don't have it, a level 1 one).
- [Fix] Stone Curse's petrification no longer shortens a longer freeze: now it only extends it.
- [Fix] When resuming a run with Lingering Frost, Fire Bolt and Lightning Bolt stay Cold Bolt, each with its own element.
- [Improvement] The bolts' details show everything they get from the Conduits and from Lingering Frost.

### Acolyte
- [Change] Ruwach reworked: its orbs no longer burst; they circle you for 10 s like a shield, at 100 px (was 84), 25% bigger and 67% faster, and damage and push back whatever they touch. It has a 20 s cooldown that starts when you cast it (10 s on and 10 s off; less with Haste). In-run upgrades give more orbs (up to 4 cards), more area and more spin; it no longer gets duration cards. Swift Orbs: the orbs spin 15% faster (before it reduced the cooldown).
- [Change] Adoramus, the Ruwach Deity, blinds and heals with each touch: 0.2% of your max health per enemy the orbs touch, at most 1% per second, without depending on MATK.
- [Change] The final Retribution talent becomes «Sentinel Orbs» (before Light Strike): you start with Holy Smite and each enemy it hits adds an orb that circles you in its own ring for 6 s (at most 4 at a time) and hits 50% harder than a Ruwach orb. You don't need to carry Ruwach.
- [Change] Holy Smite deals 15% more damage, and the holy wave of blessed basic attacks deals 75% of the hit to those around (before 60%).
- [Change] Basic attacks with a mace, knuckles or book deal 25% more damage and reach 25% farther (Priest and Monk too). Holy Rhythm also gives +6% basic attack damage per rank.
- [Change] Holy Light: those around the target take 35% of the hit (before 60%); the main hit stays about the same. Divine Judgment columns also splash 35%, the main one hits 14% less and they now always drop 2, whether or not you carry Holy Light. Judex goes down with Holy Light.
- [Change] Weaker Holy Light talents: Blinding Light gives +4% damage per rank (before +6%), Lex Aeterna +5% to marked enemies per rank (before +8%) and Double Light has 1 rank (before 2). If you had 2 ranks in Double Light, you get a free point back.
- [Change] Signum Crucis no longer deals x3 to undead: like Holy Light, it deals x1.5 to undead and shadow for being holy.
- [Change] Purification has 2 ranks (before 3), still gives 10% per rank and now also works for your basic attacks against slowed enemies.
- [Change] Decrease AGI takes 1.5 s to cast (before 5 s); DEX still shortens it.
- [Change] Aqua Benedicta pools no longer stack their healing: standing on several at once (from Fountain of Life), only one heals you per second. Damage to enemies stays the same.

### Thief
- [Change] INT raises poison: each allocated INT point gives +2% to the poison of physical skills (Envenom, Poison Bomb, Venom Dust, Enchant Poison, Venom Knife...), which still comes from their damage and your ATK; INT from gear does not count. With no points in INT, nothing changes.
- [Change] Fan of Knives: each fan deals 25% less damage, it throws at most 3 fans counting cards, talents, Deity and Endless Tower upgrades, and each fan hits 20% less than the previous one. Only the first fan pushes. Also when leaving Hiding.
- [Change] Envenom deals 15% more damage, on the hit and the poison.
- [Change] Throw Stone deals 35% more base damage. Accurate Stone gives +30% damage per rank (before +75%) and its shards take 20% of the hit per rank (before 30%): with its talents, the stone hits 14% less overall.
- [Change] Wandering Shadow no longer fires basic attacks at 1000%, 1500% and 2000% on its jumps: each jump leaves a Caltrops circle where you land, even without the skill. After the last jump, your basic attacks deal 600% for 2 s (before 2000% for 3 s).
- [Change] Caltrops: the caltrops drop in a circle instead of a line, the circle is 20% bigger at base and grows as a whole with area cards. Its Deity causes bleeding instead of poison, with the same damage per second.
- [Change] Caltrops no longer gets +caltrop cards; its cards are damage, area, cooldown and duration.
- [Change] Venom Splasher jumps on death: when a poisoned enemy dies, its poisons move to another non-poisoned enemy within 2 m, with the same strength and full duration.
- [Improvement] Poison Bomb shows how far it reaches when it bursts, with a thin ring opening from the center.
- [Change] Ambush (Rogue): your crits splash only the 2 enemies closest to the target (within 2 m), with 30% of the hit.

### Archer
- [Change] Arrow Shower fires at most 5 volleys counting everything (cards, talents and tower upgrades; before up to 10) and each one hits 20% less than the previous one. Area upgrades lengthen it less and less.
- [Change] Gale (Arrow Shower Deity): each volley releases a wind echo that reaches 15% farther, deals 20% of that volley's damage (+2% per refine) and slows for 1.5 s. Before, the last volley left a 3 s wind current that hit 10 times.
- [Change] Arrow Repel deals 20% less damage, and if it fires several arrows, only the first one to reach each enemy deals full damage; the others from that shot deal 50%.
- [Change] Basic bow attacks scale with the square root of your attack power, like the other basic attacks (before with the full power). They deal about 3 times less damage.
- [Change] Arcane Shot can take up to 3 +target cards. Each extra target is another shot at another group, with its own pulse.
- [Change] Fire Arrow's Contagion (Deity) bursts with its share of the dying enemy's max health as is, without adding your damage, crit or marks.

### Merchant
- [Change] Zeny Rain stuns each monster only once per cast, with the first pulse that reaches it. Its Deity no longer gives extra pulses; it keeps «Payment in Advance».
- [New] «Rain at Your Feet» talent (Trade, next to Lasting Mark): Zeny Rain falls on you instead of on a group of enemies, with 20% less damage and 15% more area.
- [Change] Mammonite deals 5% less damage. Maximize Power (Blacksmith): Mammonite's splash deals 15% of its damage (before 50%) and reaches 1.5 m from its target (before 3 m).
- [Change] Cart Termination gives +400% damage to Cart Revolution when it hits a single enemy (before +35% always) and still gives +20% area.
- [Change] Vending deals 25% more damage and 10% more for each second the machine stays planted, and its cooldown goes from 18 s to 16 s. The capsules, which used to come from its Deity, always come out. Its Deity is now Clientele: monsters rush twice as fast toward the machine and it pulls them from 50% farther away.
- [Change] Melee basic attacks deal 10% more damage and have +5 Haste. Weapon Research gives +10% basic attack damage per rank (before +6%).

### Endless Tower
- [New] Floor mode, to climb at your own pace. You start on the floor where you stopped, with your Deity and the cards you already had (you can pick them all again before entering), and go on floor by floor as always. If you fall or leave, next time you return to that floor. It gives no score and does not count for the ladder, but each floor cleared gives its tower points and counts for your best floor. «Start over» takes you back to floor 1 with no cards, keeping what you earned.
- [Change] Monsters on floors 1 to 30 have much more health and rise steadily until they meet floor 31 (a normal one has about 3,000 on floor 1, 6,700 on 10, 16,000 on 20 and 40,000 on 30). From floor 31, six times the health instead of triple and 4% more per floor, and MVPs have 20% less health. Minis hit 35% harder.
- [Change] Bosses no longer use the skills that make them untouchable or nearly so: burrowing (Golden Thief Bug, Tarou, Penomena, Spring Rabbit), the Golden Thief Bug's Golden Shell, the Wanderer's Wandering Shadows and the Wooden Golem's Thorny Bark. In stages they stay the same.
- [Change] Guardian upgrades give less per rank: Damage +5% (before +15%) and Critical damage +7.5% (before +25%). Pulses and Targets go up to 3 ranks at most (before 5) and cost 50% more; Pulses no longer affects Fire Wall, Caltrops, Sight or Ruwach.

### Stages
- [Change] Prontera Fields, Payon Forest and Byalan Island have new maps: square, open and without rocks, trees or narrow passes in the way, with the textures and vegetation of their RO maps.
- [Change] All the monsters of each stage spawn from the start of the run, mixed, instead of appearing as it goes on. The run is just as hard: each monster comes with the health, damage and EXP of that moment.
- [Fix] Payon Forest: the Greatest General no longer stands still. It walks slowly and, when you are in range, marks the ground where you stand and a pillar of fire bursts there.

### Runs
- [Improvement] Chests are picked up from as far as EXP: if you have zeny to open them, they fly to you and open on their own when they enter your pickup radius.
- [New] Stats window (button next to the run's items or C key): your base stats, what the run adds and the total.
- [Improvement] «Auto skills» and «Auto chests» are separate, each button with its own.
- [Improvement] When you pick a level card or a chest item by hand, you get 0.5 s without taking damage, with a holy bubble around you.
- [Improvement] Chronicler: Shifting Deity can be turned off once bought. While off, the Deity you choose in the run stays fixed and only its refines show up.
- [Change] Discovery: the Deity of Avarice and the Deity of Wisdom no longer give it; they now give only zeny and only EXP, twice as much as before. Discovery comes from a new Potion of Discovery in chests, as an affix on dropped gear and as its own ★ on the Ph.D Hat, Binoculars, Bunny Band and Formal Suit.

### Lantern Festival
- [Change] With incense, Evil Snake Lord always shows up (was 75% of runs).

### Prontera
- [Improvement] Lobby: «Lobby only» also from inside the lobby and from the queue, freeing your spot.
- [Improvement] Options › Graphics: the FPS cap can also be 120.
- [Improvement] Socketing cards: the list no longer jumps back to the top when you insert, remove or move a card.
- [Improvement] Blacksmith: when you open it, it goes back to the last item you picked.
- [Improvement] Librarian: each skill shows its +target cap from cards.
- [Fix] If loading your account fails when opening the game, it tries again.
- [Improvement] Gear: what each socketed card gives shows on its own line, in purple and with its icon.
- [Fix] Skill details: reach counts the whole hit and crit includes the skill's own.
- [Fix] Group loot: sharing out what a group earned got stuck on empty Endless Tower runs and many earned items did not arrive. It is shared out properly now.
- [Fix] Lantern Festival: the moon bell is no longer hidden when it lands in the lake, and the Stone Shooter's fireball flies 35% slower.

## Beta 0.7.8 — November 20, 2026

### Characters
- [New] Character select: «Rename» button to change a name whenever you want (the old name becomes free for others).
- [New] Character select: «Move» button to move a character to another slot (if the slot is taken, the two swap places). With a mouse you can also drag it; with a gamepad, the D-pad picks the slot, A drops it and B cancels.
- [New] Character select: «Sort» button to order them by class (each 1st job before its 2nd jobs) and, within each class, from highest to lowest level.

## Beta 0.7.7 — November 20, 2026

### Prontera
- [New] Plaza chat: Shift+click one of your items or a card (inventory, shop, trade...) to link it in your message; anyone can open its details. Up to 3 per message. On mobile, «To chat» button in the item's details.
- [New] Plaza chat on desktop: buttons to make it bigger or smaller (four sizes; your choice is remembered).
- [New] Inventory: sort by score, quality, tier or arrival, and a «Only new» checkbox.
- [New] Title screen: «Wiki» button that opens the Librarian's wiki without entering the plaza.
- [New] Librarian: Lantern Festival gear and cards, each with the ball it comes from.
- [Change] 2nd jobs: you pick your specialization with the «Specialize» button on each tree (no longer with the first point) and can reset it in the talent panel.

### Game
- [New] Options › Graphics › Limit FPS: optional 30 or 60 fps cap in the plaza and in runs, to save battery on mobile. Runs play at the same speed.
- [Improvement] The «Auto» button also shows up on chests and picks items without ever taking one that would replace another in the same slot (if they all would, the chest stays open for you to pick).
- [Improvement] In chests, refining cards show how much the item adds and the total (for example «+5% → 25%»).

### Lantern Festival
- [Change] Evil Snake Lord shows up in 20% of runs (was 16%) and 75% with incense (was 50%).
- [Change] Each ball has its own odds: Festival ball, 28% cosmetic, 71% gear (rare 60% / epic 40%) and 1% card; White Lady ball, 35% cosmetic, 63% gear (epic 80% / legendary 20%) and 2% card; Evil Snake Lord ball, 60% cosmetic, 38% legendary gear and 2% card.
- [Change] The Festival collection only counts cosmetics; cards still show up in pulls.

## Beta 0.7.6 — November 19, 2026

### Lantern Festival
- [Change] Evil Snake Lord shows up in more Festival runs: 16% (was 12.5%). With incense, still 50%.
- [Change] Balls give more cosmetics: 29.5% of pulls (was 19.5%). Gear drops to 70% (was 80%) and cards stay at 0.5%.
- [Improvement] Incense in a party: when the leader proposes the Festival, each member can light their incense right in the «Ready?» window, without visiting the Festival Host first.
- [New] 5 seconds into the run (in a party, once everyone is in) you see who used incense.
- [Fix] Festival in a party: members could miss the balls from bosses the party had already killed (mostly White Lady and Snake Lord) if their run time fell behind the leader's: with the game at low fps, on their card screens, or after reconnecting or resuming the run. Now the real time since the run started counts.

### Game
- [New] «Auto» button on level-up: it picks a random card and, for the rest of the run, the next level-ups are picked at random on their own without pausing the game.

### Party
- [Fix] In a party, when the leader leaves and the run passes to someone else, bosses keep spawning on schedule. Before, if the new leader's clock was ahead of the old one's (tab in the background, game at low fps), every boss due in that gap spawned at once.
- [Fix] Party: the magnet now pulls chests to whoever picks it up, not to the leader.

### Trading and friends
- [Fix] Trading on phones and tablets: tapping a piece or a card opens its sheet with everything it gives (name, quality, tier, type, stats, suffixes and cards) and its GS for your job; from there you add or remove it. Before, you could not see anything of what the other player offered.
- [Fix] Friends: with many friends in the list, the affinity line no longer overlaps the next row.

### Accounts
- [Fix] iPhone, iPad and mobile data: if your connection changes IP while you play (for example with iCloud Private Relay or when switching between Wi-Fi and mobile data), you no longer count as another account from that network. Before, you could be locked out with the 10-minute wait even though you were already in.
- [Change] The limit of 3 accounts playing at the same time from the same network and the 10-minute wait between one account and the next are removed for now.
- [Fix] If the plaza turns you away because too many accounts are playing from your network, it now tells you why instead of just going back to the title screen.
- [Fix] Full server queue: switching to another tab (for example to read the talents) no longer makes you lose your place.

### Fixes
- [Fix] Controller: playing only with a gamepad now counts as activity. Before, after 5 minutes the plaza marked you as away even while you were playing.
- [Fix] Inventory: the glow on epic and legendary items no longer makes the Inventory tab stutter.
- [Fix] The weapon selection window no longer goes off screen at 1920x1080 (it couldn't be closed).
- [Fix] Windows 7 and older browsers: level-up cards have their background again and can be read.
- [Fix] Starting a run no longer leaves the previous run's status icons on screen (for example, from the character you had just played).
- [Fix] Legendary shields: for an Archer or Hunter they now come with their skill damage line.
- [Fix] Endless Tower: continuing a saved run no longer leaves the Deity window open on top.
- [Fix] Firefox: double-clicking a character on the character selection screen starts the game again.
- [Fix] Firefox: after changing a setting in Options, ESC closes the window again and WASD moves your character again.
- [Fix] The channel list no longer goes off screen on large monitors.
- [Fix] Stylist: if you already cleared floor 50 of the Endless Tower, the Blood Savage dye unlocks when you open it, without having to visit the Tower Guardian first.

## Beta 0.7.4 — November 18, 2026

### Trading and friends
- [Change] Affinity: playing together in a party until the MVP falls is enough; you no longer both need to hit it.
- [Fix] Affinity with your friends now also goes up when you play the Festival in a party (before, only the other stages counted).

## Beta 0.7.3 — November 17, 2026

### Lantern Festival
- [Change] Evil Snake Lord shows up in more Festival runs: 12.5% (was 7.5%). With incense, 50%.
- [New] Incense: crafted with fragments in the Festival Host's Incense tab (20 from the Festival Ball, 10 from White Lady's or 5 from Evil Snake Lord's). With the checkbox above Play ticked, each Festival run uses one when you enter and Evil Snake Lord shows up in 50% of runs instead of 12.5%; he still appears when White Lady falls. In a party, one person's incense is enough.
- [Change] The Festival gives much less character EXP (and job EXP): a run from Lv 1 leaves you about where the first stage does, instead of jumping twenty levels at once. Levels you already gained there stay.
- [Improvement] In the Festival, a row of trees on the sides shows how far you can go (before, you bumped into an invisible wall in the middle of the grass).
- [Fix] Controller in the Festival Host panel: opening a ball no longer moves the selection to the ✕ (a second A closed the panel); it waits and goes back to «Open». In Collection, the D-pad goes through the cosmetics and cards and shows their tooltip (also on mouse hover).
- [Fix] Festival in a party: if you reconnected or resumed the run, you could miss the balls from bosses the party had already killed, because your run time started over. Now the leader's time counts.

### Trading and friends
- [Change] Fair trades: a trade only goes through if both sides are worth the same, with a 10% difference at most. Each thing is worth 1.7× what the ore merchant pays for it, a piece also counts its socketed cards, and 1 Kafra Point is worth 1. The trade window shows what each side is worth.
- [Change] Gear and cards you get in runs from now on can be traded as long as you never equipped them: equipping a piece binds it to your account (the game warns you first). Accounts 3+ days old, 5 trades a day and up to 5 pieces and 10 card stacks per offer. Party loot, within its hour and to someone from that party, needs no balance.
- [New] Affinity with each friend (0–30): +1 a day when you play together in a party, the MVP dies and both of you hit it. Three days without it cost nothing; after that, −1 a day. Each level removes the balance between you two for one kind of item (common gear 2, uncommon 4, rare 8, normal cards 12, epic 15, mini-boss cards 18, legendary 25, MVP cards 30). Your friend list shows the bar.
- [Change] Kafra Points in two piles: the ones you already had can be spent on everything but not traded; what you earn from now on (sales, mail, trades) goes to the tradable pile. Spending uses the old ones first.
- [Improvement] Gear that can't be traded has a mark in the corner of its slot (crossed-out arrows), in the inventory and in the Gear list.
- [Change] Sell prices: gear is worth more the higher its tier (×1.35 per tier), refining from +5 raises the price of the piece, and cards are priced by monster type (normal 150, mini-boss 3,400, MVP 9,000, also ×1.35 per tier).

### Gear and cards
- [Change] Legendaries: the skill upgrade on a weapon now only rolls skills that go with that weapon in RO. Archer and Hunter skills (Double Strafe, Arrow Shower, Blitz Beat…) only roll on bows; Sonic Blow and Grimtooth, on katars; Pierce, Brandish Spear and Spear Boomerang, on spears; Axe Boomerang and Axe Tornado, on axes; and Arrow Vulcan and Dissonance, on instruments and whips. Shields no longer roll Sonic Blow or Grimtooth (you cannot wear a katar with a shield). If you pick up a legendary weapon that none of your skills go with (an Archer with a dagger), the upgrade is for a skill of another job that can use it. Items you already have do not change.

### Game
- [Change] An account can only be in one run at a time: if you start another one in another tab or on another device, the previous one closes. In a group, if you leave the group's run for another one while your teammates are still playing, or never make it into the stage, you are left out of that group's loot roll.
- [Change] Monsters always spawn at the same distance, at any zoom and on any screen. Before, they spawned closer or farther depending on the zoom and the shape of the screen, and with a low camera some appeared very close. If the camera lets you see where they spawn, they appear with a puff of smoke.
- [New] Librarian › Skills: each skill now shows how many enemies it reaches: the targets it starts with and whether cards and talents add more, or whether it hits every enemy in its area or its path. No skill has a target cap.
- [Improvement] While you wait in the queue with the server full, or while the game window isn't focused (another window in front or next to it), the title screen animates more slowly: it uses less of your graphics card and doesn't slow down videos in other windows.
- [Improvement] Short phones in portrait (iPhone SE, the outer screen of a foldable): the level-up cards are shorter and fit without scrolling.

### Languages
- [New] Japanese (日本語) in Options › Language and in the title screen selector: game texts, the Librarian and jRO names for skills, monsters and items. If your browser is set to Japanese, the game starts in it. News are shown in English. Plus a 日本語 chat channel, like the 中文 one: what is written in Japanese in General or Trade goes there (turn it on in Options › Language).
- [Fix] Languages: in Chinese, many skill and talent names were shown in English or Latin (Vulture's Eye, Signum Crucis, Angelus, Esma, Kaupe, Lex Aeterna, Desperado, the Ninja ones…); now they are in Chinese, matching their descriptions. Some Knight and Mage talent descriptions were shown in Spanish with the game in Chinese or Portuguese, and «shurikenes» now reads «shurikens».
- [Improvement] In Chinese, monsters (bosses and MVPs too), items and cards now show their Chinese names from twRO, and bolts are called 投射物 in every description, as on the cards.

### Fixes
- [Fix] Ranged basic attacks with an even number of projectiles (for example, with +1 projectile): the two middle arrows now go to the target. Before, they spread to the sides and flew past a far monster without hitting it.
- [Fix] Zeny Rain Deity in a party: Payment in Advance (zeny when marked enemies die and a faster Mammonite) also works when the Merchant isn't the party leader. Before, it only worked for the leader.
- [Fix] Big Ribbon, Sweet Gent and Diver Goggles now show on your character's head (they were not drawn before).
- [Fix] Stylist: if you cleared floor 50 of the Endless Tower and the Blood Savage dye was still locked, opening the tower panel (Tower Guardian) now unlocks it for your account.
- [Fix] With a narrow game window (for example at half screen), maintenance notices move below the minimap and show at their normal width, instead of a long narrow column in the middle of the run.
- [Fix] Phone and tablet: when you come back from minimizing the game or from split screen, the screen fits its size again. Before, it could keep the old size and part of the screen didn't respond to touch.
- [Fix] Controller: trading (B cancels it), the profile portrait, News, the legal notice and the security questions now work with it; before, it moved the window behind them. In a run, Y opens your saved Level-ups. In windows with nothing to press (Pet Keeper, Chronicler…), ↑/↓ scrolls the list.

## Beta 0.7.2 — November 16, 2026

### Lantern Festival
- [Change] More health in the Festival: monsters start the same but gain health sooner and end with ×2.5 more; bosses have ×1.75 health, and White Lady and Evil Snake Lord ×1.25.
- [Change] Festival monsters are faster: Leaf Cat 135, The Paper and Kapha 130, Chung E 120 and Iron Fist 100.
- [Fix] Legendaries from the Festival gacha come with their «+% damage» to a skill, like every other legendary. The ones you already have get it too (a Mail Carrier letter lets you know).
- [Fix] If a Festival run takes longer than usual (pauses, game in the background), the balls from the bosses you kill near the end now count when it ends. Before, it only kept the ones up to its last update to the server.

## Beta 0.7.1 — November 15, 2026

### Lantern Festival
- [Fix] In a party, everyone claims their own balls at the end of the run, as in solo. Before, the claim failed and the balls ended up in a Mail Carrier letter that arrived empty.
- [Change] If a Festival run can't be claimed (game closed, connection lost), its balls go into your account within a few minutes, with no Mail Carrier, and «Your last run» shows you which ones when you log back in.

### Classes
- [Fix] 2nd jobs: they hit as they did before Beta 0.7. A damage adjustment that wasn't due yet slipped in with it; the most noticeable was on the Knight's and Crusader's basic attack.

### Runs
- [Improvement] The Magnet also pulls chests: they fly to you and open when they arrive if you have the zeny.
- [Improvement] In a party, what you type in the chat also shows up in a bubble above whoever says it.
- [Fix] The Level-ups button can be tapped (phone and tablet) and clicked; before, it only answered to the B key.

## Beta 0.7 — November 15, 2026

### Loot
- [Change] Loot: what a monster drops falls on the ground again as the piece, with its quality, or the card, and you pick it up by getting close from much farther away (250% more radius) without the run pausing; it tells you what it is when you pick it up. What you do not pick up is still yours. Nothing goes through the Mail Carrier anymore: if a run cannot be claimed when it ends, its loot goes into your account when you come back in and «Your last run» shows it. In a group, everyone picks up their own and it is shared out at the end as always.

### Lantern Festival
- [New] Lantern Festival: a seasonal stage: a big festive plaza in Louyang with its market, lanterns and gardens a shallow canal around it and a round one by the statue, both of which you can wade across, open to everyone until the Christmas season. It has day and night, fog and rain like the Prontera fields, and the lanterns light up at nightfall. It starts like Payon Cave and gets up to three times harder by the end. Five bosses (Dancing Dragon, Live Peach Tree, Wanderer, Wooden Golem and the Rice Cake Boy and Spring Rabbit duo) and White Lady as the MVP. In some runs, Evil Snake Lord shows up at the end.
- [New] The Festival drops no gear, cards or eggs: each boss drops a gacha ball. The five bosses drop the Festival Ball; White Lady and Evil Snake Lord drop their own.
- [New] The Festival Host, in the plaza: from her panel you enter the Festival, open your balls (one at a time or 9 at once) and see your collection. Each ball gives a cosmetic from its collection (31 for the Festival Ball, 9 for White Lady and 9 for Evil Snake Lord) or a piece of gear, and very rarely one of the 11 new cards of the Festival monsters. Gear is white, green or blue from the Festival Ball, purple from White Lady and legendary from Evil Snake Lord. A duplicate cosmetic shatters on the reel and leaves a fragment of its ball, an inventory material with no cap used to craft incense. Gear can repeat. Gacha gear is bound to your account.
- [New] The gear from the balls is the Festival's own and drops nowhere else: 50 tier 2 pieces. Some share the name of pieces you already know but with a different ★ (a Katana against bosses, a Wooden Mail with regeneration…); others are new and oriental-themed: Red Lotus Sword, Dragon Slayer, Dragon Wing, Yin Yang Talisman, Rice Dumpling Hat… You only get pieces your character can wear, and their tooltip shows the «Festival» tag.
- [New] All seven Festival bosses have their own skills, built around moving and reading the ground, and they are bigger. Dancing Dragon dances a zigzag there and back and fills the plaza with a firecracker grid; Live Peach Tree casts a root star, a peach spiral, a peach barrage and a shade where only the green circles are safe; Wanderer chains a thousand cuts, slashes from his shadows and draws his blade all around him (standing close is the safe spot); Wooden Golem leaps at you from afar, chases you with roots, splits the ground into quadrants and throws rolling logs; the Rice Cake Boy and Spring Rabbit duo pound mochi to a rhythm, leave slowing mochi puddles and pass a giant mochi between them, and if one falls the other gets enraged; White Lady has jade fans, paper cranes, lotus blooms and rose petals; Evil Snake Lord paints with poison ink: calligraphy on the ground, ink serpents you must kill before they reach you, seals you must erase and ink in your eyes that you wash off in the water. Almost all of them have a phase as their health drops.
- [Change] In the Festival, no new monsters spawn for 15 seconds after each boss appears.
- [Change] In the Festival, Stone Shooter throws fireballs instead of arrows.
- [Change] The Festival has no difficulty selector: its loot is fixed, so it is always played with 250% enemies and 200% events, with normal health, damage and speed. Before heading out you only choose how to level up.
- [Change] In the Festival, each boss drops its gacha ball when it dies and you see it when you pick it up (it goes to your account when the run ends). Festival bosses have much more health and their skills deal more damage.
- [Improvement] In the Festival, a row of trees on the sides shows how far you can go (before, you bumped into an invisible wall in the middle of the grass).
- [New] Incense: crafted with fragments in the Festival Host's Incense tab (20 from the Festival Ball, 10 from White Lady's or 5 from Evil Snake Lord's). With the checkbox above Play ticked, each Festival run uses one when you enter and Evil Snake Lord shows up in 50% of runs instead of 12.5%; he still appears when White Lady falls. In a party, one person's incense is enough.
- [New] When the run brings Evil Snake Lord, he appears after White Lady falls, through a summoning ritual: the map darkens to purple, an ink circle is painted and he rises. He has no time limit; White Lady still has her 2 minutes.

### Prontera
- [New] Chronicler › Achievements: every stage boss has an achievement for defeating it 200 times that gives a matching cosmetic: Eclipse's rabbit head, Toad's frog, Drake's captain hat, Kraken's octopus, Eddga's tiger mask, Moonlight Flower's hat… (the three Tarou count together). Earlier kills count too. In the Cosmetics tab they show up locked with how many you have.
- [New] Character › Cosmetics: a tab to change how your three headgears look without touching your stats (the ones that count are your gear's). When you pick one, you see it on your character before wearing it. You can already hide any of your headgears.
- [New] Weapon Dealer next to the ore merchant: sells the starting weapons (Sword, Rod, Bow, Club, Knife, Axe and Six Shooter) for 60 Kafra Points. Each character sees the ones they can use, and the weapon is theirs, like the one they start with.

### Language
- [New] Japanese (日本語) in Options › Language and in the title screen selector: game texts, the Librarian and jRO names for skills, monsters and items. If your browser is set to Japanese, the game starts in it. News are shown in English. Plus a 日本語 chat channel, like the 中文 one: what is written in Japanese in General or Trade goes there (turn it on in Options › Language).

### Librarian
- [New] Librarian › Skills: each skill now shows how many enemies it reaches: the targets it starts with and whether cards and talents add more, or whether it hits every enemy in its area or its path. No skill has a target cap.

### Fixes
- [Fix] Languages: in Chinese, many skill and talent names were shown in English or Latin (Vulture's Eye, Signum Crucis, Angelus, Esma, Kaupe, Lex Aeterna, Desperado, the Ninja ones…); now they are in Chinese, matching their descriptions. Some Knight and Mage talent descriptions were shown in Spanish with the game in Chinese or Portuguese, and «shurikenes» now reads «shurikens».
- [Fix] An unfinished run saved before 14/11 now continues with the server loot, which pays for everything you killed in it. Before, it continued with the old loot and nothing went through when it ended.
- [Fix] Party: the countdown to the meteor shower always follows the leader's clock. If the leader put the game in the background, their run (and everyone's monsters and bosses) stopped, but the others' clocks kept going and meteors fell on them before the boss had appeared.
- [Improvement] Endless Tower: at the Tower Guardian, hovering or tapping the Pulses, Targets and Projectiles upgrades explains below which skills they apply to.
- [New] Party: if the game closes or reloads in the middle of a party run, within the first minute you can go back to it from the plaza in the same tab, if your party is still playing. You return with your skills and upgrades; the monsters and the run level are the party's.
- [Fix] Foldable iPhone: the game no longer sets the page width to the size of the other screen. On the outer screen the interface went past the edges, and after coming back from another app on the inner screen the layout was distorted.
- [Change] Skills that pick a target (Zeny Rain and the rest) now pick monsters up to the same distance on any screen. Before, outside the Endless Tower, only the ones on screen: a phone in portrait shows much less, so they did worse than on PC.
- [Fix] Projectiles (arrows, knives, orbs…) now check everything along their path between one frame and the next. Fast ones could fly past a small monster without hitting it.
- [Fix] Mage: with the DEX for instant casts, Lightning Bolt is instant too. Its extra 0.2 s now shrink with DEX like the rest of the cast.
- [Change] Legendaries: shields no longer roll bonuses for bow skills (Arrow Shower, Double Strafe…).
- [Fix] Endless Tower: after a disconnection in a long run, what was left to send to the server is sent in several batches. All at once it could go over what the server accepts and the run was left unconfirmed.
- [Change] Ore vendor: refining no longer raises what it pays for an item by 25% per level. Each level now adds half of what its ore costs in the shop (weapons and armor).
- [Fix] Merchant: the Cart Revolution Deity cart jumps further the more % area you have. With a lot of area everything nearby was already hit and the cart found nobody to jump to.
- [Fix] Swordsman: Magnum Break, Sword Dance and Demoralizing Shout now hit with melee ATK (STR), like the rest of the Swordsman's attacks. They used ranged ATK before.
- [Fix] Minimap: pet eggs and the «?» drops now show up too, like items and cards.
- [Fix] A right click just as a choice appears (level up, chest) no longer opens the browser menu, and when it closes your character no longer keeps walking or the camera turning on its own.
- [Fix] Mobile: on iPhones with a notch or Dynamic Island, the buff row moves down with the character panel and is no longer covered.
- [Improvement] The title screen uses less power: the monster parade and the sky run at 30 frames per second.
- [Fix] Party: when you go down, new monsters spawn around the teammates still standing instead of around you, so they can reach you to revive you.
- [Fix] Party: with Lingering Frost, your teammates see your Fire Bolt and Lightning Bolt as Cold Bolt, like you do.
- [Fix] Ore vendor: it no longer lists the starting gear of your other characters, which this character's inventory does not show.

### Bosses
- [Improvement] Bosses with skills no longer walk on top of you: they stop a step away and no longer keep spinning when you walk through them.
- [Improvement] Boss attacks hitting the ground have a new effect: a shockwave, cracks and flying rocks instead of the old cloud of smoke.
- [Fix] Party: monsters with a fuse (Marine Sphere) now count their time from when they appear in your teammates' runs too.

### Skills
- [Improvement] Skills that hit several times in the same area now always talk about «pulses»: upgrades, talents, cards and Deity that used to say «+1 impact» now say «+1 pulse», and the Endless Tower «Repeats» upgrade is now called «Pulses». Only the name changes, not what they do.

### Runs
- [New] Saved-up level-ups: before heading to a stage (the Lantern Festival too) you choose whether to level up «Right away», as usual, or «Save up». When saving up, levels and chests do not pause the run: they are stored and the «Level-ups» button (B key) shows how many you have. Press it to pick them all in a row, chests first and then levels, and it does not close until the last one. Chests are paid when you pick them up and the level-up heal happens right away. In a party the leader chooses and is the one who opens the level-ups, for everyone at once; if they leave, the next leader opens them. Stories and the Endless Tower still level up one level at a time.

## Beta 0.6.10 — November 15, 2026

- [Fix] If the connection drops at the end of a run and it cannot be claimed, the game keeps what it had and sends it again when the connection comes back: if the Mailman had already sent the run, what was missing (for example, the MVP «?») arrives in another letter. A boss «?» is reported right away.
- [Fix] Runs with lots of pauses (for example, choosing cards when leveling up) no longer arrive through the Mailman while you are still playing them: they used to be sent halfway, and what dropped afterwards, like the MVP «?», did not count.
- [Change] Thief and Rogue can equip every bow and crossbow (Composite Bow, Hunter Bow, Cross Bow, Ballista, Orc Archer Bow…), not just the Bow and the Great Bow. Assassin still cannot use bows.
- [Fix] In a party, a pet egg no longer drops when everyone in the party already has that pet (nobody could take it and the loot said "nobody"). If someone does not have it, it still drops and goes to those who do not have it, as before.

## Beta 0.6.9 — November 14, 2026

### Fixes
- [Fix] When a «?» drops, the game tells the server within a few seconds instead of at the next run update: if the run cannot be claimed at the end (busy server or no connection), that item already counts for what arrives through the Mailman. Runs the game could not claim reach the Mailman sooner.
- [Fix] If your account shows up empty when you log in because the server did not answer in time, the game now asks for it again every few seconds on its own, and reloading the page fetches it from the server (before, you had to use another address).

## Beta 0.6.8 — November 14, 2026

### Pets
- [New] Your pet comments on the run when you play solo: it greets you at the start with its RO sound and an emote, worries when your HP runs low, cheers you on during good streaks and is sad if you fall. At most one line every half minute, so it never gets in the way. In a party it stays quiet.

### Gear and cards
- [Fix] Big Ribbon, Sweet Gent and Diver Goggles now show on your character's head (they were not drawn before).
- [Change] Legendaries: the skill upgrade on a weapon now only rolls skills that go with that weapon in RO. Archer and Hunter skills (Double Strafe, Arrow Shower, Blitz Beat…) only roll on bows; Sonic Blow and Grimtooth, on katars; Pierce, Brandish Spear and Spear Boomerang, on spears; Axe Boomerang and Axe Tornado, on axes; and Arrow Vulcan and Dissonance, on instruments and whips. Shields no longer roll Sonic Blow or Grimtooth (you cannot wear a katar with a shield). If you pick up a legendary weapon that none of your skills go with (an Archer with a dagger), the upgrade is for a skill of another job that can use it. Items you already have do not change.
- [New] Drops are back during the run: what a monster drops (a piece or a card) falls as a «?» with a purple beam. You do not need to pick it up: it is already yours; after a few seconds it fades and «Item found!» shows up. When the run ends, the summary screen shows what it was. Drop rates and the most pieces per run are the same as always; the server still decides the piece and its quality. In a group, the «?» belong to everyone and are shared out at the end with Need/Greed.
- [Change] Legendaries: up to tier 2, the skill bonus is for a 1st job that can use the item; from tier 3, for a 2nd job that can use it. An item only a 2nd job can use no longer gets skills of its 1st job at tier 1 or 2 (staffs used to roll Taekwon kicks). Tier 1 or 2 bows can also roll Thief skills, for Rogues using a bow.

### Accounts
- [Change] Loot: gear, cards and pet eggs no longer drop during a run. When it ends (also if you die or leave) the summary screen shows what you got, already identified, and it goes into your account.
- [Change] Playing now needs a connection: you cannot start a run without one. During the run, what you kill is sent to the server every few minutes; when it ends, the summary screen waits until the loot is in your account before letting you go back. If the connection drops, what had already arrived counts: you go back to the title screen and your loot reaches you through the Prontera Mail Carrier.
- [Change] Party: Need / Greed now happens when the run ends, with every item at once on the summary screen, and you can see what everyone picks. Each player has 2 Needs per run and can only Need what their job can wear (anyone can Need cards and eggs); after that, Greed at most. Whoever does not pick in time goes Greed. The best items show up at the top of the list (legendaries and epics, then cards and eggs) and the time to pick grows with how much there is to share out. What you win is yours even if you left early or lost your connection: it reaches you through the Prontera Mail Carrier.

### Prontera
- [Change] Your friend list belongs to your account: it is the same on all your characters, and each friend shows the character they are playing or the last one they used. The friends you already had are kept, and so is how long you have been friends.
- [New] Chat spam brake on every channel (party, whispers and the trade window too): 3 messages in a row and at most 15 per minute, and you can't repeat the same message (or nearly the same) within 60 s, 3 minutes in Trade. If you keep at it, your chat gets muted for a while on its own: 1 minute, then 5, then 15. The chat tells you why your message didn't go out and how long to wait.
- [Change] Trading: a muted account can't trade while the mute lasts, neither asking nor accepting. If it gets muted with a trade open, the trade closes with nothing exchanged.
- [Improvement] Trading: the “Not tradable” tag now also shows on loose cards that can't be given (or how many can be given, if only some) and on gear with one of those cards in it. Pieces another player offers you in a trade no longer show as “Not tradable”.
- [Change] New trading rules. Both accounts must be at least 3 days old, and each can make 3 trades a day. Common to Epic gear (white, green, blue and purple) can only be traded with friends of 3 days or more. Legendaries and cards can only be traded within an hour of getting them, and with someone who was in that party (solo-run ones can't be traded). Anything you receive in a trade is bound to your account and can't be given again. Kafra Points and ores are bound to your account and can't be traded anymore, and neither can gear with cards slotted in it. Everything you owned before this change becomes untradeable.

### Party
- [Change] While you are down in a party run, your character gains no EXP (neither base nor job). You start gaining it again as soon as a teammate revives you.

### Fixes
- [Fix] Loot: runs started before the 14/11 maintenance and resumed or claimed afterwards give their loot again. What was lost this way comes to you through the Postman, bound. If you had the game open since before the maintenance, it will not start runs until you reload the page.
- [Fix] Pets: when you claimed a run that had started more than 6 hours earlier (for example, leaving the game open), the pet hatched from an egg in that run could disappear. Not anymore.
- [Fix] «+% pierce» cards no longer show up once your total pierce chance is at the 75% cap, also counting the chance that does not come from cards (the Archer's bow, the Mage's ice infusion, talents, Deity and gear). Before, they kept showing up and did nothing.
- [Fix] Unfinished run: if you close the game while picking a card or with a chest open, continuing it shows the same cards (they used to be rolled again). And pressing «Resume» now checks with the server whether the run is still open: if it already ended (its time ran out or you started another one), its loot reaches you through the Mail Carrier and you keep the EXP you had, instead of playing on in a run that no longer gives loot.
- [Fix] Options › Graphics › Effect opacity: the rings and flashes skills leave on the ground (Fan of Knives, Magnum Break, buff auras…) didn't fade. Now they follow the opacity like the other effects; the cast circle, target marks and boss warnings are still shown in full.
- [Fix] With a low effect opacity, Moonlight Flower’s bell was barely visible: the red floor and the circle of light under the bell faded like any other effect. Now they’re shown in full at any opacity and graphics quality, as are the countdown, the skill name the boss shouts and the fire that bosses’ fire skills leave on the ground (Moonlight Flower, Cat O' Nine Tails…).
- [Fix] Generic controllers on Windows (not Xbox, PlayStation or Switch): we have worked on the reports of the camera zooming in on its own, lists scrolling down on their own and L2/R2 zooming and acting as Select/Start at the same time. An axis that isn't at 0 at rest is no longer read, and if L2 and R2 also move an axis, pressing them now counts as LT/RT and that axis is no longer read. If you have one of these controllers, please try it and let us know whether it's fixed. New in Options › Controls: «Use controller», to turn it off without unplugging it.
- [Fix] While a Willow, an Elder Willow or a Poporing plays its death animation, the monsters and ground loot behind it no longer disappear.
- [Fix] Party: if the run ends while a Need / Greed roll is still open, the item, card or egg goes into the loot of whoever wins the roll (before, they got nothing).
## Beta 0.6.7 — November 13, 2026

### Gear and cards
- [Change] Legendaries: the skill damage bonus is for a 1st job skill up to tier 2, and for a 1st or 2nd job skill from tier 3. Pieces only a 2nd job can use (like the Assassin's Katar of Raging Blaze) boost a skill of its 1st job: until now they dropped with no skill bonus. Tier 1 or 2 pieces you already had with a 2nd job skill now upgrade a 1st job skill, with the same percentage.
- [Fix] From tier 3 on, the skill upgrade on the legendaries you get can also be for one of your 2nd job skills, as the Librarian says. Until now only 1st job skills rolled.
- [Fix] Two-handed legendary weapons (spears, two-handed swords, axes...) no longer roll «+% damage» to a skill that needs a shield (Shield Bash, Shield Charge, Shield Boomerang): you cannot wear a shield with them, so it did nothing.
- [Fix] Legendary rods no longer roll «+% damage» to Holy Smite (it can only be used with a mace, knuckles or a book), and legendary shields no longer roll «+% damage» to Gunslinger skills (all their weapons are two-handed, so they cannot wear a shield). If a Gunslinger picks up a legendary shield, its upgrade is for a skill of a job that can wear one.
- [Change] Legendaries you already had with one of those skills (a shield skill on a two-handed weapon, Holy Smite on a rod, or a Gunslinger skill on a shield) now upgrade another skill that works with the item, with the same percentage. The Postman sends you a letter about it.

### Party
- [Fix] Party: a player whose connection to the run took more than 6 s stayed playing alone even while seeing the others, with their own monsters, EXP, zeny and loot. Now, as soon as they connect, they join the party's run.

### Prontera
- [Change] If you spend 5 minutes in the plaza without touching anything, you leave the game and free your spot. To come back, press Play: if the server is full, you join the queue.

### Interface and texts
- [Change] Sound: with "Mute in background" on, the game also goes quiet when you click on another window (not only when switching tabs). Also, when lots of effects play at once the volume is held back instead of clipping.

### Fixes
- [Fix] Runs that were saved with the EXP but without the loot: if your account changed on the server during the run (a trade, the Mail Carrier, or the server correcting your save), that run's items and cards were lost at the end. Now they are added to your account as it is.
- [Fix] Character select: if two characters had ended up in the same slot (creating one while the server was slow), the list showed one and "Play" entered with the other. Now the newer one moves to the first free slot and both are shown; you can delete the extra one like any other.
- [Fix] On some iPhones and iPads, the page fully reloaded after every run before going back to Prontera, as if you had been logged out. It no longer reloads.
- [Fix] With the server full, finishing an Endless Tower run on iPhone or iPad could put you in the entry queue as if you had just arrived. Now whoever is playing keeps their place.

## Beta 0.6.6 — November 13, 2026

### Balance
- [Change] Difficulty: playing solo, the sliders go further (more enemies, more HP, more damage, more speed and more events) and loot goes up to ×2.5 with everything maxed. In a party it stays up to ×2.
- [Change] Parties get fewer monsters: ×2 with 2 players (was ×2.5) and ×2.75 with 3 (was ×3.85). To make up for it, each normal monster gives more EXP, zeny, cards and eggs.

### Classes
- [Change] Mage: Lightning Bolt now falls like Fire Bolt and Cold Bolt: the bolt lands half a second after casting and hits less per strike (base 23 instead of 27). It was dealing twice the damage of the other two bolts.
- [Change] Mage: the three bolts now hit differently and take different times to cast. Cold Bolt goes from base 13 to 19; Lightning Bolt hits 21% harder than Cold Bolt (it casts less often) and Fire Bolt 5% less (18). Fire Bolt casts 0.1 s faster and Lightning Bolt 0.2 s slower, so they no longer always go off at the same time.
- [Fix] Mage: Fire Bolt, Cold Bolt and Lightning Bolt no longer waste bolts on monsters that another bolt was already going to kill: each bolt takes into account the ones already falling and, if they are enough, goes for another monster. If its monster dies while the bolt is falling, it looks for another living one farther away than before. Delayed hits now land in the order they were cast (the last one cast used to land before the others).

### Accounts
- [Change] Playing as a guest is no longer available: you need an account to play (free, no email). If you played as a guest, the game will ask you to create your account when you open it, and you keep all your characters, their gear and your progress.
- [Change] Gear: pieces that drop during a run are unidentified: you see their quality when they drop, but their properties are revealed when the run ends.
- [Change] If your previous run's loot hasn't been saved on the server yet, the game waits to save it before starting another run or skipping a story (if it can't, you can retry or go back to town). That way the loot isn't counted with the new run.
- [New] Login queue: if the server is full, pressing Play puts you in a queue that shows your position, and you get in automatically as soon as there is room. If you were already playing, reloading the page doesn't cost you your spot.

### Prontera
- [Change] If you spend 5 minutes in the plaza without touching anything, you leave the game and free your spot. To come back, press Play: if the server is full, you join the queue.

### Fixes
- [Fix] On some iPhones and iPads, the page fully reloaded after every run before going back to Prontera, as if you had been logged out. It no longer reloads.
- [Fix] With the server full, finishing an Endless Tower run on iPhone or iPad could put you in the entry queue as if you had just arrived. Now whoever is playing keeps their place.
- [Fix] Party: a player whose connection to the run took more than 6 s stayed playing alone even while seeing the others, with their own monsters, EXP, zeny and loot. Now, as soon as they connect, they join the party's run.
- [Fix] Character select: if two characters had ended up in the same slot (creating one while the server was slow), the list showed one and "Play" entered with the other. Now the newer one moves to the first free slot and both are shown; you can delete the extra one like any other.
- [Fix] Endless Tower: buying an upgrade from the Tower Guardian keeps the list where it was instead of scrolling back to the top.
- [Fix] Merchant: the cooldown shown on the Vending tooltip now includes the seconds the machine stays planted (the cooldown starts when it bursts).
- [Fix] Mage: legendaries no longer roll "+% Frost Diver damage", since Frost Diver deals no damage. Pieces that already had it now upgrade another skill that can roll on them, with the same percentage.
- [Fix] Gamepad: when the game doesn't have focus (for example, playing something else on another monitor), the gamepad no longer moves it.
- [Fix] Logging in with an unfinished run, the lobby list no longer covers the "Resume" prompt: it shows up afterwards.
- [Fix] iPhone and iPad (Safari): the music now goes silent when sound is muted or the volume is at 0.
- [Change] Sound: with "Mute in background" on, the game also goes quiet when you click on another window (not only when switching tabs). Also, when lots of effects play at once the volume is held back instead of clipping.
- [Fix] The Spear (dropped by Mandragora) now shows in your character's hand.
- [Fix] Chests and items no longer drop where you can't reach them (a monster pushed past a wall, on top of a cliff): they drop on the nearest reachable spot.
- [Change] On some iPhones and iPads, when you go back to town after a run the page reloads and takes you straight to town with your character, to free up browser memory. Nothing is lost: your run is already saved.
- [Fix] With a legendary that has no skill bonus in your inventory (almost always Eddga's Katar of Raging Blaze), the loot from your next runs could fail to reach your account. The game no longer re-rolls the affixes of those pieces when it loads.
- [Change] Legendaries: the skill damage bonus is for a 1st job skill up to tier 2, and for a 1st or 2nd job skill from tier 3. Pieces only a 2nd job can use (like the Assassin's Katar of Raging Blaze) boost a skill of its 1st job: until now they dropped with no skill bonus. The ones you already have stay as they are.

## Beta 0.6.5 — November 12, 2026

### Party
- [Fix] If the leader loses connection and the run passes to another party member, when they come back they no longer keep their own monsters and their own EXP: they now see the new leader's, with the same level and EXP as everyone else. Before, each player could level up at their own pace and the run stopped many more times to pick a card.

### Endless Tower
- [Fix] Mobile: on the Deity choice the cards no longer pile up on top of each other and the last one is no longer cut off: they are smaller so all four fit, and if they still do not fit, the list scrolls down.

### Interface and texts
- [Fix] The in-run skill sheet didn't add up all the pierce: it was missing the Archer's 20% with a bow, the pierce from gear and from True Sight. It now shows the chance the shots really use, and "cap" once it reaches 75%. Extra targets now also count those from talents and the tower, not just from cards.
- [Improvement] Controller: if your computer sees several controllers at once (the same controller listed twice, the manufacturer's app, Steam…), the game now uses the last one you touched instead of the first one in the list, which could be one that did nothing.

### Accounts
- [Fix] As a guest, Leave on the character select no longer loses your characters: it goes back to the title screen and they are still there when you press Play. To play them from anywhere else, use Create account.

## Beta 0.6.4 — November 11, 2026

### Balance
- [Change] Party: the same cards and pet eggs drop as when playing solo. Since more monsters spawn in a party, almost four times as many used to drop with 3 players. Elites and bosses are unchanged.

## Beta 0.6.3 — November 11, 2026

### Language
- [New] Brazilian Portuguese (Português (BR)) in Options › Language and in the title screen selector, based on the translation by alıson, from the community: game texts, the Librarian and bRO names for skills, monsters and items. If your browser is set to Portuguese, the game starts in it. News is shown in English.

### Classes
- [Change] Mage: when there are fewer monsters nearby than targets, Fire Bolt and Cold Bolt send the leftover bolts to monsters farther away on screen (they used to be lost). A cast whose targets die also looks for others across the whole screen before it's cancelled.
- [Change] Mage: Fire Bolt, Cold Bolt and Lightning Bolt: bolts still left for a monster that has already died go to the nearest living monster instead of being lost.
- [Change] Mage: with double cast, the bolt copy goes to other monsters (it used to land on the same ones, which were already going to die from the first). If there are no others, it repeats on the first cast's targets that are still alive.
- [Fix] Mage: with Lingering Frost, Cold Bolt and its copies (Fire Bolt and Lightning Bolt) now also add up their slow and freeze chance upgrades. Before, each one only kept the ones it had rolled itself.
- [Fix] When levelling up with a skill’s pierce already maxed, a “+0% pierce” card could show up. It no longer does, and each skill’s pierce cards now go up to 75% (the chance cap): the ones past that did nothing, and that slot now goes to other upgrades.

### Prontera
- [Improvement] The Prontera square no longer loads the whole city: only the area around the fountain, with the far streets fading into the mist. It takes less than half the memory when you enter and when you come back from a run, especially on mobile.
- [Fix] After a run ended, the game kept the whole run in memory (its map, monsters and graphics) until the next one started, so both were loaded at once while the new one loaded. It is now released when you leave.
- [New] Librarian: “Cards by slot” section, with a tab for each piece (weapon, shield, headgear, armor, garment, shoes and accessory). Each card shows its bonus and which monster from which stage drops it.
- [Improvement] Character › Inventory: pieces with card sockets now have a “Cards” button, even when you are not wearing them. From there you can socket cards or remove them (they go back to your album). Pieces worn by another of your characters are still changed from that character.

### Endless Tower
- [Fix] At x2 or x4, the time spent picking a card or Deity also counted as sped up, and the server could void the run for going too fast, with a message saying the connection had dropped. The tower now runs at x1 while you pick, and if the server voids a run the end screen says so.

## Beta 0.6.2 — November 11, 2026

Fixes for party runs when the leader leaves, and for the message when signing in with a short password.

### Accounts
- [Fix] Signing in with a wrong password shorter than 8 characters said the username was badly written. It now says «Wrong username or password». Account passwords always have 8 or more characters: if this happens to you, check yours or use «Forgot your password?».

### Party
- [Fix] Party runs: if the leader left mid-run, whoever took over dropped normal-monster gear again as if starting fresh, and the party could end up with more than the run allows. Whoever picked them up could get banned without cheating. The new leader now keeps the party's count.
- [Fix] Party runs: if the leader left after a boss had appeared, whoever took over spawned the bosses that had already come and died again, and whoever picked up the extra boss gear could get banned without cheating. The new leader now knows which bosses have already appeared.

## Beta 0.6.1 — November 11, 2026

A fix for the square being left half-loaded after an update.

### Prontera
- [Fix] After an update, some players were missing NPCs in the square (the Tower Guardian) and some clicks didn't work, such as opening the character sheet, for a few hours. The game now always asks for the sprite list of its own version, and if one is missing, the other NPCs still show up.

## Beta 0.6 — November 11, 2026

The square is split into several named lobbies, the Postman brings in-game mail, x2 and x4 speed on tower floors you already cleared, stories you can skip and lots of fixes.

### Prontera
- [New] Lobbies: the square is split into several named worlds (Asgard, Midgard, Alfheim, Vanaheim), each with its own channels, chat and parties. When you enter Prontera you pick one: the list shows whether it is normal, crowded or full, and marks the one you used last time. When you come back from a run you stay in the same one. You can switch from the label at the top (above the channels). Your friends show up whatever lobby they are in, and whispers and friend requests still reach them. The Endless Tower is the same for everyone. If they are all full, you play offline and the game checks again every minute. You can invite a friend who is in another lobby to your party (the «Invite» button in your friends list): if they accept, they move to your lobby, and when they leave the party the game offers to take them back to theirs.
- [New] The Mail Carrier, in the fountain plaza (south-east, across from the Librarian): the game’s mail. Notices and gifts from the team arrive there, along with anything we recover for your account; attached items are picked up with “Collect”. A “!” shows when you have new mail. Account only.
- [Improvement] Ore Merchant: buttons to select all gear of one quality at once (Common, Uncommon, Rare, Epic or Legendary), within the type filter you have on; anything a character is wearing is left out. Press again to deselect. “Clear selection” removes every mark, and if the sale includes epic or legendary pieces, the confirmation warns you.
- [Improvement] Inventory: “Protect” button in each piece's details. Protected pieces show a padlock, can't be thrown away and the Ore Merchant won't buy them: they aren't marked when you press a quality or one by one. “Unprotect” undoes it. If you trade one away, the other player gets it unprotected.

### Interface and texts
- [Improvement] Title screen: when your account is already signed in, the “Enter” tab no longer shows (you play from the first tab, your account). Below “Play!” there is a “Leave” button that signs you out and brings back Guest, Enter and Create account.
- [Improvement] Inventory (on desktop): hovering an item, card or material shows its stats, no click needed.
- [New] Librarian: two new sections. “Deity by job” shows what every skill’s Deity does for each job (with a slider to see it at each rank) plus the stat Deity. “Gear by slot” lists all the gear that drops in the stages by slot: its ★ (the piece’s own bonus) by tier, and which stage and monster drop it.
- [Change] “Delete progress” is no longer on the character select screen next to “Delete”: it is now under Options › Game › Account (only when Options are opened from the character select screen), and you have to type your account name to confirm it. “Delete” is still there to delete a single character.
- [Improvement] Pieces that can't be traded now show a “Not tradable” tag in their details and tooltip (inventory, equipment, merchant, trade and inspect): starter gear and anything bound to your account, like what you got while playing as a guest.
- [Fix] If loading on the title screen gets stuck (for example after clearing the site data in your browser), the game drops its saved copy and reloads by itself, like a first visit. If it still can’t load, the button says so and lets you retry instead of loading forever.
- [Improvement] News: on large screens the releases are listed in a column on the left with their own scroll and the text next to them, so you can switch between them without losing sight of the list. On mobile it stays as before.

### Party
- [New] If the leader leaves a party run or loses their connection, another party member takes it over and the run goes on for everyone else, with the monsters where they were. Before, it ended for everyone.
- [Fix] When a party run ends because the leader left, it no longer sits for a few seconds with the monsters frozen, and the end screen says “Run finished” instead of “You died”.

### Stories
- [New] If another character on your account has already cleared a story, you can skip it with “Skip story” at the Expedition Captain: you get its reward as if you had cleared it (in the Sunken Ship you pick the weapon; in Prontera Castle, your 2nd job and the badge), but no EXP. It counts as cleared, so the stage that required it opens too.

### Classes
- [Change] Acolyte: Blessing is cast as soon as its cooldown ends, even with no monsters nearby. It is a buff, so it no longer waits for the horde to arrive.
- [Fix] Acolyte: the Epiclesis tree of light (Aqua Benedicta Deity) now gets the same extra duration as the puddle (it was always 5 s, and more duration only delayed it), fires one more ray per extra target from talents and applies your upgrades' on-hit effects.
- [Fix] Acolyte: Divine Judgment (Signum Crucis) now uses your Holy Light: as many columns as its targets, its radius with upgraded area and its on-hit effects, on top of its damage.
- [Fix] Merchant: Zeny Rain no longer spends a Crazy Uproar charge (it gave it no extra enemy: it is an area). The charge is kept for the next skill that does use it.
- [Fix] Mage: Fire Bolt, Cold Bolt and Lightning Bolt no longer land on the same monsters: a bolt keeps its targets until its hit lands (it used to release them when the cast ended, while the bolt was still falling). If everything in its range is already another bolt's target, it reaches farther to go after others; with free targets in range, nothing changes.

### Endless Tower
- [Change] Moonlight Flower in the tower: a single bell, at 50% health and with 10 seconds to get under it, with no sealed bell and no Cat O' Nine Tails. The two long bells ate up the floor's time and there wasn't enough left to kill her. Stages are unchanged.
- [New] x2 and x4 speed in the tower: on floors that character has already cleared, the speed button on the scoreboard (or the V key) speeds the run up. While it is sped up, graphics drop to the minimum; when you reach a floor you have not cleared yet it goes back to normal speed and your graphics on its own. The run counts the same. On slower devices it may not reach x4.
- [Fix] Connection drops in the tower: the server now waits 10 minutes (it was 2) for the game to reconnect, and what you play during the drop counts. If the drop lasts longer, the run ends right then with what reached the server, instead of going on without counting. The Blood Savage dye is given while you are connected.

### Bosses
- [Fix] Moonlight Flower: while she hides during the bell, her poisons, bleeds and burns are paused and resume when she comes back, instead of running out. And no skill targets her while she is hidden: Shadowstep no longer takes you out of the bell by jumping to her invisible spot.

### Gear and cards
- [Change] In-run chests: no more stat cards your character doesn't use. Cast speed only shows up if one of your skills has a cast time (Thief and Rogue won't see it), the STR Dish and Deity of Might only with physical damage, and the INT Dish and Deity of Thought only with magic or healing.
- [Improvement] The warning that a piece can break when refining now shows its icon in a slot with its quality colour, so you can clearly see which piece it is.
- [Improvement] The blacksmith now shows each piece's card slots (in the list, in its details and in the break warning) with diamonds like in the equipment screen: ◆ with a card, ◇ empty. That way you won't break a piece with cards by accident.

### Performance
- [Improvement] Keeping monsters apart from each other takes much less calculation: with big hordes, especially in a party, the game has less work to do each frame. They move the same as before.
- [Improvement] Zeny Rain, the Archer's arrow rain, Sand Attack and the Acolyte's light columns (Holy Light, Divine Judgment…) now follow the effects quality in Options: on medium they drop half the coins, arrows, grains and sparks, and a quarter on low, without trails; on mobile, half. They hit the same.
- [Improvement] Going back to Prontera after a run needs much less memory at once: the square's map is no longer reloaded in full all at once, it is prepared bit by bit behind the loading screen, and the other players show up right after. Downloading your stages' maps while you are in the square no longer takes up the game's memory.

## Beta 0.5.4 — November 10, 2026

Endless Tower scores fixed and Traditional Chinese reviewed.

### Language

- [Improvement] Traditional Chinese reviewed by Syuan from the community: skills and jobs now use their names from the Taiwanese RO server (Soul Linker 悟靈士, Gunslinger 神槍手, Bard 吟遊詩人...) and almost all the game and Librarian texts read more naturally.

### Endless Tower

- [Fix] In runs that reached the highest floors, the ladder kept only about half of the score. It now counts in full, and the runs that came up short have their real score back.

## Beta 0.5.3 — November 9, 2026

A new, more powerful server, a square for many more players with a queue to get in when it's full, and fixes for when the server was overloaded.

### Server

- [Change] The game moves to a new, more powerful dedicated server in Germany. Your accounts, characters, gear and progress move over as they are.

### Prontera

- [Improvement] The square now holds up to 2,000 players at once: it opens as many channels as needed, up to 80.
- [Improvement] When the square is full you no longer get stuck on "Offline": you wait in a queue that shows your place and get in on your own as soon as there's room.

### Gear and cards

- [Fix] Picking up a piece of gear, a card or an egg no longer sounds like a level up: it has its own sound now.

### Fixes

- [Fix] With the server overloaded, if the game couldn't register a run with the server when it started, it could claim that run's loot with an earlier run from another stage when it ended, and nothing came in (gear, cards or eggs). It now keeps trying to register the run for longer and, if the run ends first, waits until it is registered before uploading the loot.
- [Fix] With the server overloaded, a piece you had just earned (especially the reward from the Sunken Ship and Castle stories) could disappear if you put cards in it before the server received the run, and the cards were lost with it. The piece now keeps its cards. Rewards lost this way on November 9 have been given back.
- [Fix] Long tooltips for the skills on the skill bar (and for run items and buffs) could open below the bottom of the screen with a large UI scale or on short screens, where you couldn't read them. They now always fit: when there is no room above, they get wider, move to the side or shrink a little.
- [Fix] Talking to the Chronicler of Deeds froze the game for a few seconds on accounts with lots of gear. It now opens instantly.
- [Fix] Blacksmith: if the server was slow to answer a refine and you closed and reopened the window, the "Refine" button could refine a different piece from the one you had selected (the first one on the list). It now always refines the piece you see, won't let you start another refine until the previous one has an answer, and the risk warning also shows the piece's quality.
- [Fix] With the server overloaded, the game could show "Your account was used on another device" without that being true (often on entering the square) and reload with an earlier save, losing what you had just done. When a save reaches the server but its reply gets lost, the next one now carries on normally.
- [Fix] When the square was full, the party lost its connection as soon as the run started, and on the way back you could be left out of the square and the party. The party now gets into the run and back to the square even when it is full, and players in a party run no longer take up room in the square.
- [Fix] In party runs, picking up lots of gems at once or playing with a huge number of monsters on screen could drop your connection to the party ("Connection lost"). Pickups are now sent together and the server no longer cuts the connection for it.
- [Fix] An Endless Tower run that got cut off right at the end (a connection drop or the server being overloaded) could end up not counting: no floors and no tower points. The game now keeps the server updated on how the run is going and keeps trying to send the ending for a while longer. Runs from November 8 and 9 that ended up like that get back the floors that fit in the time they were played and their tower points.

## Beta 0.5.2 — November 9, 2026

The game in Traditional Chinese, a tabbed chat, a bigger square and Endless Tower adjustments.

### Endless Tower

- [Change] Each floor's minimum score now follows what the floor gives: 80% of the points for killing every monster that shows up in its minute without combo. It used to climb much faster and from floor 21 or 31 it asked for more than you could get (floor 31 asked for about 67,000; now about 35,000). Also, when a new block starts, neither the monsters that show up nor the minimum score drop any more: they stay as on floor 9 of the previous block and climb from there.
- [Change] Tier 2 starts at floor 31 and you can feel it: monsters have triple HP and deal 15% more damage, 30% more of them show up, and every kill is worth 5% more for each floor you climb. The minimum score does not count those extra monsters and points.
- [New] Clearing floor 50 unlocks the Blood Savage dye for all your characters. It shows up like loot before the cards, with your character already wearing it, and you put it on at the Stylist in the plaza.

### Prontera

- [New] The plaza chat now has tabs: each channel (Channel, General, Trade, Party) has its own messages, and you write in the open tab. A red dot marks new messages in the others; whispers show in all of them.
- [New] Options › Language › Chat channels: choose which chat channels you see (Channel, General and Trade). Turning off Channel also hides the speech bubbles in the plaza.
- [Improvement] Twice as many players fit in the plaza: there are now up to 32 channels (16 before).

### Languages

- [New] The game is now available in Traditional Chinese (繁體中文): pick it in Options › Language or in the language selector on the title screen. It is selected by default if your browser is in Chinese.

### Fixes

- [Fix] An Endless Tower run that you rejoined after a connection drop or an update could be voided for no reason. It now keeps counting.

## Beta 0.5.1 — November 8, 2026

Piercing gets stronger, the Endless Tower loads your account's gear and cards, and several fixes.

### Balance

- [Change] Pierce: every enemy pierced is now a new roll, so one shot can pass through several in a row (it used to be one extra at most), capped at 75% with everything added up. Pierce cards give 2% (common) to 10% (legendary), double what they did.
- [Change] Archer (and its 2nd jobs) with a bow: 20% base pierce on their shots.
- [New] Armor and ranged weapons (bows, guns, shuriken, rods and instruments) can roll pierce among their bonuses, in the same slot as crit: +1% per tier of the map they drop on.

### Fixes

- [Fix] The Fan of Knives from Out of the Shadows (when leaving Hiding) only fired one pulse. It now fires the same as the skill: its 2 starting pulses plus those from cards, Deity and the tower.
- [Fix] The maintenance notice appeared hidden behind the Endless Tower score panel. It is now placed below it.
- [Fix] In the Endless Tower, your character sometimes went in without part of its gear or with fewer cards than it wears. The tower now counts every card on your account and the pieces you are wearing, including those from your local save from before you created the account and story rewards.
- [Fix] Endless Tower runs from November 8 that had not counted because of the game's version change have been recovered: they add to your tower points and appear on the ladder.
- [Fix] With the browser's automatic translation turned on, some texts came out mistranslated (the VIT Dish read "+1 years"). The game already has Spanish and English in its options, so the browser no longer translates it.
- [Fix] With the character panel open in the square, what you received in a trade could vanish when you equipped something, moved stats or touched anything else in the panel. The panel now updates as soon as the trade is done.
- [Fix] Some players leaving the Endless Tower came back to Prontera with a black screen and the tower frozen behind it. Leaving a run has been reworked so the tower closes completely before you enter the square, and Deity or floor cards that were open no longer carry over into the square.
- [Fix] Maximize Power (the Merchant's final Blacksmithing talent) did nothing in the Endless Tower, since there is no zeny to spend there. In the tower, Mammonite now always gets its boosted hit without spending zeny.
- [Fix] The 2-slot Main Gauche, Stiletto and Gladius (dropped by Poporing, Soldier Skeleton and Skeleton General) could only be worn by Thief and Ninja. They can now be worn by the same jobs as their 3-slot versions: Swordsman, Mage, Archer, Merchant, Thief and Ninja.
- [Fix] Some hits (like the charged weapon's lightning) could kill a monster again while it was already dying: a boss dropped two pieces, its EXP counted twice and in the Endless Tower the monster scored double. Each monster now counts only once when it dies.
- [Fix] In browsers with anti-tracking protection (such as Helium or Brave), player characters could show stray coloured pixels while monsters and NPCs looked fine. Character colours are now read straight from their images, without going through the canvas those browsers alter.

## Beta 0.5 — November 8, 2026

The Endless Tower arrives, along with the Librarian and the game wiki, lots of melee balance and more optimization for mobile.

### Endless Tower

- [New] The Endless Tower: the Tower Guardian, west of the Prontera square, opens the gate to characters with a 2nd job (earned through the Prontera Castle story). Floors last one minute, with monsters that never stop and a minimum score you need to keep climbing. Every 10 floors the scenery turns into another stage, and floors 10, 20, 30… are MVP floors. At the start you pick a Deity that ranks up every 10 floors, and before each floor an upgrade card chosen from your equipped skills and your basic attack (epic after floors 5 and 10 of each block). Nothing drops inside: the tower points from every run buy permanent upgrades that only count there. You can save a run once and continue it another day. There is a monthly ladder, overall and per 2nd job. It needs a registered account: the server checks every run and its result is the one that counts. It is still in testing, so the numbers may change.

### Accounts

- [Improvement] Up to 15 characters per account (was 10): the character select has one more row.

### Balance

- [Change] Swordsman, Thief and Merchant: their area skills deal 40% more to bosses.
- [Change] Less HP on two MVPs: Golden Thief Bug 58,000 (was 67,500) and Sunken Ship Drake 180,000 (was 200,000).
- [Change] Zeny Rain now marks bosses too (it did nothing to them before): without stunning them, while marked they
  take 30% more damage from everything. Against other monsters it's unchanged (+50% for Mammonite).
- [Change] Sword Dance grows out from you and opens in three pulses, each one reaching further: no more hole in the
  middle, and whatever is close to you takes all three. Extra pulses from cards fit in the same opening. 9 s cooldown
  (was 13).
- [Improvement] Crushing Bash with extra targets: spreads its slams to reach as many different monsters as possible,
  instead of hitting several that are stuck together.
- [Change] Thief: Throw Stone, Fan of Knives and Caltrops scale with STR (melee ATK) like the rest of its skills,
  instead of ranged ATK (DEX).
- [Change] Swordsman and Merchant deal more damage with melee basic attacks: 75% more with a one-handed weapon and 125%
  more with a two-handed one. The Thief, 35% and 50% more.
- [Change] Bash deals much more damage from the start (300 at level 1, was 120) and grows little per level (+3%): 363 at level 8 (was 170).
- [Change] Mammonite deals 15% more damage at level 1 (150) and each level adds a bit less (+15%).
- [Change] Envenom's poison deals 150% more damage.
- [Change] Wandering Shadow (Thief Shadows tree): after Shadowstep's last jump, your basic attacks keep dealing 2000% of their damage for 3 s.
- [Change] Two-Hand Quicken (Swordsman Fury tree) gives +10 Haste per rank to basic attacks (was +6).
- [Change] Berserk (Swordsman Fury tree) also gives +20% melee reach and +10 Haste on basic attacks.
- [Change] Fan of Knives throws two fans in a row from level 1 (was one).
- [Change] Ranged basic attacks (bow, gun, huuma, rod and instrument) and Arrow Repel can only gain +3 projectiles from in-run cards, and those cards are always white (+1 projectile). Deity, talents and gear add on top.
- [Change] The Mage's infused attack no longer gets +projectile cards. Lightning Infusion now gives +2 projectiles (was +1).
- [Change] Pierce is now a chance, and a projectile pierces at most 1 enemy (2 in total). Pierce talents give 20% across all their points: Ice Infusion and Piercing Arrow give 20%; 2-point talents give 10% per point. Cards give 1% (white) to 5% (orange) and the projectile Deity gives 10%. True Sight adds 10% while it lasts.
- [Change] Skills that pierce everything (Arrow Repel, Huuma, Shield Bash…) are unchanged. Skills that pierce by default (Throw Shuriken) now always pierce exactly 1 enemy, no more.
- [Improvement] Chests no longer offer upgrades your character can't use: melee reach only shows up if your basic attack or one of your skills hits in melee, and poison, burn and bleed damage (Damage over Time Elixir and Deity of Torment) only shows up once you have poisoned, burned or made an enemy bleed during the run.
- [Change] Sword Dance Deity: the weapon stays charged with lightning for 5 s after the dance (was 2 s).
- [Change] Frost Diver Deity: Frozen Burst deals 35% of the frozen enemy's max HP to those around it (was 15%), plus
  1% per refine.

### Interface and texts
- [New] The Librarian, southwest of the Prontera square, next to the stylist, is the game's wiki: section by section it explains stats, how ATK and MATK scale, diminishing returns and caps, defense and status effects, every job's skills, the run (elites, hordes, chests, difficulty), gear and refining, stages, pets and more. It has a search box, stat, hit and damage-taken calculators, and charts that use the same formulas as the game. With a controller, the D-pad walks the sections, A enters them and B goes back.
- [New] On the title screen, the «Talents» button opens a page with the talent trees of every class: the 1st jobs and the 2nd jobs, which are still in development and may change.
- [Improvement] Fire Arrow has a new impact: the ground gets scorched with ember cracks and a fire ring that opens to the edge of the splash, instead of the burning ground that filled the screen with extra area and targets. When many land at once, the effect lightens itself.
- [New] We have a Discord: the button on the title screen takes you to the Rune Survivors server.
- [Fix] In a party, a character can no longer go to a stage they haven't unlocked (missing the previous MVP, gearscore,
  Job Lv or its story) just because the leader has: when the trip is proposed they answer no and the party sees in its
  chat what they're missing.
- [New] In a party, the leader can raise the time to pick a card from 10 to 20 seconds when proposing the trip (in the
  difficulty window; the others see it in the proposal).

- [Change] Rain no longer makes a sound: its hiss played all the time, even with the game paused.
- [Change] New title screen: a tower under a stormy sky, with the clouds swirling above it, and monsters from the Payon Cave, plus the odd MVP, walking along the path in front.
- [Change] The title screen has new, darker music to match the background; pressing Play brings back the Prontera theme.
- [Change] On mobile, boss health bars no longer appear at the top of the screen: with two or three bosses they covered half of it. Each boss's health shows on the bar above its head.
- [Fix] After switching the language to English without reloading, the talents that teach a 2nd job skill (Spear Boomerang, Sonic Blow...) kept their Spanish name.
- [New] Buttons, tabs and checkboxes in the interface now make a sound when you press them, with a short, soft tap you barely notice. It follows the “Interface” volume in the options. Skill buttons and touch controls stay silent.
- [Improvement] In the chest, if a card would replace what you already have in that slot (for example, another Deity when you already have one), an orange box at the bottom shows the icon and name of the one you would lose. When you pick it, the card flips over and asks whether you want to swap, with “Yes, swap” and “No” (on keyboard, the same number or Enter for yes and Esc for no).
- [Fix] After switching the language without reloading, card qualities ("Common", "Epic"...) stayed in the previous language.

### Performance

- [Improvement] Lighter Mage infusions on mobile: half the trail particles, no light pool on the ground and simpler lightning arcs. They also follow the effects quality setting: medium shows half the trail and low a quarter. On desktop at high quality they look the same as before.
- [Change] In a party, Mage infusion effects are only shown to the player who has them: teammates see their normal weapon attack. With several mages in the party the screen no longer fills up with projectiles. Damage is unchanged.
- [Change] Square channels now hold 25 players (40 before), and there are more channels. With such a crowded square, phones ran out of memory loading everyone.
- [Fix] Your run now saves itself every 10 seconds. If the game closes suddenly (for example, an iPhone running out of memory), you can continue from there when you come back. Before, it only saved when you quit or sent the game to the background, and a sudden close lost the whole run.
- [Improvement] Lighter runs on mobile: the HUD uses less memory for the whole run, and the level-up cards appear without sparks or looping animations and with a smaller glow. The level-up wings load when the run starts instead of right before the cards.
- [Improvement] A particle limit for the whole run, shared by every effect: stacking projectiles and targets (several Shield Bashes at once, infusions…) no longer throws out thousands of particles and rocks at once. Once the limit is reached, new ones wait until others fade. It is lower on mobile and at medium or low effects quality. Damage and hits are unchanged.
- [Improvement] Lighter Shield Bash with many shields at once: the glow and trails take half the work to draw and look the same, and the rocks and dust are much lighter. On mobile, at most 8 shields are drawn at once (from the sixth on, without glow or trails); the rest still hit but are not shown. Stacked on top of each other they already looked like a single wall.
- [Improvement] On mobile, with many infused Mage projectiles at once, from 40 on the new ones appear as a small glow, without flame, arcs or trail. Damage is unchanged.
- [Improvement] In party runs, the leader sends much less monster data: on the other players’ screens monsters keep walking on their own between messages, and the leader only resends them when they need correcting. With lots of monsters at once, about four times less data is sent.
- [Fix] When you went back to the square and started another run, the square and the previous runs stayed in memory, each scene adding up. Now they are released when you leave them. On mobile, especially iPhone, the second run of a session started with much less free memory than the first.

## Beta 0.4.2 — November 6, 2026

Bosses no longer hurt on contact, tweaks to the Thief, Swordsman and Merchant, and smaller boss bars on mobile.

### Bosses

- [Change] Mini-bosses and MVPs no longer hit you on contact: they only deal damage with their skills. You can stay right next to them while dodging what they throw.

### Balance

- [Change] Envenom stabs twice as often (every 2.5 s instead of every 5 s), hits 2.5 times harder and its poison deals double damage.
- [Change] Bash and Mammonite hit harder from the start: Bash twice as much at level 1 and Mammonite 25% more. Each level adds less damage than before (Bash +6%, Mammonite +17%), so at level 8 they hit the same as before.
- [Change] Treacherous Sweep (Thief Combat tree) only works with daggers or katars. With other weapons it shows as inactive in the tree, like weapon masteries; before, you could take it with a bow and it did nothing.
- [Change] Blade Mastery (Thief Combat tree), on top of its damage, now makes your basic attack scale better with ATK when using a dagger or katar: up to 50% better at rank 5. Late in a run, the dagger no longer falls so far behind the bow.

### Interface and texts

- [Improvement] More compact boss bars on mobile: each boss takes one line, with its name beside the bar, and bosses of the same kind share a row with “×3” and a bar split into one piece each. Cramps no longer fill half the screen.
- [Change] On mobile, the maintenance notice is just a small clock with the countdown, so it doesn’t cover the game. Tap it to read the full message.

### Performance

- [Improvement] When you enter the square, the other players and their pets load a few at a time, nearest first, instead of all at once. On mobile this spreads out the memory needed to enter a crowded square; the players furthest away take a moment longer to show up.

## Beta 0.4.1 — November 6, 2026

A patch for iPhone and party runs.

### Performance

- [Improvement] Lighter character panel: cards and pets load when you open their tab instead of when the panel opens, and only the pets you own get a portrait. It uses less memory on mobile, especially in a crowded square.
- [Improvement] Party runs: the leader only sends the monsters that changed and goes over the full list bit by bit, instead of sending all of it every 3 seconds. With lots of monsters, the messages between players are much smaller.

## Beta 0.4 — November 6, 2026

Much less memory on mobile to stop the crashes on iPhone, /sit in the square and fair play for everyone.

### Prontera

- [New] /sit in the square chat to sit down, like in RO (or the Insert key; you stand up by walking). Everyone else sees you sitting.

### Party

- [Change] Stories (Sunken Ship and Prontera Castle) are played solo: in a party the captain only offers the
  regular stages.

### Accounts

- [Change] Fair play for everyone: with an account, the server only accepts what you get by playing. Gear, cards,
  levels, talents and jobs that show up without a run that gives them no longer stay on the account.
- [Change] When you create an account with your guest progress, characters come in at the level their runs allow.

### Performance

- [Improvement] The game uses a lot less memory on mobile (about 100 MB less in Payon Forest): fewer unexpected closes and reloads, especially on iPhone.
- [Improvement] The Prontera square closes far less often on mobile when it is crowded: other players' pets weigh about 10 times less.
- [Improvement] Monster and map images are no longer kept twice in memory on mobile: about 100 MB less in a Payon Forest run.
- [Improvement] The square no longer piles up memory as players come and go: what belonged to players who left is freed after a while.
- [Improvement] Skill effects load when they are used instead of when the game opens: about 65 MB less on mobile. The first time an effect shows up in a run it may take a moment to appear.
- [Improvement] Death animations of big monsters are stored smaller (barely noticeable): monsters take about a quarter less memory.
- [Improvement] Mage infusions are much lighter to draw (they look the same): with several projectiles at once, the game no longer drags on mobile.
- [Fix] Pets no longer keep running in place when you stop: they come up next to you and stand still.

## Beta 0.3 — November 5, 2026

Friends list, a stylist in the square, gamepad support, security questions for your account and a much smoother experience on mobile, especially on iPhone.

### Prontera
- [New] A Stylist in the square, left of the fountain: change your character's hairstyle, hair color and clothes
  color whenever you like, free of charge, with a preview first. The special dyes are locked, but you can try them in
  the preview: Blood Savage, Bronze Sentry and Black Guard will be earned in the Endless Tower and Shadow by beating
  Shadow Niff (coming soon). It also works with a controller.

### Friends
- [Improvement] On the friend list, someone playing shows «In a run» also when playing solo, with the stage and how
  long they have been in it (it ticks while you look at the list); back in the square their channel shows again. It
  also says if they are in a party.
- [Improvement] Tapping a friend's name opens their menu on top of the list without closing it.
- [Improvement] The «Friends» button in the square shows how many of your friends are in the square right now, next
  to the pending requests (with the number in red), styled like the key hints on the buttons next to it.
- [New] Friend list, like in RO: a «Friends» button in the square. Add someone by their character name or from their
  menu in the square («Add friend»); they get a request and, once they accept, you show up on each other's list
  (also if they were offline: they see it when they log in). The list shows where everyone is (channel, in a run or
  offline); tapping the name of someone in the square opens their menu (whisper, inspect, trade, invite to party,
  go to their channel...). Up to 40 friends per character, account only.

### Party
- [New] In a party the damage meter has two modes, switched with the button on its blue bar: Players (each
  member's damage, as before) and Skills (everyone's skills together, each person in their own colour with a legend
  on top). It remembers the last one.
- [New] In a party run you can keep talking on the Party channel: messages show at the bottom left (they fade on
  their own) and the typing line is always visible: press Enter (on mobile, tap it) to write. Party members still in
  the square see it too, and the other way round.

### Accounts
- [New] Optional security questions: when you create an account you can pick 5 Ragnarok answers (your favourite
  city, monster, MVP, job and pet). If you forget your password, go to Sign in → “Forgot your password?”, answer them
  and set a new one, with 3 tries a week. Existing accounts are offered them when they sign in. You pick them only once, and
  turning them down is permanent, and without them a forgotten password can’t be recovered.
- [Fix] When playing on two devices (PC and phone), one that couldn’t fully store the save it got from the server could
  later upload it without your inventory and leave the account with no gear. That upload is now refused: you get a
  warning and the server save is loaded again.
- [Change] Guest character names are now reserved too: nobody else can take them, and when you create an account your
  characters keep their names (before, you could have to rename one if another player had taken the name meanwhile).
  After 30 days without playing as a guest, those names become free again.

### Balance
- [Change] Discovery gives less and less as it stacks: with elixirs, blessings and Deity added up, one in three or
  four upgrades and items came out legendary. With a lot of discovery it's now around 7%. In exchange, epics are 20%
  more common.

### Interface and texts
- [Fix] Ctrl+C to copy some text (from the chat, say) no longer opens the character window; single-letter shortcuts (C,
  X, M, K) do nothing when pressed with Ctrl, Alt or Cmd.
- [New] The game team (GM) stands out in the square: their name shows in gold and their chat messages are
  highlighted in gold with a GM tag.
- [Change] No more in-game banner with an «Update» button: when a new version arrives while you are in the square, a
  window asks you to reload the page, and the title screen downloads it showing the progress. During a run it waits
  until the run ends; on the title screen and character select it installs by itself, as before.
- [Improvement] Mobile: a quick tap to walk somewhere no longer flashes the joystick; it shows up when you drag your
  finger or keep it still for a quarter of a second.
- [Change] Mobile, controls like Vampire Survivors: the joystick stays where it appears (the base used to follow your
  finger) and a quick tap, without dragging, walks your character to that spot, like a mouse click (in the square,
  tapping an NPC walks you over to talk).
- [Change] Mobile: the camera rotate buttons are gone (they got in the way, in the square and in runs); rotate with two
  fingers.
- [Fix] Title screen on a phone in landscape: Downloads, News, the language and the links sit on the left half with the
  logo, and the sign-in window uses the full height on the right (those buttons covered its top and the links its
  bottom).
- [Improvement] In a party, the Acolyte's support reaches teammates: Blessing blesses those nearby (with the caster's
  level and talents), Heal heals them too, and Aqua Benedicta puddles (and the Epiclesis tree) heal everyone standing
  in them.
- [Improvement] Phone in landscape: every window has a slimmer title and footer, and the Chronicler and Pet Keeper lists
  use the height that is left (the Chronicler's Upgrades barely fit one row).
- [Fix] Mobile: interface pass. In the character panel, Status and Job now show in full on a phone in landscape (the
  stat list and talent trees had no room left), the header takes a single row and in portrait the tabs fit in two
  rows. On level-up, the button to reroll every card no longer ends up off screen. At the end of a run, the button to
  go back is always visible. In the square, the prompt to talk to an NPC sits at the bottom, above the buttons, and NPC
  names no longer pile on top of each other. On character select, the account bar is no longer under the buttons at
  the top.
- [Fix] In a party, the meteor shower didn't start when time ran out against the final boss: each player's countdown
  drifted with however long their run had been paused. Everyone now follows the leader's, and the shower falls on
  everyone at once.
- [Fix] In a party, when several items dropped at once (a boss), after choosing Need or Greed on the first one the
  run kept going while you decided the rest and monsters hit you. It now stays paused until you choose the last one.
- [Improvement] In a party, everyone sees the result of each Need / Greed roll on the big loot card: who wins it and
  everyone's roll. The run stays paused until everyone closes it (or after 6 seconds).
- [Fix] On iPhone, leveling up turned the screen white and sent you back to the login screen.
- [Fix] Mobile, especially iPhone: the game uses much less memory (monsters load when you enter their stage instead of
  all at startup, and the previous map is freed when you change maps), so it no longer reloads by itself after a few
  runs; sounds no longer all load at once on the first tap.
- [New] You can play with a controller (Xbox, PlayStation and most generic ones): left stick to walk, right stick or
  LB/RB to rotate the camera (up/down to zoom) and Start to pause. From the title screen (A Play!, LB/RB between
  guest, log in and create account) to character select, where the D-pad picks a slot and A plays. In Prontera, A
  talks to the NPC next to you, X opens your friends, Y your character and Select goes back to character select;
  ←/→ pick the players around you (their name in red) and A opens their menu; ↑ opens the chat (with the system
  keyboard where there is one) and ↓ the emotes, which now include quick phrases to talk without a keyboard (also
  with the mouse); RT enters the party panel (members, make leader, kick, leave) and B leaves it. In-run windows, the character panel (equipment, inventory, cards, pets, status and talents), expeditions, the
  shop, the blacksmith, the Chronicler, the Pet Keeper, the Stylist, friends and the options are navigated with the D-pad: the
  selection is highlighted in red and shows its tooltip like the mouse does, A presses it, X works as right click
  (remove a talent point, +10 to a stat) and B goes back (close buttons hide while you use the controller). Tabs
  only with LB/RB and inner filters (item types, talent branches) with LT/RT; opening a window or switching tabs
  starts at the first item. In expeditions, A leaves Set out selected and B goes back to the list. In the character
  panel the D-pad walks the equipment slots (each one is picked as you
  pass it), A or → enters its list of pieces with the comparison shown right away and A equips one; X removes the
  piece and Y opens its card sockets, where ←/→ picks a socket (in red) and A inserts the card. Status goes row by
  row and ←/→ lower or raise the stat; in Inventory, Cards and Pets each item shows its details as you pass it and A
  enters its buttons. While you use the controller, the bottom right corner (the party panel moves up to make room) shows what each button does with your
  current selection. Character creation too: stats go row by row (←/→ lower or raise them) and the name is typed
  with the system keyboard where there is one or, without it, «Random» makes one up if it is empty (also with the
  mouse). Trading still needs a mouse or touch screen. The buttons are listed in Options → Controls.
- [Improvement] Rain is softer: fewer, thinner and more see-through drops in several depth layers, so it doesn't
  clutter the screen.
- [Change] The icon of the game installed as an app is now the golden «RO» from the logo instead of the Poring. If
  you already have it installed, your phone or PC updates it by itself after a while (on iPhone, when you add it again).

## Beta 0.2.1 — November 4, 2026

Whispers, an HP bar under your character, RO-style damage numbers and clearer character creation.

### Interface and texts
- [Change] Blatant cheating (gear the game doesn't give, made-up Kafra Points, impossible levels) bans the account
  on the spot, and the connection it came from for 30 days.
- [Change] When creating a character each stat shows what the next point costs, like on the status sheet, and you
  no longer have to spend them all: leftover points can be spent later on the sheet (Character, in the square).
- [Improvement] Your character has its HP bar underneath, like in RO: green, and red below 25%, so you don't have to
  look at the portrait in the corner mid-fight.
- [Change] The Install button no longer floats in the square (on mobile it overlapped other things): it now sits at
  the bottom of Options (⚙), in the square and on character select.
- [Improvement] Playing as a guest, the whisper, trade and party invite buttons in another player's menu are greyed
  out with a note saying an account is needed (also when the other player is the guest), and the chat line and its
  channel button look disabled.
- [New] Whispers in the square: messages only one other player sees, whatever channel they are on. From their menu
  (Whisper, by tapping their character or their name in the chat) or by typing \`/w "name" message\`; \`/r message\`
  replies to the last person who whispered to you.
- [Improvement] Damage numbers move like in RO: they pop out big over the target's head, rise, fall in an arc to
  the right and shrink until they vanish. «Straight damage numbers» in Options → Game brings back the old ones.
- [Improvement] Character creation marks with ★ the stat the job deals damage with (STR, DEX or INT); the Acolyte
  has two: INT on the way to Priest and STR on the way to Monk.
- [Fix] The maintenance notice no longer covers anything: in the square it sits under the place name, in a run under
  the timer, and on character select and creation, off to the side.
- [Improvement] When creating a character, each stat explains what it does: hover it, or tap it on mobile.

## Beta 0.2 — November 3, 2026

Two new stages, a revamped Prontera, new bosses and a bonus of its own on every item.

### Stages
- [New] **Prontera Culverts (Lv 9–12):** between Prontera Fields and the Sunken Ship, in the sewers under the city,
  dimly lit by lanterns and blue fog. Thief Bug, Familiar, Tarou, Plankton, Drainliar and Cramp; at minute 3 the
  three **Angry Tarous** show up together (one charges, one poisons the ground and one burrows and calls the rats):
  only the last one to fall drops loot, and the others get enraged. The MVP is the **Golden Thief Bug**, back where
  it belongs.
- [New] **Byalan Island (Lv 16–20):** the first stage of tier 2, in the sunken temple on the 5th floor of the Izlude
  dungeon, with its colonnaded nave, its great stairway and its cloisters in deep-blue gloom. Vadon, Cornutus, Marse,
  Obeaune, Phen, Marine Sphere and Merman; the bosses are **Deviace**, **Strouf** and **King Dramoh**, and the MVP is
  the **Kraken**.
- [Change] **Prontera Fields revamped (Lv 1–8):** Roda Frog, Creamy and Mandragora join in (it does not walk, as in
  RO: it sprouts from the ground near you and lashes you with its roots from afar); the bosses are Eclipse, **Toad**
  (spits bubbles in a fan), **Dragon Fly**, Vocal and, as MVP, a much stronger **Mastering** that splits into Porings,
  leaps on you and makes the ground quake.
- [Change] **Payon Forest is now Lv 21–25** and opens after beating the Kraken.
- [Change] If you already beat the Golden Thief Bug in Prontera, Eddga or Moonlight Flower, you keep everything you
  had unlocked.

### Bosses
- [New] **Kraken:** it barely moves and does everything with its tentacles: rows that sweep across the floor towards
  you, cross-shaped lashes, a ring that surrounds you and then closes in, a vortex that drags you to its maw, ink
  clouds, and tentacles that stay behind hitting you from afar until you break them (at half health they sprout
  everywhere).
- [New] **Penomena, a Sunken Ship boss:** shows up at minute 6 with tentacles that burst out where you stand, sinks to
  surface under your feet, sends a venom tide around itself and sprouts Hydras.
- [New] **Marine Sphere:** if you don't break it in time, it bursts after 10 s and hurts you within 2 m. Before that it
  blinks red, faster and faster.
- [Change] **Race against the final boss:** when a stage's last boss shows up, the timer counts down 2 minutes in red;
  if it reaches 0 before you beat it, the meteor shower starts (it used to be 3 minutes with the timer still counting
  up).
- [Change] **Longer Sunken Ship:** Ghostring at minute 3, Penomena at 6 and Drake at 10 (it was 7), with more than
  twice the HP.
- [Change] **Ghostring** has almost three times the HP (28,000; it was 10,500).
- [Change] **Drake:** Saber Slash, Whirlwind and Swell reach twice as far and give a bit less warning: you can no
  longer fight him from range without moving.
- [Change] **Tougher Moonlight Flower:** 1,000,000 HP, and the Cat O' Nine Tails she summons for the sealed bell has
  175,000 (you have 20 seconds to bring it down and open the bell).
- [Change] **Tier 1 bosses (Prontera Fields, Prontera Culverts and Sunken Ship) deal 25% less damage**, mini-bosses
  and MVPs alike.

### Gear and cards
- [New] **Every item has its own touch:** all dropped gear comes with a bonus of its own, based on what it gives in RO
  and marked with ★ (Apple of Archer DEX, Brooch AGI, Golden Mace more damage to undead, Fire Brand burns, Mirror
  Shield less damage taken...). It is small, comes in every quality and grows with the tier and refine.
- [New] **New cards:** Roda Frog, Creamy, Mandragora, Toad, Dragon Fly, Tarou, Drainliar, Cramp, Vadon, Cornutus,
  Marse, Phen, Obeaune, Marine Sphere, Merman, Deviace, Strouf, King Dramoh and Kraken.
- [New] Merman and Strouf drop the **Trident** (a two-handed spear for Swordsmen) and King Dramoh drops his crown.
  Plankton now drops a Safety Ring, and Mastering can drop the Poring Hat.
- [Change] **More gear:** normal monsters drop gear 50% more often, and mini-boss and MVP weapons drop 5% of the time
  each (it used to be 1 to 9%).

### Party
- [Improvement] **Runs wait for everyone:** the run doesn't start until everyone is in (you can see who is still
  loading and who is already in); then it counts down 5 seconds and starts. If someone isn't in after 45 seconds, it
  starts without them.
- [Improvement] **Party frame in the run:** portrait, job and HP of each party member under your buffs. A downed
  member is marked in red and, if they are off screen, an arrow on the edge shows where they are.
- [Improvement] **Big Need / Greed:** gear, cards and eggs show up on the big loot card, with what they give, and you
  roll from there; the run waits until everyone has chosen. Who still has to choose is much easier to see.
- [Change] **Fuller runs:** with 2 players ×2.5 monsters spawn and with 3, ×3.85, around every player (they used to
  all spawn next to the leader). Normal monsters have ×1.25 HP with 2 and ×2.25 with 3; bosses and MVPs, ×1.75 and ×4.
- [Change] **EXP and zeny:** 80% of what you earn solo with 2 players and 60% with 3, even with more monsters around.
  Elites and chests show up just as often as solo.

### Interface and texts
- [Improvement] **Smoother updates:** when there is a new version, the title screen applies it before loading (only
  the logo with "Updating… X%") instead of loading everything with the old one and reloading a few seconds later.
- [Improvement] **Faster stage loading:** while you are in the square, the maps of the stages you have unlocked
  download in the background, so the first run of each one no longer waits for the download.
- [Improvement] **Sunken Ship (story):** Lain points out the three runes on the barrier's portal and speaks up when
  you reach the first mechanism, when you activate it and when you activate the last one, so it's clear what to do.
- [Improvement] **Map names:** the minimap and the loading screen show the place name ("Sunken Ship deck") instead of
  the internal map name.
- [Improvement] **Reports get reviewed:** player reports and anything odd on accounts are reviewed every day. Anyone
  breaking the rules can be muted in chat or have their account suspended for a few days or for good; the game tells
  them until when and why, and sanctions can be announced in everyone's chat.
- [Improvement] The language buttons in Options and on the main menu are now the same size as the other buttons.
- [Fix] Some Mage talents showed their name in Spanish.
- [Fix] The profile bar is wider: "Create account" no longer wraps onto two lines when you have lots of Kafra Points.
- [Fix] The player menu opened from the lobby chat no longer goes off the bottom of the screen with a larger
  interface size.
- [Fix] In the report window, the circle of each reason is now aligned with its text.
- [Fix] The loading bar on the Play button keeps up with the percentage (at 9x% it used to be barely past halfway).

## Beta 0.1 — November 3, 2026

The first public beta: a survivors game in the world of Ragnarok Online that you play for free in your browser.

### Jobs
- **6 jobs:** Swordsman, Mage, Archer, Acolyte, Thief and Merchant, each with its own skills and effects, a Deity
  per skill and three talent trees to make your build.
- Taekwon, Ninja and Gunslinger will come later.
- Create your character with the RO look: hairstyle, hair color and clothing dyes, and spend their stats.

### Stages
- **Prontera Fields** (Lv 1–10), **Sunken Ship** (11–15), **Payon Forest** (16–25) and **Payon Cave** (26–30), each
  with its own monsters, minis and a final MVP.
- **Story mode** with Selene, Lain and Haru on the Sunken Ship and in **Prontera Castle** (31–35), which ends with
  your promotion to 2nd job.
- Orc Village and Morroc Pyramids, coming soon.

### The run
- Every level you pick a card: new skills, upgrades or Deity. Chests, magnet, meat, weather and a day–night cycle.
- Difficulty your way before heading out (number of enemies, their damage, HP, speed and events): the harder, the
  more loot.
- Damage meter to see what each skill brings.

### Gear and progress
- Gear from common to legendary, with tiers by map, properties and slots for monster cards.
- Blacksmith to refine with Oridecon and Elunium, and a Kafra Points shop.
- **24 pets:** rare eggs dropped by their monster, intimacy, accessories and evolutions with the Pet Keeper.
- Account achievements and card roll upgrades at the Chronicler of Deeds.
- Your gear's Gearscore opens the harder stages.

### Online
- **Accounts** with a username and password: your progress is saved on the server and you can pick it up from any
  device. You can also play as a guest, with your progress in the browser, and move it to an account later.
- **Online Prontera square:** chat, emotes, channels, player trading and inspecting other characters.
- **Parties of up to 3** that head out to the stage together, with shared monsters and loot and Need / Greed rolls.
- Chat, trading and parties are for players with an account.
- **Report** a player from their menu in the square (insults, cheating, RMT, spam): we review reports by hand.

### Also
- In Spanish and English, with touch controls on mobile, and installable as an app.
- Free and without ads.
`;

export { hV };
