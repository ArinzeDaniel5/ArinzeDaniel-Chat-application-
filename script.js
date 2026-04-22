const chatBox=document.getElementById("chatBox");
const messageInput=document.getElementById("messageInput");
const sendBtn=document.getElementById("sendBtn");
let messages=JSON.parse(localStorage.getItem("chat"))||[];
sendBtn.addEventListener("click",sendMessage);
messageInput.addEventListener("keypress",e=>{
    if(e.key==="Enter") sendMessage();
});
function sendMessage() {
    const text=messageInput.value.trim();
    if(!text) return;
    const message={
        text,
        time:new Date().toLocaleString(),
        type:Math.random()>0.5?"sent":"received"
    };
    messages.push(message);
    localStorage.setItem("chat",JSON.stringify(messages));
    messageInput.value="";
    renderMessages();
}
function renderMessages() {
    chatBox.innerHTML="";
    messages.forEach((msg,index)=>{
        const div=document.createElement("div");
        div.className=`message${msg.type}
        `
        ;
        div.innerHTML=`
        <span class="delete"onclick="deleteMessage(${index})">&times;</span>
        ${msg.text}
        <div class="time">${msg.time}</div>
        `
        ;
        chatBox.appendChild(div);
    });
    chatBox.scrollTop=chatBox.scrollHeight;
}
function deleteMessage(index) {
    messages.splice(index,1);
    localStorage.setItem("chat",JSON.stringify(messages));
    renderMessages();
}
renderMessages();