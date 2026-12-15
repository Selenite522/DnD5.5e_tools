# 2024 Quick Reference — Source Audit

## Starting point

This project is based on the existing DungeonMasterTools quick reference. The existing `quickref.html` page is a compact, responsive reference sheet with clickable entries that open a shared detail modal. Its presentation is driven by `css/quickref.css`; its interaction logic is in `js/quickref.js`; and its rule entries are held in separate JavaScript data files.

The original page's visible groups are:

1. Movement
2. Actions
3. Bonus actions
4. Reactions
5. Conditions
6. Environmental effects — obscuration, illumination, senses, and cover

The existing data is 2014-era D&D 5e. It must not be relabelled as 2024 content without rules review.

## Architecture decision

Keep the existing visual language and interaction model, but separate presentation from rules content.

- Each ruleset has its own manifest and data modules.
- Shared UI components render entries and detail modals.
- Ruleset selection determines which content is loaded.
- Source references are stored per entry.
- Future rulesets (including Dark Matter) can add their own modules without changing the shared UI.
- The 2014 source content remains available as a separate ruleset during development; it is not silently overwritten.

## 2024 rules audit priorities

The following differences are known from the 2024 Basic Rules and must be handled in the relevant entries:

| Area | Required 2024 treatment |
|---|---|
| Actions | Replace the 2014 action list with the 2024 list, including Influence, Magic, Study, and Utilize. |
| Grappling and shoving | Treat these as options within the Unarmed Strike rules, not special attacks replacing attacks under the old contested-check procedure. |
| Hide | Use the 2024 Hide action requirements and the hidden condition interaction; do not retain the old general Stealth-check summary. |
| Help | Include assistance with ability checks and attack rolls, stabilizing a creature at 0 Hit Points, and administering first aid after a melee knockout. |
| Exhaustion | Use six cumulative levels, with a −2 penalty to D20 Tests and a 5-foot Speed reduction per level. |
| Grappled | Update the condition and escape procedure to the 2024 glossary. |
| Prone | Update the righting-yourself movement cost and wording. |
| Invisible | Reflect the 2024 condition's relationship to hiding and the Invisible condition. |
| Bonus actions | Do not imply a character can always take a bonus action; it remains feature- or rule-granted. |
| Reactions | Use the 2024 timing rule: a creature regains its Reaction at the start of its turn. |
| Object interaction | Use the Utilize action for a second time-limited object interaction, while preserving the free interaction during movement or an action. |
| Shields | Equipping or removing a shield uses the Utilize action in the 2024 equipment rules. |

This is an initial checklist, not a completed rules verification. Each displayed entry must be checked against the 2024 Rules Glossary and Playing the Game sections, with applicable official errata reviewed before release.

## Source hierarchy

1. 2024 Player's Handbook, including official errata.
2. Official D&D 2024 Basic Rules / Rules Glossary for freely accessible cross-checking.
3. SRD 5.2.1 where the rule is included and the licensed text is suitable for reference.
4. Secondary sources only to identify issues, never as the final authority.

## Content and licensing

The original project's MIT licence must remain with the adapted code. The 2024 rules text is separately copyrighted. The app should use concise original summaries and references rather than reproducing substantial passages from the Player's Handbook.

## Acceptance criteria

- The layout remains recognisably faithful to the original quick reference.
- Every rules entry is explicitly assigned to a ruleset.
- No 2014 mechanic remains in the 2024 dataset unless it is confirmed unchanged.
- Entries link to a source reference and identify the relevant book/section or page where practical.
- The interface works on mobile and desktop.
- Adding a Dark Matter rules module does not require rewriting the shared interface.


## Verification pass — December 2026

The initial Actions and Conditions modules were cross-checked against the official 2024 Rules Glossary and Playing the Game chapter. Corrections made in this pass:

- Stunned: removed the inaccurate claim that the creature can move by crawling; the condition applies Incapacitated and the listed saving-throw and attack effects.
- Unconscious: explicitly includes Speed 0, the Prone and Incapacitated conditions, and remaining Prone when the condition ends.
- Magic: clarified that this action is for spells with an action casting time and features or magic items that specifically require the Magic action.
- Ready: clarified the movement option, trigger timing, and spell Concentration duration.
- Help: verified the separate uses shown in the 2024 Playing the Game action table, including stabilizing a creature at 0 Hit Points and administering first aid to a creature knocked Unconscious by a melee attack.

Primary references: [2024 Rules Glossary](https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary) and [Playing the Game](https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game).


## Follow-up verification pass — December 2026

Additional checks against the official 2024 Rules Glossary corrected and expanded these summaries:

- Movement: clarified switching between multiple Speeds; added Flying; expanded High Jump reach and the optional Long Jump obstacle check.
- Environmental effects: added Tremorsense; corrected Darkvision to include Dim Light as Bright Light; clarified Blindsight's ability to see while Blinded or in Darkness.
- Conditions: clarified the Invisible condition's rules effect and added the explicit Speed 0 effect to Petrified. Stunned applies Incapacitated but does not itself reduce Speed or prohibit movement.
- Modal accent colour: read the colour from the clicked section's title bar rather than the section container, so sections with coloured title bars pass the correct colour to the modal.

Source checks: official 2024 Rules Glossary entries for Speed, Flying, High Jump, Long Jump, Darkvision, Blindsight, Tremorsense, Grappled, and conditions.


A subsequent consistency check also verified every data icon against the original icon stylesheet; missing icon names were replaced with available assets. The Help action now specifies that the assisted ally must be near enough for verbal or physical assistance. The Bonus Action summary was narrowed to the glossary-supported rule that a creature can take at most one and only when a rule grants one.


## Movement, hazards, and condition cross-check — December 2026

Added the 2024 rules for moving through other creatures' spaces and three core environmental hazards: Falling, Burning, and Suffocation. Expanded the Influence action to include the creature's attitude and the relevant ability checks. Clarified weapon equip/unequip timing during the Attack action and added the Speed 0 effect to Paralyzed.

The Help action includes assistance with ability checks and attack rolls, and can be used to stabilize a creature at 0 Hit Points. The “Knocking Out a Creature” rule separately defines administering first aid to a creature knocked Unconscious by a melee attack; the action table lists first aid as a Help use. A successful DC 10 Wisdom (Medicine) check ends that Unconscious condition early.


Search and Study were also tightened to match the 2024 glossary tables: Search uses a Wisdom check with suggested skills for state of mind, ailments, concealed things, tracks, or food; Study uses an Intelligence check with suggested knowledge areas. Influence now includes attitude modifiers, the default DC, and the retry delay after a failed check.


## Environmental hazards and final data integrity pass — December 2026

Added Dehydration and Malnutrition alongside Falling, Burning, and Suffocation. Expanded the standard Unarmed Strike grapple escape DC, clarified that Difficult Terrain does not stack, and verified all 61 entries across the six modules have icons present in the original icon stylesheet. The 2024 ruleset manifest is now version 0.3.0 and remains marked in development.


## Rules audit — first verified corrections

Compared the six rules modules with the official 2024 D&D Beyond Basic Rules Rules Glossary, Playing the Game, Equipment, and the 2024 Player's Handbook errata.

Verified and corrected:
- **Movement / Moving around Creatures:** replaced the incorrect statement that ending a turn in another creature's space causes Prone with the actual rule: a creature can't willingly end its move in another creature's space.
- **Bonus Actions / Light property:** clarified that the extra Light-weapon attack normally uses a Bonus Action and that its damage omits the ability modifier unless negative. Nick mastery can move that extra attack into the Attack action once per turn.
- **Help:** made the attack-assistance expiry explicit.
- **Study:** expanded the listed knowledge areas to include the official creature-type examples, planes of existence, holy symbols, cults, and gadgetry.

Other checks from this pass:
- The six sections' entry counts match the intended 2024 action/condition/hazard lists.
- Search uses the four official suggested skills (Insight, Medicine, Perception, Survival); Investigation is correctly part of Study, not Search.
- Reaction refresh timing, Hide wording, Suffocation, Falling, Burning, Dehydration, Malnutrition, and the 2024 condition effects checked against the glossary.
- The official PHB errata's Hide and Grappling clarifications were considered.

Sources: https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary ; https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game ; https://www.dndbeyond.com/sources/dnd/br-2024/equipment ; https://media.dndbeyond.com/compendium-images/errata/PHB-24/PHB-2024_v1.pdf


Further corrections in the same audit pass:
- **Moving around Creatures:** removed the duplicated sentence and confirmed the rule is that you cannot willingly end your move in another creature's space. The 2024 rule does not impose Prone for doing so.
- **Dash:** removed a misleading statement that Dash lets you choose a special Speed when taking the action; Dash grants extra movement equal to Speed after modifiers.
- **Offhand Attack:** clarified the sequence for the Light property, the damage-modifier exception, and the once-per-turn Nick mastery interaction.
- **Petrified:** added the weight increase and cessation of aging.
- **Opportunity Attack:** added the exceptions for teleportation and movement that doesn't use movement, an action, or a Reaction.

The first detailed pass is complete for Movement, Actions, Bonus Actions, Reactions, Conditions, and Environmental Effects. Remaining work is a second-pass completeness check, including action edge cases, hazard quantities, and presentation-level wording. The branch remains in development; this is not a release sign-off.


Second-pass verified corrections:
- **Movement:** restored the official rule that movement can be split before and after an action, Bonus Action, or Reaction taken on the same turn. The previous pass had incorrectly removed Reaction from this list. Also restored the special case: if a creature somehow ends its turn in another creature's space, it has the Prone condition unless Tiny or larger than that creature.
- **Dash:** included the option to use a special Speed, such as Fly or Swim, instead of normal Speed when calculating extra movement.
- **Help:** added the Help action's use to stabilize a creature at 0 Hit Points (DC 10 Wisdom (Medicine) check).
- **Opportunity Attacks:** clarified that teleportation doesn't provoke, and that forced movement not using the target's movement, action, Bonus Action, or Reaction doesn't provoke.
- **Bonus-action spellcasting:** corrected the summary to the 2024 rule: only one spell slot can be expended to cast a spell on a turn. This is not the 2014 restriction against casting another spell except an action cantrip.

Sources: D&D Beyond 2024 Basic Rules — Rules Glossary and Playing the Game; D&D Beyond 2024 Basic Rules — Spells.

- **Attack / Unarmed Strike:** added the three Unarmed Strike options (damage, grapple, shove), including the saving throw DC and free-hand/size requirement for grappling.


## Conditions and Environmental Effects audit — December 2026

Cross-checked all 15 condition entries and all environmental entries against the official 2024 Rules Glossary.

Corrections:
- Grappled: distinguished the general grapple escape DC (set by the effect) from the Unarmed Strike formula; retained the action/check and automatic end conditions in the detail.
- Invisible: clarified that its Advantage/Disadvantage attack benefits do not apply against a creature that can somehow see the Invisible creature.
- Petrified: removed the unsupported claim that the creature is unaware of its surroundings; the official condition states transformation, Incapacitated, Speed 0, attack/save effects, Resistance, and Poisoned immunity.
- Malnutrition: added the complete food-needs-by-size values, including Gargantuan (64 pounds).

Verified without changes:
- All 15 condition names and their main effects.
- Exhaustion's six-level progression and recovery.
- Burning damage and extinguishing methods.
- Dehydration thresholds and water requirements.
- Falling damage cap, Prone result, and liquid landing Reaction.
- Suffocation breath duration, Exhaustion timing, and recovery.
- Light, obscuration, cover, Darkvision, Blindsight, Tremorsense, and Truesight summaries.

Primary source: [2024 Rules Glossary](https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary), including the entries for each condition, hazard, sense, and cover.

- **Cover terminology:** changed the entry label from “Full Cover” to the official 2024 term, “Total Cover.”


## Full rules recheck — cross-section corrections and open verification

A fresh read of all six committed modules was compared against the D&D Beyond 2024 Basic Rules Rules Glossary and Playing the Game chapter.

Confirmed correction:
- **Help and first aid:** the Help action assists ability checks and attack rolls, and can be used to stabilize a creature at 0 Hit Points (DC 10 Wisdom (Medicine) check). The “Knocking Out a Creature” rule separately allows an action to administer first aid to a creature made Unconscious instead of being reduced to 0 Hit Points; a successful DC 10 Wisdom (Medicine) check ends that condition early. The quick-reference distinguishes these two situations.

Errata scope:
- Later PHB errata is intentionally outside the scope of this project pass. The quick reference follows the 2024 Basic Rules wording.

Other module entries were reviewed against the retrieved glossary text. This is a rules-content recheck, not the final structural/completeness audit.


## Second-pass completeness check — December 2026

Corrections from the second-pass review:
- **Help:** restored the 2024 Basic Rules use of Help to stabilize a creature at 0 Hit Points (DC 10 Wisdom (Medicine) check), and clarified the separate first-aid procedure for a creature knocked Unconscious by a melee attack.
- **Prone:** added the restriction that a creature with Speed 0 can't drop Prone voluntarily or stand up.

Errata is intentionally excluded from this pass. The reference follows the 2024 Basic Rules wording.
