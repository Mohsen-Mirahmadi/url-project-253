const $ = document;
let input = $.getElementById('urlinp')
let button = $.getElementById('button')
let aElem = $.querySelector('.aElem')
function postUrl(input) {
    fetch("http://localhost:8080/v2/api" , {
        method:"POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            url : input.value
        })
    }) .then((res)=> res.json())
        .then((data)=>{
            const output = data.shortUrl
            aElem.innerHTML = output
            aElem.href = output;
            aElem.target = "_blank";
            console.log(data);

        })
}
button.addEventListener('click' , function(){
    postUrl(input)
})
