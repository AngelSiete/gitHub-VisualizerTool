import { Repository } from "@/types"
import { calculatePopularLanguages } from "@/utils"

export default function UsedLangugaes({repositories} : {repositories: Repository[]}) {
    const popularLang = calculatePopularLanguages(repositories)
    console.log(popularLang)
  return (
    <div>UsedLangugaes</div>
  )
}
