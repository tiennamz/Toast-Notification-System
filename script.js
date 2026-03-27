let notifications=document.getElementsByClassName("notifications")[0]
let btnSuccess=document.getElementById("success")
let btnError=document.getElementById("error")
let btnInfor=document.getElementById("infor")
let btnWarning=document.getElementById("warning")


const createToast=(type,icon,title,text)=>{
    let newToast=document.createElement("div")
    newToast.innerHTML=`
    <div class="toast ${type}">
        <i class="${icon}"></i>
        <div class="content">
            <div class="title">${title}</div>
            <span>${text}</span>
        </div>
        <i class="fa-solid fa-x x" onclick="(this.parentElement).remove()"></i>
    </div>
    `
    notifications.appendChild(newToast)
    newToast.timeOut=setTimeout(
        ()=>newToast.remove(), 3200
    )
}

btnSuccess.addEventListener("click",()=>{
    let type="success"
    let icon="fa-regular fa-circle-check" 
    let title="Success"
    let text="Bài viết đã được lưu thành công"
    createToast(type,icon,title,text)
})
btnError.addEventListener("click",()=>{
    let type="error"
    let icon="fa-regular fa-circle-xmark" 
    let title="Error"
    let text="Không thể kết nối với máy chủ. Mời thử lại"
    createToast(type,icon,title,text)
})
btnInfor.addEventListener("click",()=>{
    let type="infor"
    let icon="fa-solid fa-circle-info" 
    let title="Infor"
    let text="Hẹ thống sẽ bảo trì vào 23:00 tối nay"
    createToast(type,icon,title,text)
})
btnWarning.addEventListener("click",()=>{
    let type="warning"
    let icon="fa-solid fa-triangle-exclamation" 
    let title="Warning"
    let text="Phiên đăng nhập sẽ hết hạn sau 5 phút"
    createToast(type,icon,title,text)
})


