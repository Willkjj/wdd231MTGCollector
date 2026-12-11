export function hideToast(){
    const toasts = document.querySelectorAll(".toast-msg")

    toasts.forEach((toast) => (toast.classList.remove("toastHide")))
    
    setTimeout(() => {
        toasts.forEach((toast) => (toast.classList.add("toastHide")))
        }, 2000); 

}

