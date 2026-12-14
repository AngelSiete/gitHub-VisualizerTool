import { type Repository } from '@/types';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { calculatePopularLanguages } from '@/utils';

export default function UsedLangugaes({repositories} : {repositories: Repository[]}) {
    const popularLang = calculatePopularLanguages(repositories)
    const chartConfig = {
        language:{
            label: 'Language',
            color: '#2563eb'
        }
    } satisfies ChartConfig;
  return (
    <div>
        <h2 className="text-2xl font-semibold mb-4">Used Languages</h2>
        <ChartContainer config={chartConfig} className='h-100 w-full'>
            <BarChart accessibilityLayer data={popularLang}>
                <CartesianGrid vertical={false}/>
                <XAxis dataKey='language' tickLine={false} tickMargin={10}/>
                <YAxis dataKey='count' />
                <ChartTooltip content={<ChartTooltipContent/>}/>
                <Bar dataKey='count' fill='#2563eb' radius={4}/>
            </BarChart>
        </ChartContainer>
    </div>
  )
}
