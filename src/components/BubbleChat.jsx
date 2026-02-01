
const BubbleChat = ({sender, text, isAI}) => {
   return (
     <div className="p-4 ">
          <div className={`w-full flex mb-4 ${isAI ? 'justify-start' : 'justify-end'}`}>
            <div className={`rounded-2xl p-3 text-white shadow-sm rounded-tr-none 
                ${isAI ? "bg-white border border-gray-300" : "bg-blue-600 "}`
                
                }>
              <p className="text-[11px] font-bold uppercase mb-1 opacity-60">{sender}</p>
              <p className="text-sm leading-relaxed">{text}</p>
            </div>
          </div>
        </div>
   ); 
}

export default BubbleChat;