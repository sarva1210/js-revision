const qrText = document.getElementById("qr-text");
const qrSize = document.getElementById("sizes");
const generateBtn = document.getElementById("generate-Btn");
const downloadBtn = document.getElementById("download-Btn");
const qrBody = document.querySelector(".qr-body");

let size = qrSize.value;
generateBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    isEmptyInput();
});

qrSize.addEventListener("change",(e)=>{
    size = e.target.value;
    isEmptyInput();
});

downloadBtn.addEventListener("click",()=>{
    let img = document.querySelector('.qr-body img');
    if(img !== null){
        let img_attribute = img.getAttribute('src');
        downloadBtn.setAttribute('href', img_attribute);
    }else{
        downloadBtn.setAttribute('href', `${document.querySelector('canvas').toDataURL()}`);
    }
});

function isEmptyInput(){
    qrText.value.length > 0 ? generateQRCode() : alert("Please enter text or URL to generate QR Code");
}

function generateQRCode(){
    qrBody.innerHTML = "";
    new QRCode(qrBody,{
        text: qrText.value,
        height: size,
        width: size,
        colorDark: "#000000",
        colorLight: "#ffffff"
    })
}