# Security Specification & Confidentiality Invariants

## 1. Data Invariants
1. **Strict Confidentiality of Survivors**: A survivor's private vault (`users/{uid}/private/*`), safety plans (`users/{uid}/safety_plans/*`), incident reports (`reports/*`), and SOS alerts (`sos_alerts/*`) are NEVER readable by other survivors or unverified users.
2. **Scoped Agency Dispatch**: Police responders can ONLY read/list reports or SOS alerts where `notifyPolice == true`. Health Center responders can ONLY read/list reports or SOS alerts where `notifyHealthCenter == true`. Private-only reports (`notifyPolice == false && notifyHealthCenter == false`) remain visible strictly to the survivor owner.
3. **No Self-Assigned Privileged Roles**: Users cannot self-assign `police` or `health_center` verified status without a valid admin-issued `responder_codes` document or direct Admin approval (`nigistbekele23@gmail.com`, `email_verified == true`).
4. **Immutable Ownership & Temporal Integrity**: `uid`, `survivorId`, and `createdAt` cannot be modified after creation; `createdAt` and `updatedAt` must equal `request.time`.
5. **Terminal State Locking**: Once an `IncidentReport` reaches `status == 'resolved'` or an `SosAlert` reaches `status == 'resolved'` or `'cancelled'`, responders can no longer mutate it (only Admin override is permitted).
6. **Zero Shadow Fields & Bounded Strings**: Every document creation enforces `keys().hasAll(...)` and `keys().hasOnly(...)`; every update enforces `affectedKeys().hasOnly(...)` alongside full entity validation.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. Survivor A attempts to `get` or `list` Survivor B's `reports` -> `PERMISSION_DENIED`.
2. Unverified user self-assigns `role: 'police', verificationStatus: 'verified'` without a valid `responder_codes` doc -> `PERMISSION_DENIED`.
3. Police responder attempts to read a `private_only` report (`notifyPolice: false, notifyHealthCenter: false`) -> `PERMISSION_DENIED`.
4. Health Center responder attempts to read a Police-only SOS alert (`notifyPolice: true, notifyHealthCenter: false`) -> `PERMISSION_DENIED`.
5. Responder attempts to overwrite `description` or `survivorId` during a status update -> `PERMISSION_DENIED`.
6. User injects a shadow field `isAdmin: true` into `users/{uid}` -> `PERMISSION_DENIED`.
7. Attacker submits a 2KB string as `reportId` -> `PERMISSION_DENIED` (blocked by `isValidId`).
8. User supplies a forged `createdAt` timestamp from the past -> `PERMISSION_DENIED` (`request.time` check).
9. Responder attempts to reopen a `'resolved'` report without Admin privileges -> `PERMISSION_DENIED`.
10. Unverified email account matching admin email attempts admin write (`email_verified: false`) -> `PERMISSION_DENIED`.
11. Survivor A attempts to read Survivor B's `users/{B}/private/vault` -> `PERMISSION_DENIED`.
12. Responder attempts to list `responder_codes` to harvest agency codes -> `PERMISSION_DENIED`.
