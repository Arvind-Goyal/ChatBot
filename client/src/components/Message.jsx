import React from 'react'

const Message = ({role,content}) => {
    const isUser = role === "user";
  return (
    <div style={
        {
            display:"flex",
            justifyContent: isUser? "flex-end" :"flex-start",
            margin: "12px 0"
        }
      }>
        <div style={{
            background : isUser ?"#2563eb" : "#e5e7eb",
            color : isUser ? "white" : "black",
            padding:"12px 16px",
            borderRadius:"16px",
            maxWidth:"70%",
            whiteSpace:"pre-wrap",
        }}>
            {content}
        </div>
      
    </div>
  );
}

export default Message

