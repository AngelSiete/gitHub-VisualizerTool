import { Repository } from "@/types";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { calculateMostForkedRepos } from "@/utils";


export default function ForkedRepos({repositories} : {repositories: Repository[]}) {
    const mostForkedRepos = calculateMostForkedRepos(repositories)
    const chartConfig = {
        language:{
            label: 'forked',
            color: '#fbba2b'
        }
    } satisfies ChartConfig;
  return (
     <div>
        <h2 className="text-2xl font-semibold mb-4">Forked Repositories</h2>
        <ChartContainer config={chartConfig} className='h-100 w-full'>
            <BarChart accessibilityLayer data={mostForkedRepos}>
                <CartesianGrid vertical={false}/>
                <XAxis dataKey='repo' tickLine={false} tickMargin={10}/>
                <YAxis dataKey='count' />
                <ChartTooltip content={<ChartTooltipContent/>}/>
                <Bar dataKey='count' fill='#fbba2b' radius={4}/>
            </BarChart>
        </ChartContainer>
    </div>
  )
}

