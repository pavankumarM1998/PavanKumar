import { Bar, BarChart, LabelList, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import { veyroRegions } from '../config/veyroRegions'

export default function RegionChart() {
  return (
    <figure className="glass p-6 md:p-8">
      <figcaption>
        <h3 className="text-xl">South and West carry 62% of rides</h3>
        <p className="mt-1.5 text-sm text-muted">Rides by region in the gold layer, out of 2,000 simulated rides.</p>
      </figcaption>
      <div className="mt-6 h-64" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={veyroRegions} layout="vertical" margin={{ left: 0, right: 44, top: 0, bottom: 0 }} accessibilityLayer={false}>
            <XAxis type="number" hide domain={[0, 650]} />
            <YAxis type="category" dataKey="region" width={88} tickLine={false} axisLine={false} tick={{ fill: '#c3d0e4', fontSize: 14 }} />
            <Bar dataKey="rides" fill="#246bfd" radius={[0, 6, 6, 0]} barSize={26} isAnimationActive={false}>
              <LabelList dataKey="rides" position="right" fill="#eaf2ff" fontSize={14} fontWeight={600} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <ul className="sr-only">{veyroRegions.map((r) => <li key={r.region}>{r.region}: {r.rides} rides</li>)}</ul>
    </figure>
  )
}
