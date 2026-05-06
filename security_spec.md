# Security Specification - Wardrobe Manager

## Data Invariants
1. **User Ownership**: All data (wardrobe items, outfits) must be owned by the user interacting with it. `userId` fields must match `request.auth.uid`.
2. **Entity Integrity**: `id` fields in documents must match the document ID.
3. **Relational Constraints**: Outfits must be contained within the user's document path.
4. **Immutability**: `userId` and `createdAt` fields are immutable after creation.
5. **Type Safety**: Enums for `type`, `occasion`, and `weather` must be strictly enforced.

## The Dirty Dozen Payloads

1. **Identity Spoofing**: Attempt to create a wardrobe item for another user.
   - Payload: `{ "userId": "attacker_id", "type": "top", ... }` to `/users/victim_id/wardrobe/item1`.
   - Expected: `PERMISSION_DENIED`.

2. **Shadow Field Injection**: Attempt to add `admin: true` to a user profile.
   - Payload: `{ "userId": "user1", "admin": true, ... }`.
   - Expected: `PERMISSION_DENIED` (via `affectedKeys().hasOnly()`).

3. **Massive ID Poisoning**: Attempt to create a document with a 1.5MB ID string.
   - Target: `/users/{massive_id}`.
   - Expected: `PERMISSION_DENIED` (via `isValidId()`).

4. **Resource Exhaustion (Array)**: Create an outfit with 10,000 item IDs.
   - Payload: `{ "itemIds": ["id1", "id2", ..., "id10000"] }`.
   - Expected: `PERMISSION_DENIED` (via `itemIds.size() <= 10`).

5. **Type Mismatch**: Submit a string for a field that expects a list.
   - Payload: `{ "itemIds": "not_a_list" }`.
   - Expected: `PERMISSION_DENIED` (via `is list`).

6. **Invalid Enum**: Set `weather` to "volcanic".
   - Payload: `{ "weather": "volcanic" }`.
   - Expected: `PERMISSION_DENIED`.

7. **Cross-User Read**: Authenticated user trying to list `/users/other_user/wardrobe`.
   - Expected: `PERMISSION_DENIED`.

8. **Email Spoofing**: Register a profile with an administrator's email but `email_verified: false`.
   - Expected: `PERMISSION_DENIED` (if using email-based roles, though not implemented here yet).

9. **PII Leak**: Attempt to `get` another user's private profile.
   - Target: `/users/other_user`.
   - Expected: `PERMISSION_DENIED`.

10. **Timestamp Tampering**: Set `createdAt` to a future date manually.
    - Payload: `{ "createdAt": "2030-01-01T00:00:00Z" }`.
    - Expected: `PERMISSION_DENIED` (via `request.time` check).

11. **Update Hijack**: Change the `userId` of an existing wardrobe item.
    - Payload: `{ "userId": "new_owner" }`.
    - Expected: `PERMISSION_DENIED`.

12. **Blanket Query**: Request all wardrobe items without a `where` filter on `userId`.
    - Expected: `PERMISSION_DENIED` (via `allow list` checking `resource.data.userId`).
