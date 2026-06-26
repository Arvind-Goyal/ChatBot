import React from 'react'
import { useState } from 'react'

const PromptBox = ({onSend}) => {
    const [prompt,setPrompt] = useState("");
    const send = ()=>{
        if(!prompt.trim()) return;
        onSend(prompt);
        setPrompt("");
    }

    const handleKeyDown = (e)=> {
        if(e.key ==='Enter'){
            e.preventDefault();
            send();
        }
    };

    return (
    <div style = {{
        display:"flex",
        padding :"16px",
        borderTop:"1px solid #ddd",
    }}>
        <input  style={{
            flex:1,
            padding:"12px",
        }}
        value = {prompt}
        onChange = {(e)=> setPrompt(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder='Ask me anything...' />
        <button 
        style={{
            marginLeft:"10px",
        }} onClick = {send}>
            Send
        </button>
    </div>
  )
}

export default PromptBox
