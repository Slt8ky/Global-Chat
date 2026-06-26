export default function BrokenPage() {
  return (
    <div className="h-screen w-full flex flex-col bg-slate-900 text-slate-800">
      
      {/* Fixed Top Navbar */}
      <div className="h-16 bg-slate-800 text-white flex items-center px-6 shrink-0">
        My App Header
      </div>

      {/* THE CHAT WINDOW WRAPPER
          No min-h-0 here means it will expand to fit whatever its children want. */}
      <div className="flex-1 flex gap-4 p-6 bg-slate-700 min-h-0">
        
        {/* Left Sidebar */}
        <div className="w-1/4 bg-white p-4 rounded-xl shrink-0">
          Friends List
        </div>

        {/* Right Chat Area */}
        <div className="flex-1 bg-white p-4 rounded-xl flex flex-col gap-4">
          
          {/* THE MESSAGE CONTAINER 
              It has overflow-y-auto, but because the parents are expanding,
              it thinks it has infinite vertical space and won't scroll. */}
          <div className="h-full w-full overflow-y-auto bg-gray-100 p-4 flex flex-col gap-2">
            <div className="bg-blue-500 text-white p-4 rounded h-[1000px] shrink-0">
              Absurdly Tall Message 1 (1000px)
            </div>
            <div className="bg-blue-500 text-white p-4 rounded h-[1000px] shrink-0">
              Absurdly Tall Message 2 (1000px)
            </div>
          </div>

          {/* Chat Input */}
          <div className="bg-gray-300 p-2 rounded shrink-0">
            <input type="text" placeholder="Type a message..." className="w-full p-1" />
          </div>
        </div>

      </div>

      {/* Bottom Footer Bar */}
      <div className="h-12 bg-red-500 text-white flex items-center justify-center shrink-0">
        IF YOU CAN'T SEE ME, THE LAYOUT IS FUCKED
      </div>
    </div>
  );
}