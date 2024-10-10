import {AllBlogs} from '../../utils/data.js'

export const fetchData = async()=>{
  if(process.client){
    let token = localStorage.getItem("token")
    let res = await AllBlogs(token)
    if(res.statusCode===200){
      return res.data
    }
  }
}

{/* <div class="article-wrapper">
    <figure>
      <img src="https://picsum.photos/id/1005/800/450" alt="" />
    </figure>
    <div class="article-body">
      <h2>This is some title</h2>
      <p>
       12-01-2024
      </p>
     <div id="message"></div>
    </div>
  </div> */}


//   <section class="articles">
//   <article>
//     <div class="article-wrapper">
//       <figure>
//         <img class="dyn-image" src="https://picsum.photos/id/1005/800/450" alt="" />
//       </figure>
//       <div class="article-body">
//         <h2>This is some title</h2>
//         <p>
//          12-01-2024
//         </p>
//        <div id="message"></div>
//       </div>
//     </div>
//   </article>
// </section>
// <script src="js/jquery-1.11.0.min.js" type="text/javascript"></script>
// <script type="text/javascript">
// alert("hello)
// </script>
//     <style>
//     article {
//       --img-scale: 1.001;
//       --title-color: black;
//       --link-icon-translate: -20px;
//       --link-icon-opacity: 0;
//       position: relative;
//       border-radius: 16px;
//       box-shadow: none;
//       background: #fff;
//       transform-origin: center;
//       transition: all 0.4s ease-in-out;
//       overflow: hidden;
//     }
    
//     article a::after {
//       position: absolute;
//       inset-block: 0;
//       inset-inline: 0;
//       cursor: pointer;
//       content: "";
//     }
    
//     /* basic article elements styling */
//     article h2 {
//       margin: 0 0 18px 0;
//       font-family: "Bebas Neue", cursive;
//       font-size: 1.9rem;
//       letter-spacing: 0.06em;
//       text-transform: capitalize;
//       color: var(--title-color);
//       transition: color 0.3s ease-out;
//     }
    
//     figure {
//       margin: 0;
//       padding: 0;
//       aspect-ratio: 16 / 9;
//       overflow: hidden;
//     }
    
//     article img {
//       max-width: 100%;
//       transform-origin: center;
//       transform: scale(var(--img-scale));
//       transition: transform 0.4s ease-in-out;
//     }
    
//     .article-body {
//       padding: 24px;
//     }
    
//     article a {
//       display: inline-flex;
//       align-items: center;
//       text-decoration: none;
//       color: #28666e;
//     }
    
//     article a:focus {
//       outline: 1px dotted #28666e;
//     }
    
//     article a .icon {
//       min-width: 24px;
//       width: 24px;
//       height: 24px;
//       margin-left: 5px;
//       transform: translateX(var(--link-icon-translate));
//       opacity: var(--link-icon-opacity);
//       transition: all 0.3s;
//     }
    
//     /* using the has() relational pseudo selector to update our custom properties */
//     article:has(:hover, :focus) {
//       --img-scale: 1.1;
//       --title-color: #28666e;
//       --link-icon-translate: 0;
//       --link-icon-opacity: 1;
//       box-shadow: rgba(0, 0, 0, 0.16) 0px 10px 36px 0px, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px;
//     }
    
    
//     /************************ 
//     Generic layout (demo looks)
//     **************************/
    
//     *,
//     *::before,
//     *::after {
//       box-sizing: border-box;
//     }
    
//     body {
//       margin: 0;
//       padding: 48px 0;
//       font-family: "Figtree", sans-serif;
//       font-size: 1.2rem;
//       line-height: 1.6rem;
//       background-image: linear-gradient(45deg, #7c9885, #b5b682);
//       min-height: 100vh;
//     }
    
//     .articles {
//       display: grid;
//       max-width: 1200px;
//       margin-inline: auto;
//       padding-inline: 24px;
//       grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
//       gap: 24px;
//     }
    
//     @media screen and (max-width: 960px) {
//       article {
//         container: card/inline-size;
//       }
//       .article-body p {
//         display: none;
//       }
//     }
    
//     @container card (min-width: 380px) {
//       .article-wrapper {
//         display: grid;
//         grid-template-columns: 100px 1fr;
//         gap: 16px;
//       }
//       .article-body {
//         padding-left: 0;
//       }
//       figure {
//         width: 100%;
//         height: 100%;
//         overflow: hidden;
//       }
//       figure img {
//         height: 100%;
//         aspect-ratio: 1;
//         object-fit: cover;
//       }
//     }
    
//     .sr-only:not(:focus):not(:active) {
//       clip: rect(0 0 0 0); 
//       clip-path: inset(50%);
//       height: 1px;
//       overflow: hidden;
//       position: absolute;
//       white-space: nowrap; 
//       width: 1px;
//     }
//     </style>


// <!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <title>Render Array of Objects</title>
//   <style>
//     /* Add your CSS styles here */
//     .item {
//       margin-bottom: 10px;
//       padding: 10px;
//       border: 1px solid #ccc;
//       border-radius: 5px;
//     }
//   </style>
// </head>
// <body>

// <!-- HTML container to render array of objects -->
// <div id="dataContainer"></div>

// <script>
// const dataArray = [
// { id: 1, name: 'Item 1', price: 10 },
// { id: 2, name: 'Item 2', price: 20 },
// { id: 3, name: 'Item 3', price: 30 },
// ];

// renderArray(dataArray);

// function renderArray(dataArray) {
// // Get the container element
// const dataContainer = document.getElementById('dataContainer');

// // Iterate over the array and create HTML elements
// dataArray.forEach(item => {
//   dataContainer.append(item.name)
//  console.log(item.name)
// });
// }
// </script>

// </body>
// </html>




{/* <html>
<body>
<section class="articles" id="articles">
</section
</body>
</html>
<script>
window.onload = function () {
let list = document.getElementById('articles')
const apiUrl = 'http://localhost:8080/api/getBlogs';
const token = localStorage.getItem("token")
// Make a GET request
fetch('http://localhost:8080/api/getBlogs', {
method: "GET",
headers: {Authorization:token}
})
.then(response => {
if (!response.ok) {
  throw new Error('Network response was not ok');
}
return response.json();
})
.then(data => {
if(data.statusCode===200){
  console.log(data.data)
  renderArray(data.data)
}
})
.catch(error => {
console.error('Error:', error);
});

function renderArray(dataArray) {
  console.log("dataArray",dataArray)
 dataArray.forEach(item => {
   let video = item.image.includes(".mp4")
   if(video){
     
     const projectEl = document.createElement('article')
     list.appendChild(projectEl)
     const div = document.createElement('div')
     div.classList.add("article-wrapper");
     projectEl.appendChild(div)
     const figure = document.createElement('figure')
    div.appendChild(figure)
    const image = document.createElement('video')
    figure.appendChild(image)
    image["src"] ="http://localhost:8080/"+item.image
     image.controls = true;
     image.muted = false;
     const div1 = document.createElement('div')
     div1.classList.add("article-body");
     div.appendChild(div1)
     const h2 = document.createElement('h2')
     div1.appendChild(h2)
     h2.append(item.title)
     const p = document.createElement('p')
     div1.appendChild(p)
     p.append(item.date)
   }else{
   
     const projectEl = document.createElement('article')
     list.appendChild(projectEl)
   const div = document.createElement('div')
   div.classList.add("article-wrapper");
   projectEl.appendChild(div)
   const figure = document.createElement('figure')
  div.appendChild(figure)
  const image = document.createElement('img')
  figure.appendChild(image)
  image["src"]="http://localhost:8080/"+item.image
  const div1 = document.createElement('div')
     div1.classList.add("article-body");
     div.appendChild(div1)
     const h2 = document.createElement('h2')
     div1.appendChild(h2)
     h2.append(item.title)
     const p = document.createElement('p')
     div1.appendChild(p)
     p.append(item.date)
   }
   });

}
}
</script>
    <style>
    article {
      --img-scale: 1.001;
      --title-color: black;
      --link-icon-translate: -20px;
      --link-icon-opacity: 0;
      position: relative;
      border-radius: 16px;
      margin-top:10px;
      box-shadow: none;
      background: #fff;
      transform-origin: center;
      transition: all 0.4s ease-in-out;
      overflow: hidden;
    }
    
    article a::after {
      position: absolute;
      inset-block: 0;
      inset-inline: 0;
      cursor: pointer;
      content: "";
    }
    
    
    article h2 {
      margin: 0 0 18px 0;
      font-family: "Bebas Neue", cursive;
      font-size: 1.9rem;
      letter-spacing: 0.06em;
      text-transform: capitalize;
      color: var(--title-color);
      transition: color 0.3s ease-out;
    }
    
    figure {
      margin: 0;
      padding: 0;
      aspect-ratio: 16 / 9;
      overflow: hidden;
    }
    
    article img {
      max-width: 100%;
      transform-origin: center;
      transform: scale(var(--img-scale));
      transition: transform 0.4s ease-in-out;
    }
    article video {
      max-width: 100%;
      transform-origin: center;
      transform: scale(var(--img-scale));
      transition: transform 0.4s ease-in-out;
    }
    
    .article-body {
      padding: 24px;
    }
    
    article a {
      display: inline-flex;
      align-items: center;
      text-decoration: none;
      color: #28666e;
    }
    
    article a:focus {
      outline: 1px dotted #28666e;
    }
    
    article a .icon {
      min-width: 24px;
      width: 24px;
      height: 24px;
      margin-left: 5px;
      transform: translateX(var(--link-icon-translate));
      opacity: var(--link-icon-opacity);
      transition: all 0.3s;
    }
    
   
    article:has(:hover, :focus) {
      --img-scale: 1.1;
      --title-color: #28666e;
      --link-icon-translate: 0;
      --link-icon-opacity: 1;
      box-shadow: rgba(0, 0, 0, 0.16) 0px 10px 36px 0px, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px;
    }
    
    
   
    
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }
    
    body {
      margin: 0;
      padding: 48px 0;
      font-family: "Figtree", sans-serif;
      font-size: 1.2rem;
      line-height: 1.6rem;
      background-image: linear-gradient(45deg, #7c9885, #b5b682);
      min-height: 100vh;
    }
    
    .articles {
      display: grid;
      max-width: 1200px;
      margin-inline: auto;
      padding-inline: 24px;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 24px;
    }
    
    @media screen and (max-width: 960px) {
      article {
        container: card/inline-size;
      }
      .article-body p {
        display: none;
      }
    }
    
    @container card (min-width: 380px) {
      .article-wrapper {
        display: grid;
        grid-template-columns: 100px 1fr;
        gap: 16px;
      }
      .article-body {
        padding-left: 0;
      }
      figure {
        width: 100%;
        height: 100%;
        overflow: hidden;
      }
      figure img {
        height: 100%;
        aspect-ratio: 1;
        object-fit: cover;
      }
    }
    
    .sr-only:not(:focus):not(:active) {
      clip: rect(0 0 0 0); 
      clip-path: inset(50%);
      height: 1px;
      overflow: hidden;
      position: absolute;
      white-space: nowrap; 
      width: 1px;
    }
    </style> */}