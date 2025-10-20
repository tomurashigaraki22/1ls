'use client';

export default function ActivityFeed() {
  const activities = [
    "Player # 123454567 Minting like it's 2021",
    "Player # 123454567 Minting like it's 2021",
    "Player # 123454567 Minting like it's 2021",
    "Player # 123454567 Minting like it's 2021",
    "Player # 123454567 Minting like it's 2021"
  ];

  return (
    <section className="py-12 px-6 bg-black">
      <div className="container mx-auto max-w-7xl">
        {/* Activity Feed */}
        <div className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-md rounded-2xl border-2 border-cyan-400 p-6 mb-8">
          <div className="space-y-3 mb-4">
            {activities.map((activity, index) => (
              <div key={index} className="text-cyan-400 text-sm">
                {activity}
              </div>
            ))}
          </div>
          
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Type a message..."
              className="flex-1 bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-cyan-400 focus:outline-none"
            />
            <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
              Send
            </button>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center space-x-2">
          <button className="w-8 h-8 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors">
            &lt;
          </button>
          <button className="w-8 h-8 bg-red-500 text-white rounded">1</button>
          <button className="w-8 h-8 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors">2</button>
          <button className="w-8 h-8 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors">3</button>
          <button className="w-8 h-8 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors">4</button>
          <button className="w-8 h-8 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors">5</button>
          <button className="w-8 h-8 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors">
            &gt;
          </button>
        </div>
      </div>
    </section>
  );
}