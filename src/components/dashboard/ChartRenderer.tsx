"use client"

import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Area,
  AreaChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from "recharts"

import type { ChartInfo } from "@/lib/types"
import { ChartTooltipContent } from "@/components/ui/chart"


interface ChartRendererProps {
  chartInfo: ChartInfo
  data: Record<string, any>[]
}

export default function ChartRenderer({ chartInfo, data }: ChartRendererProps) {
    const yKey = chartInfo.y_axis[0];

    const renderChart = () => {
        switch (chartInfo.chart_type) {
            case "bar":
              return (
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis
                    dataKey={chartInfo.x_axis}
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} fontSize={12} />
                  <Tooltip cursor={{ fill: 'hsl(var(--secondary))' }} content={<ChartTooltipContent />} />
                  <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
                  {chartInfo.y_axis.map((key, index) => (
                    <Bar
                      key={key}
                      dataKey={key}
                      fill={`var(--chart-${(index % 5) + 1})`}
                      radius={[4, 4, 0, 0]}
                    />
                  ))}
                </BarChart>
              )
            case "line":
              return (
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false}/>
                  <XAxis
                    dataKey={chartInfo.x_axis}
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} fontSize={12} />
                  <Tooltip cursor={{ strokeDasharray: '3 3', stroke: 'hsl(var(--border))' }} content={<ChartTooltipContent />} />
                  <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
                  {chartInfo.y_axis.map((key, index) => (
                    <Line
                      key={key}
                      type="monotone"
                      dataKey={key}
                      stroke={`var(--chart-${(index % 5) + 1})`}
                      strokeWidth={2}
                      dot={{
                        r: 4,
                        fill: `var(--chart-${(index % 5) + 1})`,
                      }}
                      activeDot={{
                        r: 6
                      }}
                    />
                  ))}
                </LineChart>
              )
            case "area":
              return (
                <AreaChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false}/>
                  <XAxis
                    dataKey={chartInfo.x_axis}
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} fontSize={12} />
                  <Tooltip cursor={false} content={<ChartTooltipContent />} />
                  <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
                  {chartInfo.y_axis.map((key, index) => {
                    const color = `var(--chart-${(index % 5) + 1})`;
                    return (
                        <defs key={`def-${key}`}>
                            <linearGradient id={`color-${key}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
                                <stop offset="95%" stopColor={color} stopOpacity={0.1}/>
                            </linearGradient>
                        </defs>
                    )
                  })}
                  {chartInfo.y_axis.map((key, index) => (
                    <Area
                      key={key}
                      type="monotone"
                      dataKey={key}
                      stroke={`var(--chart-${(index % 5) + 1})`}
                      fill={`url(#color-${key})`}
                      strokeWidth={2}
                    />
                  ))}
                </AreaChart>
              )
            case "pie":
              return (
                <PieChart>
                  <Tooltip content={<ChartTooltipContent />} />
                  <Legend wrapperStyle={{ fontSize: '0.8rem' }} />
                  <Pie
                    data={data}
                    dataKey={chartInfo.y_axis[0]}
                    nameKey={chartInfo.x_axis}
                    cx="50%"
                    cy="50%"
                    outerRadius={'80%'}
                    innerRadius={'60%'}
                    paddingAngle={2}
                    stroke="hsl(var(--border))"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={`var(--chart-${(index % 5) + 1})`} />
                    ))}
                  </Pie>
                </PieChart>
              )
            case "gauge":
                const gaugeData = data.length > 0 ? data[0][yKey] : 0
                const formattedData = [{ name: 'score', value: gaugeData, fill: 'hsl(var(--chart-1))' }]
                return (
                    <RadialBarChart 
                        cx="50%" 
                        cy="50%" 
                        innerRadius="60%" 
                        outerRadius="90%" 
                        barSize={20} 
                        data={formattedData}
                        startAngle={180}
                        endAngle={0}
                    >
                        <PolarAngleAxis
                            type="number"
                            domain={[0, 100]}
                            angleAxisId={0}
                            tick={false}
                        />
                        <RadialBar
                            background={{ fill: 'hsl(var(--muted))' }}
                            dataKey="value"
                            cornerRadius={10}
                            angleAxisId={0}
                        />
                        <Tooltip content={<ChartTooltipContent hideLabel />} />
                        <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle" className="fill-foreground text-5xl font-bold">
                            {gaugeData}
                        </text>
                        <text x="50%" y="65%" textAnchor="middle" dominantBaseline="middle" className="fill-muted-foreground text-sm">
                            Total
                        </text>
                    </RadialBarChart>
                )
            default:
              return (
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  Unsupported chart type: {chartInfo.chart_type}
                </div>
              )
          }
    }

    return (
        <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
        </ResponsiveContainer>
    )
}
