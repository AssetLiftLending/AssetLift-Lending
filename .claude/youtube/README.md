# YouTube skills

Six skills that draft YouTube scripts, titles, descriptions, chapters, Shorts and edit lists. They
write text only. Nothing here uploads or publishes, and nothing here touches the website.

| Command | Use it for |
| --- | --- |
| `/yt-script` | Turn a topic or blog post into a video script |
| `/yt-package` | Check a title and thumbnail text together |
| `/yt-seo` | Write the description and tags |
| `/yt-chapters` | Turn a transcript into chapters (uses the parser in `yt-edit`) |
| `/yt-shorts` | Find Shorts inside a longer video |
| `/yt-edit` | List the pauses, filler and retakes to cut |

`voice.md` holds the AssetLift voice and claims rules that every skill reads.

Source: https://github.com/jakeschincariol/youtube-agent-skill at commit `a2feb21`, MIT (see
`LICENSE`). Changes from the original: the voice file path points to this folder, and each skill has an
"AssetLift rules" section. The Python tools and hook formulas are unmodified.
