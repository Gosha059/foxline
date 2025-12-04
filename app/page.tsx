import { BgSoftAI } from "@/components/own/background";
import { N8nChat2 } from "@/components/own/chat2/n8nchat2";
import { N8nChat } from "@/components/own/chat/chat";
export default function Home() {
  return (
    <main className="container mx-auto flex w-full h-full flex-col items-center justify-center px-4 py-8 gap-8 ">
      
      <div className="flex  gap-10 justify-around items-center w-full">
        <div className="flex flex-col items-start gap-5 w-full">
          <div className="bg-[#f8d8f9] px-2 py-1 text-[#e26ee5] rounded-2xl flex items-center gap-2 text-[12px] font-medium"> 
            <span className="block h-2.5 w-2.5 rounded-full  bg-[#e26ee5]"></span>
            <span className="block">AI assisten for local businesses</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-[#111827]">
            Your AI Customet Support Assistant
          </h1>
          <h2 className="text-xl md:text-xl font-bold leading-tight text-[#87808b]">
            Enhance your customer support with our AI-powered assistant, designed to provide instant and accurate responses to your clients' inquiries.
          </h2>
          <div></div>

        </div>
        <div className="w-full">
          <N8nChat2 />
        </div>
        
      </div>
    </main>
  );
}
