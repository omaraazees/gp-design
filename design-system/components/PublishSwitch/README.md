# PublishSwitch

On/off switch for "Publish as a .cv website" in **ShareModal**. From the [Resumedone - Share feature](https://claude.ai/artifact/7PWjdN8irC9kzZoJ2poFVG) project.

- Track 35 x 20, radius full, on `#1688FE`, off `#BFC5D6`. Knob 14px white with `0 1px 2px rgba(20,20,31,0.2)`, moves 15px.
- The visible switch sits in a 44 x 44 hit area; the real control is a visually hidden `<input type="checkbox" role="switch">` labelled by the option title.
- Focus: the system `focus-ring` (2px `#1D2C43`, 2px offset).
- Off hides the website field and shows one line instead: "Off. Turn it on to publish your resume at emily-carter.cv."
- Same proportions as **Toggle**; use this one when the switch is the trailing control of a card row, Toggle when it sits next to its own label.
