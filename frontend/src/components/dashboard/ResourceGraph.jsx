import React from 'react';
import { Card } from '../ui/Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const ResourceGraph = ({ data }) => {
  return (
    <Card className="h-80">
      <h3 className="text-xl font-medium tracking-wide mb-6">Resource Timeline (Live)</h3>
      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="#4b5563" 
              fontSize={12}
              tickMargin={10}
            />
            <YAxis 
              stroke="#4b5563" 
              fontSize={12} 
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(0,240,255,0.2)', borderRadius: '8px' }}
              itemStyle={{ fontSize: '12px' }}
              labelStyle={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}
            />
            <Line 
              type="monotone" 
              dataKey="cpu" 
              name="CPU %"
              stroke="#00f0ff" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#00f0ff', stroke: '#fff' }}
            />
            <Line 
              type="monotone" 
              dataKey="ram" 
              name="RAM %"
              stroke="#c084fc" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#c084fc', stroke: '#fff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
