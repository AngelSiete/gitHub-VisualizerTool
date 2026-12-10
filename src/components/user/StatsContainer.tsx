import StatsCard from "./StatsCard";

type StatsContainerProps = {
  totalRepos: number;
  followers: number;
  following: number;
  gists: number;
};

export default function StatsContainer({
  totalRepos,
  followers,
  following,
  gists,
}: StatsContainerProps) {
  return <div className="grid grid-cols-1 md:grid-cols-2 xl-grid-cols-4 gap-2 mb-8">
    <StatsCard title="Repositories" count={totalRepos} />
    <StatsCard title="Followers" count={followers} />
    <StatsCard title="following" count={following} />
    <StatsCard title="gists" count={gists} />
  </div>;
}
