# SmartChoiceModal

CV Elevator's version of the template recommendation that opens over the picker (Resumedone, Dream Resume and Elegant CV use **RecommendModal**).

- 880×534, white, radius 16, two equal panes.
- Left pane `cvelevator-cta-tint` (orange at 10%), 40px side padding, vertically centered:
  - chip "Smart Choice" `cvelevator-cta` #ffa41c, radius 50, padding 4×8, sparkle icon + SemiBold 14/16 white;
  - title Gilroy Bold 24/32 `text-body-strong`;
  - three benefits Medium 16/24 with a 16px orange check dot;
  - CTA "Use this template" 360×50, radius 4, `cvelevator-cta`, SemiBold 18 white;
  - "Browse other templates" Medium 16 `link-muted` #575e6f.
- Right pane: the Budapest preview on a tilted blue backing card, with the corner ribbon in orange and the PDF / WORD format tags.
- The picker behind uses the **PickerStepper** (see TemplatePicker README) and the title "Select Your Template" in Avenir 36/43 #202023.
- White on `cvelevator-cta` (chip, CTA) is 1.99:1 and fails AA; kept to match CV Elevator.
