import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { ResourceList } from './ResourceList.js';

type Standing = { teamName: string; totalPoints: number; rank: number };

const loadLeaderboard = () => getJson<{ leaderboard: Standing[] }>('/api/leaderboard').then((data) => data.leaderboard);

export default function Leaderboard() {
  return <CapabilityCard title="Leaderboard" description="Compare team point totals.">
    <ResourceList name="leaderboard" emptyText="No rankings yet." load={loadLeaderboard}
      itemKey={(standing) => standing.rank}
      renderItem={(standing) => `#${standing.rank} ${standing.teamName}: ${standing.totalPoints} points`} />
  </CapabilityCard>;
}
