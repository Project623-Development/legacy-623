# LEGACY 623 — Next Update List

Separate from the December 9 update batch Bobbie is already coding. Roadmap only; do not add to the current build.

## 1. Opt-in recording submissions for LEGACY 623 advertising

- Recording a video or choosing to keep it in LEGACY 623 does not share it with LEGACY 623 or grant advertising permission. Keep saved recordings on the user's device by default; do not upload or collect all recordings centrally.
- Offer a separate, optional action such as **Share a video with LEGACY 623 for advertising**. Let users preview and select the exact clip(s) they want to submit. No preselected clips or consent boxes.
- Before sending, explain the intended promotional use and where the clip could appear. Require explicit confirmation for the selected clip(s). Skipping or declining must not affect recording, saving, or any other app feature.
- Only selected and confirmed clips are transferred, into a restricted review queue, not a public feed. Submission does not automatically publish a clip. Define retention, how users can contact LEGACY 623 to withdraw permission, and eligibility/consent for anyone else visible before releasing the feature.

## 2. At-home workout programs for guardians and dancers

Add home workout plans and program choices for guardians and dancers in LEGACY 623 only. Proposed choices in the existing Home Workout flow: Guardian Fitness, Dancer Conditioning, and Guardian & Dancer Together, alongside General Fitness. Keep the existing workflow available. No READY 623 integration or data sharing.

## 3. Tailored home workout generator — proposed design

Support generating at-home plans for guardians and dancers. For future review, consider tailoring by participant, time available, ability, and equipment on hand. Specific presets, filters, and launch scope are not finalized.

## 4. Home Workout duration selection

When a user taps a preset duration, immediately highlight only that choice in red, with a clear selected state that does not rely on color alone. Selecting another duration returns the previous choice to its default appearance. Keep the minute value below in sync; custom entry should not leave a mismatched preset highlighted. Home Workout only. Notes for a future update; do not implement in the current build.

## 5. Help, Contact and LEGACY updates

Add Help and Contact buttons. Use rhythm623@gmail.com for Contact and [@alvinramirezdance623](https://www.instagram.com/alvinramirezdance623/) for LEGACY news. Placement and Help contents are not finalized.

## 6. Finish the poster, then complete the post-workout check-in

After generating/saving the accomplishment poster, Done or Finish opens the existing post-workout questions. Only after saving that check-in should the app return to the initial Home Workout / Gym Session screen. This replaces the earlier direct-to-home idea. Preserve saved workout and poster data. For QA, carry the exact saved workout ID through this flow and test with two unfinished check-ins; repeated taps must not duplicate workouts. Test returning from a canceled export without implying a share succeeded.

## 7. Post-workout selfie picker on iPhone

Investigate the reported failure of Current selfie / Choose File in Post-Workout Check-In, separate from the poster's photo picker. Keep the selfie optional. Verify camera, photo library, preview, cancel, and saving with and without a photo in iPhone Safari and the installed web app. Cause not yet confirmed.

## 8. Collapse Add an Exercise on populated Today’s Workout

Once Today’s Workout has exercises, show **Add an Exercise** as a compact, collapsed control. Tap to expand the form; collapse it again only after a successful add. Keep entered values available if validation fails, and leave a clear first-add path when the workout is empty. This applies to the shared Today’s Workout form, not individual exercise rows. Preserve all existing sets, loads, and completion state. Verify the newly added exercise and prior progress survive reload.
