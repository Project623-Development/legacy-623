# Smart Workout Vault — approved December 8, 2026

Priority: before public launch. Planned Supabase integration, not yet implemented.

- Secure individual authentication and account recovery.
- Cloud backup of workouts, actual sets/reps/weights, feedback, check-ins and progression decisions.
- Cross-device synchronization and offline queue with conflict handling and duplicate prevention.
- Consent-based migration of existing local records; preserve local data until backup and restore are verified.
- Per-user row-level security and private storage for any future media backup; no secret keys in public client.
- Account export/deletion, clear backup status, and two-account isolation tests.
- Preserve 14-day progression history and user approval requirements.

Implementation gates: confirm Supabase project and costs; review current docs; design schema and access policies; integrate authentication and sync; test migration, restore, offline behavior and isolation on iPhone before public launch.
