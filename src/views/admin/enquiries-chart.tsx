'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'

const config = { enquiries: { label: 'Enquiries', color: '#fdbd4b' } } satisfies ChartConfig

export default function EnquiriesChart({ data }: { data: { day: string; enquiries: number }[] }) {
  return (
    <ChartContainer config={config} className='h-64 w-full'>
      <BarChart data={data} margin={{ left: -20 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey='day' tickLine={false} axisLine={false} tickMargin={8} interval='preserveStartEnd' />
        <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey='enquiries' fill='var(--color-enquiries)' radius={6} />
      </BarChart>
    </ChartContainer>
  )
}
