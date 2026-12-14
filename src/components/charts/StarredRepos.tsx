import { Repository } from "@/types"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { calculateMostStarredRepos } from "@/utils"

export default function StarredRepos({repositories} : {repositories: Repository[]}) {
    const mostStarredRepos = calculateMostStarredRepos(repositories)
    const chartConfig = {
        language:{
            label: 'popular',
            color: '#e11c47'
        }
    } satisfies ChartConfig;
  return (
     <div>
        <h2 className="text-2xl font-semibold mb-4">Popular Repositories</h2>
        <ChartContainer config={chartConfig} className='h-100 w-full'>
            <BarChart accessibilityLayer data={mostStarredRepos}>
                <CartesianGrid vertical={false}/>
                <XAxis dataKey='repo' tickLine={false} tickMargin={10}/>
                <YAxis dataKey='stars' />
                <ChartTooltip content={<ChartTooltipContent/>}/>
                <Bar dataKey='stars' fill='#e11c47' radius={4}/>
            </BarChart>
        </ChartContainer>
    </div>
  )
}
