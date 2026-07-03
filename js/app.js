/*=========================================
        مدرسه هوشمند دخترانه
        app.js
==========================================*/

// -------------------------------
// اخبار مدرسه
// -------------------------------

const news = [

{
title:"📢 آغاز ثبت نام کلاس های تابستانی",
date:"۱۴۰۵/۰۴/۱۵"
},

{
title:"🌸 جشن پایان سال تحصیلی",
date:"۱۴۰۵/۰۴/۲۰"
},

{
title:"📚 برنامه امتحانات در سامانه قرار گرفت.",
date:"۱۴۰۵/۰۴/۲۳"
}

];


// نمایش اخبار

const newsContainer = document.getElementById("newsContainer");

if(newsContainer){

news.forEach(item=>{

const card=document.createElement("div");

card.className="news-card";

card.innerHTML=`

<h3>${item.title}</h3>

<p>${item.date}</p>

`;

newsContainer.appendChild(card);

});

}



// -------------------------------
// نمایش ساعت
// -------------------------------

function updateClock(){

const now=new Date();

const time=now.toLocaleTimeString("fa-IR");

const clock=document.getElementById("clock");

if(clock){

clock.innerHTML=time;

}

}

setInterval(updateClock,1000);

updateClock();



// -------------------------------
// پیام خوش آمدگویی
// -------------------------------

window.addEventListener("load",()=>{

console.log("به مدرسه هوشمند خوش آمدید 🌸");

});



// -------------------------------
// اسکرول نرم
// -------------------------------

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});