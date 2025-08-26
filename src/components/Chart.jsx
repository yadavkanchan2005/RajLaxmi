import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', revenue: 120, Netprofit: 150 },
  { name: 'Feb', revenue: 155, Netprofit: 195 },
  { name: 'Mar', revenue: 120, Netprofit: 150 },
  { name: 'Apr', revenue: 140, Netprofit: 175 },
  { name: 'May', revenue: 100, Netprofit: 125 },
  { name: 'Jun', revenue: 125, Netprofit: 155 },
  { name: 'Jul', revenue: 85, Netprofit: 100 },
  { name: 'Aug', revenue: 125, Netprofit: 150 },
  { name: 'Sep', revenue: 130, Netprofit: 155 },
  { name: 'Oct', revenue: 130, Netprofit: 155 },
  { name: 'Nov', revenue: 140, Netprofit: 165 },
  { name: 'Dec', revenue: 155, Netprofit: 195 },
];

export default function Chart() {
  return (
   <div className="bg-white  min-screen">  
      
   
       {/* <div class="bg-green-200 p-4 rounded-lg max-w-lg mx-auto"> */}
      <div className="bg-[#C5EBAA] px-4 py-3 flex  rounded-t-lg -mx-3 -mt-3 px-3 py-2  mx-auto items-center  justify-between">
     
        <div>
          <span className="block text-sm font-medium text-gray-700">This Week Statistics</span>
          <span className="text-xl font-bold text-gray-800">$7,650</span>
        </div>

        <div className="flex items-center gap-4 text-sm font-medium text-gray-700">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[#FDB837]"></span>
            Net profit
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[#3AA1FE]"></span>
            Revenue
          </div>
        </div>
      </div>

      <div className="p-4">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
          <XAxis dataKey="name" tick={{ fontSize: 12, fontWeight: "bold", dy:10}} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="Netprofit" fill="#FDB837" barSize={10} radius={[10, 0, 10, 0]} />
            <Bar dataKey="revenue" fill="#3AA1FE" barSize={10} radius={[10, 0, 10, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
