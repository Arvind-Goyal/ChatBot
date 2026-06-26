import React from 'react'
import Message from './Message'

const ChatBox = ({messages,loading}) => {
  return (
    <div style={{
        flex:1,
        overflowY:"auto",
        padding:"20px",
    }}>
        {
            messages.map((msg,index)=>(
                <Message
                key={index}
                role={msg.role}
                content={msg.content}/>
            ))}
            {loading && (
                <Message 
                role="assistant"
                content="thinking" />
            )}
    </div>
  )
}

export default ChatBox
