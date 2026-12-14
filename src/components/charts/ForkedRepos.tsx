import { Repository } from "@/types";
import { calculateMostForkedRepos } from "@/utils";


export default function ForkedRepos({repositories} : {repositories: Repository[]}) {
    const mostForkedRepos = calculateMostForkedRepos(repositories)
    console.log(mostForkedRepos)
  return (
    <div>ForkedRepos</div>
  )
}

