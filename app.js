const news = [
{
id:1,
title:"Экономика Казахстана выросла на 5%",
category:"Экономика",
author:"QazNews",
date:"26.02.2026",
views:1023,
img:"https://picsum.photos/400/200?1",
text:"По итогам года экономика Казахстана показала стабильный рост. Эксперты связывают это с развитием промышленности и увеличением экспорта."
},
{
id:2,
title:"Новая IT зона открылась в Алматы",
category:"Технологии",
author:"QazNews",
date:"25.02.2026",
views:840,
img:"https://picsum.photos/400/200?2",
text:"В Алматы была открыта новая технологическая зона для стартапов и IT компаний."
},
{
id:3,
title:"Развитие образования в 2026 году",
category:"Образование",
author:"QazNews",
date:"24.02.2026",
views:450,
img:"https://picsum.photos/400/200?3",
text:"Министерство образования представило новый план развития образовательной системы."
}
]

function renderNews(){
const container=document.getElementById("news-container")
if(!container) return
container.innerHTML=""

news.forEach(n=>{
container.innerHTML+=`
<div class="news-card" onclick="openNews(${n.id})">
<img src="${n.img}">
<div class="news-content">
<h3>${n.title}</h3>
<p>${n.category} | ${n.date}</p>
<p>Просмотры: ${n.views}</p>
</div>
</div>
`
})
}

function openNews(id){
localStorage.setItem("newsId",id)
location.href="news.html"
}

function loadFullNews(){
const id=localStorage.getItem("newsId")
const article=news.find(n=>n.id==id)
const block=document.getElementById("full-news")
if(!article||!block) return

block.innerHTML=`
<h1>${article.title}</h1>
<p>${article.category} | ${article.date} | Автор: ${article.author}</p>
<br>
<img src="${article.img}" style="width:100%; border-radius:8px;">
<br><br>
<p>${article.text}</p>
<br>
<p>Просмотры: ${article.views}</p>
`
}

function filterCategory(cat){
localStorage.setItem("category",cat)
location.href="category.html"
}

function loadCategory(){
const cat=localStorage.getItem("category")
const container=document.getElementById("news-container")
if(!cat||!container) return
container.innerHTML=""

news.filter(n=>n.category==cat)
.forEach(n=>{
container.innerHTML+=`
<div class="news-card" onclick="openNews(${n.id})">
<img src="${n.img}">
<div class="news-content">
<h3>${n.title}</h3>
<p>${n.date}</p>
</div>
</div>
`
})
}

renderNews()
loadFullNews()
loadCategory()