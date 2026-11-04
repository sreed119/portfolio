import type { GitHubEvent, PublicEventsResponse } from '@/types/github';

interface ActivityListProps {
  events: PublicEventsResponse;
}

export default function ActivityList({ events }: ActivityListProps) {
  if (!events || events.length === 0) {
    return <p className="text-gray-500">No recent public activity found.</p>;
  }

  const activityCounts = events.reduce<Record<string, number>>((counts, event) => {
    const activity = getActivityLabel(event);
    counts[activity] = (counts[activity] || 0) + getActivityCount(event);
    return counts;
  }, {});

  const activityOrder = [
    'commit',
    'pull request',
    'pull request reviewed',
    'branch created',
    'fork',
    'issues',
    'repository starred',
    'other activity',
  ];

  return (
    <ul className="course-list">
      {activityOrder.filter((activity) => activityCounts[activity]).map((activity) => (
        <li key={activity}>
          <span className="activity-summary-count">{activityCounts[activity]}</span>
          <span className="activity-summary-label">
            {formatActivityLabel(activity, activityCounts[activity])}
          </span>
        </li>
      ))}
    </ul>
  );
}

function getActivityLabel(event: GitHubEvent): string {
  switch (event.type) {
    case 'PushEvent':
      return 'commit';
    case 'PullRequestReviewEvent':
      return 'pull request reviewed';
    case 'PullRequestEvent':
      return 'pull request';
    case 'CreateEvent':
      return 'branch created';
    case 'WatchEvent':
      return 'repository starred';
    case 'IssuesEvent':
      return 'issues';
    case 'ForkEvent':
      return 'fork';
    default:
      return 'other activity';
  }
}

function getActivityCount(event: GitHubEvent): number {
  if (event.type === 'PushEvent') {
    return getCommitCount(event.payload);
  }

  return 1;
}

function getCommitCount(payload: unknown): number {
  if (
    typeof payload === 'object' &&
    payload !== null &&
    'commits' in payload &&
    Array.isArray(payload.commits)
  ) {
    return payload.commits.length || 1;
  }

  return 1;
}

function formatActivityLabel(activity: string, count: number): string {
  if (activity === 'commit') {
    return `commit${count === 1 ? '' : 's'} pushed`;
  }

  if (activity === 'branch created') {
    return `branch${count === 1 ? '' : 'es'} created`;
  }

  if (activity === 'pull request') {
    return `pull request${count === 1 ? '' : 's'} opened`;
  }

  if (activity === 'pull request reviewed') {
    return `pull request${count === 1 ? '' : 's'} reviewed`;
  }

  if (activity === 'issues') {
    return `issue${count === 1 ? '' : 's'} reported`;
  }

  if (activity === 'repository starred') {
    return `repositor${count === 1 ? 'y' : 'ies'} starred`;
  }

  if (activity === 'fork') {
    return `${count === 1 ? 'repository' : 'repositories'} forked`;
  }

  if (activity === 'other activity') {
    return `other activit${count === 1 ? 'y' : 'ies'}`;
  }

  return `${activity}${count === 1 ? '' : 's'}`;
}