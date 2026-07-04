// بيانات تسجيل الدخول
const USERNAME = "yoyo";
const PASSWORD = "123456";

// ========================
// Login
// ========================

function login(){

const user=document.getElementById("username").value;

const pass=document.getElementById("password").value;

if(user===USERNAME && pass===PASSWORD){

document.getElementById("loginPage").style.display="none";

document.getElementById("website").style.display="block";

showSection("home");

loadGallery();

loadPosts();

loadProfile();

}else{

alert("اسم المستخدم أو كلمة المرور غير صحيحة");

}

}

// ========================
// Logout
// ========================

function logout(){

location.reload();

}

// ========================
// التنقل بين الصفحات
// ========================

function showSection(id){

document.querySelectorAll(".page").forEach(page=>{

page.style.display="none";

});

document.getElementById(id).style.display="block";

}

// ========================
// رفع الصور
// ========================

function uploadImages(){

const input=document.getElementById("imageInput");

const files=input.files;

let images=JSON.parse(localStorage.getItem("gallery"))||[];

for(let file of files){

const reader=new FileReader();

reader.onload=function(e){

images.push(e.target.result);

localStorage.setItem("gallery",JSON.stringify(images));

loadGallery();

}

reader.readAsDataURL(file);

}

}

// ========================
// عرض الصور
// ========================

function loadGallery(){

const container=document.getElementById("galleryContainer");

container.innerHTML="";

let images=JSON.parse(localStorage.getItem("gallery"))||[];

images.forEach((img,index)=>{

container.innerHTML+=`

<div class="photoCard">

<img src="${img}">

<button onclick="deleteImage(${index})">

حذف

</button>

</div>

`;

});

}

// ========================
// حذف صورة
// ========================

function deleteImage(index){

let images=JSON.parse(localStorage.getItem("gallery"))||[];

images.splice(index,1);

localStorage.setItem("gallery",JSON.stringify(images));

loadGallery();

}

// ========================
// إضافة بوست
// ========================

function addPost(){

const title=document.getElementById("postTitle").value;

const text=document.getElementById("postText").value;

if(title==""||text=="") return;

let posts=JSON.parse(localStorage.getItem("posts"))||[];

posts.unshift({

title,

text,

likes:0

});

localStorage.setItem("posts",JSON.stringify(posts));

document.getElementById("postTitle").value="";

document.getElementById("postText").value="";

loadPosts();

}

// ========================
// عرض البوستات
// ========================

function loadPosts(){

const container=document.getElementById("postsContainer");

container.innerHTML="";

let posts=JSON.parse(localStorage.getItem("posts"))||[];

posts.forEach((post,index)=>{

container.innerHTML+=`

<div class="post">

<h3>${post.title}</h3>

<p>${post.text}</p>

<p>❤️ ${post.likes}</p>

<button class="like"

onclick="likePost(${index})">

إعجاب

</button>

<button class="delete"

onclick="deletePost(${index})">

حذف

</button>

</div>

`;

});

}

// ========================
// لايك
// ========================

function likePost(index){

let posts=JSON.parse(localStorage.getItem("posts"))||[];

posts[index].likes++;

localStorage.setItem("posts",JSON.stringify(posts));

loadPosts();

}

// ========================
// حذف بوست
// ========================

function deletePost(index){

let posts=JSON.parse(localStorage.getItem("posts"))||[];

posts.splice(index,1);

localStorage.setItem("posts",JSON.stringify(posts));

loadPosts();

}

// ========================
// صورة البروفايل
// ========================

function changeProfile(){

const file=document.getElementById("profileInput").files[0];

if(!file) return;

const reader=new FileReader();

reader.onload=function(e){

localStorage.setItem("profile",e.target.result);

loadProfile();

}

reader.readAsDataURL(file);

}

function loadProfile(){

const img=localStorage.getItem("profile");

if(img){

document.getElementById("profileImage").src=img;

}

}