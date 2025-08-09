"use client"
interface inputType  {
    placeholder:string;
    size:"big"|"small";
    onChange:() => void
    
}
export function TextInput ({placeholder,size}:inputType){
    return (
      <input
        
        type="text"
        placeholder={placeholder}
        style={{
          padding: size === "big" ? 15 : 10,
          margin: size === "big" ? 20 : 10,
          borderColor: "white",
          borderWidth: 1,
          width: size === "big" ? "450px" : "250px" ,
        }}
      ></input>
    );
}