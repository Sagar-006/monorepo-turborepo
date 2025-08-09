"use client"
import { TextInput } from "@repo/ui/text-input";
import { useRouter } from "next/navigation";


export default function Home() {
  const router = useRouter();
  return (
    <div style={{
      width:"100vw",
      height:"100vh",
      display:"flex",
      flexDirection:"column",
      justifyContent:"center",
      alignItems:"center",

    }}>
      <TextInput onChange={() => {
        console.log("hi jee")
      }} size="big" placeholder="roomId"></TextInput>

      <button onClick={() => {
        router.push(`chat/123`)
      }}>Join-room</button>

    </div>
  );
}
