# Webhook Playground Integration

This component provides a real-time webhook testing interface integrated with the HakunaHook backend API.

## Features

- ✅ **Real-time webhook capture** - Automatically polls for new webhooks every 2 seconds
- ✅ **Session persistence** - Sessions are stored in localStorage and reused until expired
- ✅ **Session management** - Creates unique webhook URLs for testing
- ✅ **Request inspection** - View headers, query params, body, IP, user agent, etc.
- ✅ **TypeScript generation** - Auto-generate TypeScript interfaces from webhook payloads
- ✅ **Copy to clipboard** - Copy webhook URL, body, or TypeScript types
- ✅ **Clear logs** - Delete all webhook logs for a session
- ✅ **Manual refresh** - Force refresh webhook logs on demand
- ✅ **New session** - Create a new session manually when needed

## API Integration

The component uses the REST API client located at `@/lib/playground-api.ts` which connects to:

```
http://localhost:3000/playground
```

### Endpoints Used

- `POST /playground/session` - Create a new webhook session
- `GET /playground/logs/:sessionId` - Fetch webhook logs (polled every 2s)
- `DELETE /playground/logs/:sessionId` - Clear all logs for a session

## Configuration

Set the API URL in your `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Usage

The component automatically:
1. Checks localStorage for an existing session on mount
2. If a valid session exists (not expired), reuses it
3. If no session or expired, creates a new session
4. Displays the unique webhook URL
5. Polls for new webhook requests every 2 seconds
6. Auto-selects the first webhook when it arrives

Users can:
- Copy the webhook URL to test with external services
- Click any webhook in the list to view details
- Refresh manually using the Refresh button
- Create a new session using the New button (clears old session)
- Clear all logs using the Clear button
- Copy webhook body or TypeScript types to clipboard

## Session Persistence

Sessions are stored in `localStorage` with the key `playground_session_id`. The component:
- Reuses existing sessions across page refreshes
- Validates session expiration using the `expiresAt` field
- Automatically creates a new session if the stored one is expired or invalid
- Clears localStorage when creating a new session manually

## Event Name Detection

The component intelligently detects webhook sources:
- **GitHub** - Detects `x-github-event` header
- **Stripe** - Detects `stripe-signature` header
- **Slack** - Detects `x-slack-signature` header
- **Generic** - Falls back to `body.type`, `body.event`, or `METHOD /path`

## TypeScript Types

The component includes a TypeScript interface generator that creates type definitions from webhook payloads, making it easy to integrate webhooks into your codebase.
