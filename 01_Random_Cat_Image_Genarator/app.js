const url ="https://api.thecatapi.com/v1/images/search";

const selection =document.querySelector('.container')
const button=document.querySelector('.btn')

button.addEventListener("click",getRandomCats);

randomCatsPhoto =(json)=>{
    let photo = json[0].url;
    selection.classList.add("cats");

    let image =document.createElement('img');
    image.src =photo;
    image.classList.add("random_cats");
    image.alt =photo;
    selection.appendChild(image);
}

async function getRandomCats () {
    selection.innerHTML="";

    try{
        const response =await fetch(url);
        const json =await response.json();
        console.log("JSON",json);
        return randomCatsPhoto(json);
    }
    catch (e){
        console.log('Error');
        console.log(e);
    }
}

