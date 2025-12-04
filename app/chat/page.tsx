import { N8nChat } from "@/components/own/chat/chat";
import { N8nChat2 } from "@/components/own/chat2/n8nchat2";
export default function Page() {
  return (
    <section className="relative min-h-screen bg-[#F3F8FF]">
      {/* сюда можешь поставить фон, который мы делали */}
      {/* <BgSoftAI /> */}

      <div className="relative z-10 flex items-center justify-center pt-24">
        
        <N8nChat2 />
      </div>
    </section>
  );
}