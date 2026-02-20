var response=fetch ("https://dog.ceo/api/breeds/image")

display=document.querySelector("#box");


for (var i=0;i<8;i++){
    const box1=document.createElement("div");
    box1.setAttribute("class","dog")
    const postimage=document.createElement("img");
    fetch ("https://dog.ceo/api/breeds/image/random").then(function(res){
    return res.json();
}).then(function(res){
    console.log(res);
    postimage.src=res.message;
    box1.append(postimage);
    display.append(box1);

}
)
}