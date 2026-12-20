# Email/password signup without confirmation emails

The signup form now asks only for email and password. When Supabase returns a real session it opens `/user` immediately. There is no unconditional “check your email” screen, and a response without a session is never treated as successful login.

## Required hosted-project setting

Open https://supabase.com/dashboard/project/tirskkxhpgwtgbivwunf/auth/providers and find the **Email** provider / **Confirm email** option. Set **Confirm email** off and save. Keep email/password signup enabled. Supabase describes the setting at https://supabase.com/docs/guides/auth/general-configuration.

This session has only the public project key, which cannot change hosted authentication configuration. Read-only settings inspection confirmed the project still requires confirmation at the time of this change. The hosted switch has not been changed by the code edit.

With confirmation disabled, Supabase automatically confirms newly registered email identities and returns a session. This is provider approval for sign-in, not evidence that the user owns the email address. Report credibility and private ownership evidence still require team review; public signup never grants staff privileges.

Existing accounts waiting for confirmation may still need owner action through Supabase Authentication → Users. Do not delete their associated case records or change private-case access to bypass login. Never put a service-role key into browser code or chat.

Earlier documentation requiring a confirmation email is superseded for ordinary signup. Password recovery and invited-staff acceptance remain separate flows. No hosted authentication setting or existing account was modified by this change; no test emails/accounts were created. Tests mock provider responses to verify immediate navigation with a session and safe handling without one.
