# TemplatePicker

Template picker (Create New): page title, a grid of template cards and a "Skip this step" link.

- Title 36px bold `picker-title`, subtitle 22px medium.
- **Card** `.fef-tcard`: official preview image, name 16px medium, format tags `.fef-tag` (WORD, PDF: 24px, `format-tag-bg`). Selected or hovered card gets a 2px brand border and the full-width **Select** button `.fef-tcard__select` (`picker-select`, 57px, radius 3) over the image.
- **Ribbon** `.fef-ribbon` across the top-right corner: a 45° band, Gilroy Medium 12px white. Three variants, all measured on the live picker: "Most Popular" `badge-popular` #37b982 with a small badge icon (Budapest), `.fef-ribbon--recommended` `badge-recommended` #ffab00 (Vienna), `.fef-ribbon--new` `badge-new` #1688fe (Riga).
- Previews always come from *Template previews*; never rebuild them.
- **Picker stepper** (CV Elevator and Elegant CV only), under the page title: three 32px circles joined by 2px bars. Upcoming steps `picker-step-idle` #c4c4c7 with a white Medium 17/24 number; done steps fill `cvelevator-cta` with a white check (CSS `.fef-psteps`). CV Elevator and Elegant CV set the page title "Select Your Template" in Avenir 36/43 #202023; the hint line "To get started, select a resume template below." is Medium 20/32 with a "Skip this step" pill (white, radius 100, brand-blue SemiBold 16).
- After choosing, Elegant CV and CV Elevator open **PhotoPrompt**; CV Elevator opens **SmartChoiceModal** in place of **RecommendModal**.
