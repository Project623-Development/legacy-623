# LEGACY 623 — December 8 development notes

- Optional workout import: paste externally generated plans, review and edit before adding to checklist; retain existing planner.
- Reorder exercises, including newly added exercises. Required mobile interaction: touch and hold a drag handle, then slide the exercise continuously up or down through multiple positions (auto-scroll as needed), release to drop. Keep accessible arrow controls as an alternative; preserve data and persist the chosen order.
- Track individual completed sets (not individual repetitions), actual reps and resistance. Make completed rows clearly green with checkmarks and highlight the next unfinished set; persist progress.
- Smart Set Feedback: for the penultimate and final sets of each exercise, offer optional easy/moderate/hard/very hard choices and a free-text note: “How did that set feel? Please describe your experience.” Store each set's feedback independently; do not duplicate prompts for a single-set exercise.
- Home workout mode using available household equipment and resistance.
- Smart Victory Poster: after Finish & Save Workout, offer Yes/Create My Poster or Maybe Later. Prompt for optional post-workout self-portraits and optional current weight. Allow independent skipping, multiple photos, selectable color themes (red/black default), preview, regeneration, export to phone, personal gallery, sharing, and creation from historical workouts. Use actual workout statistics and optional motivational text.
- Beta tester onboarding: clean personal libraries and history; no developer test media. Current source uses browser localStorage and IndexedDB. Reinstall test reported empty video library; other data sections and fresh-device isolation remain to be verified. Do not clear existing users' data.
- Existing video compilation and color theme features require device testing. Secure accounts and cloud sync are not established by this note.

These are development requirements, not a claim of implementation or testing. Prioritize privacy verification before distributing tester access.
