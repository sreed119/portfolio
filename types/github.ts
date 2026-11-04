// types/github.ts
import type { Endpoints } from '@octokit/types';

// The full array returned by the public events endpoint
export type PublicEventsResponse =
  Endpoints['GET /users/{username}/events/public']['response']['data'];

// A single event element inside that array
export type GitHubEvent = PublicEventsResponse[number];