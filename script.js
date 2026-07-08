const photos = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg"
];

const gallery = document.getElementById("gallery");
const gallerySection = document.getElementById("gallerySection");
const openGallery = document.getElementById("openGallery");

const viewer = document.getElementById("viewer");
const fullImage = document.getElementById("fullImage");
const close = document.getElementById("close");
const download = document.getElementById("download");

openGallery.onclick = () =>{

gallerySection.style.display="block";

window.scrollTo({

top:gallerySection.offsetTop,

behavior:"smooth"

});

}

photos.forEach(photo=>{

const card=document.createElement("div");

card.className="photo-card";

card.innerHTML=`<img src="${photo}">`;

gallery.appendChild(card);

card.onclick=()=>{

viewer.style.display="flex";

fullImage.src=photo;

download.href=photo;

}

});

close.onclick=()=>{

viewer.style.display="none";

}