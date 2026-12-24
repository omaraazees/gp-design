# CvlArticleList

The "Most popular articles" card of the CV-Lite help center: a title, rows of article links with a right caret, and a "Show all" toggle.

- Card white, radius 8 (live), shadow `0 4px 15px rgba(95,95,95,.07)`, 800px wide on live.
- Title SemiBold 18/27 `text-primary_alt` (#282B32).
- Row: 52px link, Medium 16/24 `text-primary`, top hairline `inset 0 1px 0 #F0F1F6` (`card-border`), caret 16px #9C9CB5, mirrored in RTL.
- "Show all N articles": SemiBold 14 brand blue with a caret that turns when open. Use 14px or larger: brand blue on white is 3.5:1.
- Each row is one `<a>`; never make the row a div with a click handler.
- Source: help.cv-lite.com, 14 Dec 2026.
