<div>
          <div className=" relative rounded-xs bg-white shadow-[0_20px_35px_rgba(226,110,229,0.35)] ">
            <div className="flex items-center gap-3 border-b border-[#f0f0f0] bg-white px-5 py-4">
        <div className="relative">
          <img
            src="https://app.banani.co/avatar3.jpeg"
            alt="Agent"
            className="h-10 w-10 rounded-full object-cover"
          />
          <span
            className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#22C55E] online-dot-blink"
          />
        </div>
        <div>
          <div className="text-sm font-semibold text-[#111827]">Sarah (AI Agent)</div>
          <div className="text-xs text-[#9CA3AF]">Typically replies instantly</div>
        </div>
      </div>

      {/* CHAT MESSAGES */}
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto bg-[#F9FAFB] px-5 py-4 text-sm">

        <div className="mb-1 text-center text-[11px] text-[#9CA3AF]">
          Today, 10:23 AM
        </div>

        {/* USER MESSAGE */}
        <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-[#F3F8FF] px-4 py-3 text-[#49108B]">
          Do you offer emergency service?
        </div>

        {/* AGENT MESSAGE */}
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-gradient-to-br from-[#7E30E1] to-[#49108B] px-4 py-3 text-white shadow-[0_4px_12px_rgba(126,48,225,0.2)]">
          Yes. We provide 24/7 emergency support. Need help right now?
        </div>

        {/* USER MESSAGE */}
        <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-[#F3F8FF] px-4 py-3 text-[#49108B]">
          That's great. What is the call out fee?
        </div>

        {/* AGENT MESSAGE WITH ICON */}
        <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-gradient-to-br from-[#7E30E1] to-[#49108B] px-4 py-3 text-white shadow-[0_4px_12px_rgba(126,48,225,0.2)]">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
              <svg
                className="h-4 w-4 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 3v18m9-9H3"></path>
              </svg>
            </div>
            <span>Standard fee is $89, waived if you proceed with repairs.</span>
          </div>
        </div>

      </div>

      {/* INPUT */}
      <div className="border-t border-[#F0F0F0] bg-white px-4 py-4">
        <div className="flex h-11 items-center rounded-full border border-[#E5E7EB] bg-white px-4 text-sm text-[#9CA3AF]">
          Type your message...
        </div>
      </div>
          </div>
        </div>