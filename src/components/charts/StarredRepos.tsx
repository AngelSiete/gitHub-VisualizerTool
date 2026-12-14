import { Repository } from "@/types"
import { calculateMostStarredRepos } from "@/utils"

export default function StarredRepos({repositories} : {repositories: Repository[]}) {
    const mostStarredRepos = calculateMostStarredRepos(repositories)
    console.log(mostStarredRepos)
  return (
    <div>StarredRepos</div>
  )
}
