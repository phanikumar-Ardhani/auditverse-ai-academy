<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture
- Sample content lives in `src/data/` as typed arrays; swap for backend queries later while keeping the types as the contract.
- Sidebar items are defined once in `src/config/navigation.ts`; every item must have a matching route file.
- Shared UI primitives live in `src/components/kit.tsx`; the app shell wraps `<Outlet />` in `__root.tsx`.
- Unbuilt features (AI, uploads, auth, persistence) must be labelled as not yet available, never faked.
- Existing app pages live under the client-only `_authenticated` layout with unchanged URLs; `/auth` remains public so email confirmation can hydrate before navigation.
- A single AuthProvider subscribes to identity transitions; protected server mutations use requireSupabaseAuth and user-scoped RLS, never user-supplied owner IDs or role writes.
- Profiles are created by the existing signup trigger and display names are updated through a validated server function; user_roles is read-only to app users.
- Password recovery is handled at the public auth page; only the single AuthProvider's verified PASSWORD_RECOVERY event unlocks password updates, never a URL flag or ordinary sign-in session.
