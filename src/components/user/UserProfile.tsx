import { useQuery } from "@apollo/client";
import { GET_USER } from "@/queries";
import { UserData } from "@/types";
import UserCard from "./UserCard";
import StatsContainer from "./StatsContainer";
import ForkedRepos from "../charts/ForkedRepos";
import StarredRepos from "../charts/StarredRepos";
import UsedLangugaes from "../charts/UsedLangugaes";
import Loading from "./Loading";

export default function UserProfile({ username }: { username: string }) {
  const { data, loading, error } = useQuery<UserData>(GET_USER, {
    variables: { login: username },
  });
  if (loading) return <Loading/>;
  if (error) return <h2 className="text-xl">Error: {error.message} </h2>;
  if (!data) return <h2 className="text-xl">User Not Found</h2>;
  const {
    avatarUrl,
    name,
    bio,
    url,
    repositories,
    followers,
    following,
    gists,
  } = data.user;
  return (
    <div>
      <UserCard avatarUrl={avatarUrl} name={name} bio={bio} url={url} />
      <StatsContainer
        totalRepos={repositories.totalCount}
        followers={followers.totalCount}
        following={following.totalCount}
        gists={gists.totalCount}
      />
      {repositories.totalCount > 0 && (
        <div className="grid md:grid-cols-2 gap-4">
          <UsedLangugaes repositories={repositories.nodes} />
          <ForkedRepos repositories={repositories.nodes} />
          <StarredRepos repositories={repositories.nodes} />
        </div>
      )}
    </div>
  );
}
