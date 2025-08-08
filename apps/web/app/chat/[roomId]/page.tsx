import { TextInput } from "@repo/ui/text-input";

export default function ChatApp () {
    return <div style={{
        width:"100vw",
        height:"100vh",
        display:"flex",
        justifyContent:"space-between",
        flexDirection:"column"
    }}>
        <div>
            chat room
        </div>
        <div>
            <TextInput size="big" placeholder="chat here"></TextInput>
            <button  >send</button>
        </div>
    </div>
}