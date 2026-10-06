---
name: Skill visibility
description: Distinguishes project-local skill discovery from Workspace Skills picker registration.
---

Do not promise that copying skills into `.agents/skills/` makes them appear in the Workspace Skills picker.

**Why:** Local skill search discovered installed skills while the user still could not see them in the picker. Replit's official Skills documentation distinguishes project-level files from the workspace library.

**How to apply:** Verify local discovery with skill search. For workspace picker visibility, direct the user to GitHub import: + → Use a skill, enter the public repository URL, Preview skills, select skills, Import. Alternatively, save a project skill to the workspace through Agent Skills → Project skills → Save to workspace. Do not claim a refresh registers project files.
