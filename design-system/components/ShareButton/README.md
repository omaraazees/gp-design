# ShareButton

Share action in the dark preview top bar (next to Download), from the [Resumedone - Share feature](https://claude.ai/artifact/7PWjdN8irC9kzZoJ2poFVG) project.

- 44px tall, padding 0 14px 0 12px, radius 4px, 1px border `rgba(255,255,255,0.24)` on `#0E121D`, text `#F0EFEF`.
- Label: 16px bold caps, 0.35px tracking, system font stack, same as the live Download button. Phosphor `share-network` 20px, gap 8px.
- States: hover adds `rgba(255,255,255,0.1)` fill (pointer devices only), keyboard focus is a 2px white outline with 2px offset (white, not the navy `focus-ring`, because it sits on the dark bar), press scales to 0.97.
- Same button for free and subscribed users: no lock and no Premium tag. Free users go to pricing on tap.
