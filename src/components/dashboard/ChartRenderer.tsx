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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartTooltipContent } from "@/components/ui/chart"


interface ChartRendererProps {
  chartInfo: ChartInfo
  data: Record<string, any>[]
}

const renderChart = ({ chartInfo, data }: ChartRendererProps) => {
  const yKey = chartInfo.y_axis[0];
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
          />
          <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
          <Tooltip cursor={{ fill: 'hsl(var(--secondary))' }} content={<ChartTooltipContent />} />
          <Legend />
          {chartInfo.y_axis.map((key, index) => (
            <Bar
              key={key}
              dataKey={key}
              fill={chartInfo.color_palette[index % chartInfo.color_palette.length]}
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
          />
          <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
          <Tooltip cursor={{ strokeDasharray: '3 3', stroke: 'hsl(var(--border))' }} content={<ChartTooltipContent />} />
          <Legend />
          {chartInfo.y_axis.map((key, index) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={chartInfo.color_palette[index % chartInfo.color_palette.length]}
              strokeWidth={2}
              dot={{
                r: 4,
                fill: chartInfo.color_palette[index % chartInfo.color_palette.length],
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
          />
          <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
          <Tooltip cursor={false} content={<ChartTooltipContent />} />
          <Legend />
          {chartInfo.y_axis.map((key, index) => (
            <defs key={`def-${key}`}>
                <linearGradient id={`color-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartInfo.color_palette[index % chartInfo.color_palette.length]} stopOpacity={0.8}/>
                    <stop offset="95%" stopColor={chartInfo.color_palette[index % chartInfo.color_palette.length]} stopOpacity={0.1}/>
                </linearGradient>
            </defs>
          ))}
          {chartInfo.y_axis.map((key, index) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={chartInfo.color_palette[index % chartInfo.color_palette.length]}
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
          <Legend />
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
              <Cell key={`cell-${index}`} fill={chartInfo.color_palette[index % chartInfo.color_palette.length]} />
            ))}
          </Pie>
        </PieChart>
      )
    case "gauge":
        const gaugeData = data.length > 0 ? data[0][yKey] : 0
        const formattedData = [{ name: 'score', value: gaugeData, fill: 'hsl(var(--primary))' }]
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

export default function ChartRenderer({ chartInfo, data }: ChartRendererProps) {
  return (
    <Card className="h-full flex flex-col bg-card/80 border-white/10 backdrop-blur-sm shadow-2xl shadow-black/20">
      <CardHeader>
        <CardTitle className="text-white">{chartInfo.title}</CardTitle>
        <CardDescription className="text-white/60">{chartInfo.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart({ chartInfo, data })}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
