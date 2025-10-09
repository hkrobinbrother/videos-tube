function getTimeString(time){
    const hour = parseInt(time / 60)
    let remainingSecond = time / 3600;
    const minute = parseInt(remainingSecond / 60);
    remainingSecond = parseInt(remainingSecond % 60);
    return `${hour} hour ${minute} minute ${remainingSecond} second ago`
}
const removeActiveClass = () =>{
    const buttons = document.getElementsByClassName('category-btn')
    console.log(buttons);
    for(let btn of buttons){
        btn.classList.remove('active')
    }
}

const loadCategories = () => {
    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
        .then((res) => res.json())
        .then((data) => displayCategories(data.categories))
        .then((error) => console.log(error))
}

// videos
const loadVideos = (searchText = "") => {
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`)
        .then((res) => res.json())
        .then((data) => displayVideos(data.videos))
        .catch((error) => console.log(error))
}


const loadCategoriesVideos = (id)=>{
    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
        .then((res) => res.json())
        .then((data) => {
            removeActiveClass()
            const activeBtn = document.getElementById(`btn-${id}`)
            activeBtn.classList.add("active")

            displayVideos(data.category)
        })
        .catch((error) => console.log(error))
}

const loadDetails = async(videoId) =>{
    const uri = `https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`
    const res = await fetch(uri);
    const data = await res.json();
    displayDetaisls(data.video)
} 
const displayDetaisls =(video)=>{
    console.log(video);
    const detailContainer =document.getElementById("modal-content")
    detailContainer.innerHTML = `
    <img src="${video.thumbnail}"/>
    <p class="p-4">${video.description}</p>
    `


    document.getElementById("coustomModal").showModal()
}

//  {
//       "category_id": "1001",
//       "video_id": "aaaa",
//       "thumbnail": "https://i.ibb.co/L1b6xSq/shape.jpg",
//       "title": "Shape of You",
//       "authors": [
//         {
//           "profile_picture": "https://i.ibb.co/D9wWRM6/olivia.jpg",
//           "profile_name": "Olivia Mitchell",
//           "verified": ""
//         }
//       ],
//       "others": {
//         "views": "100K",
//         "posted_date": "16278"
//       },
//       "description": "Dive into the rhythm of 'Shape of You,' a captivating track that blends pop sensibilities with vibrant beats. Created by Olivia Mitchell, this song has already gained 100K views since its release. With its infectious melody and heartfelt lyrics, 'Shape of You' is perfect for fans looking for an uplifting musical experience. Let the music take over as Olivia's vocal prowess and unique style create a memorable listening journey."
//     },

const displayVideos = (videos) => {
    const videosContainer = document.getElementById("videos")
    videosContainer.innerHTML = '';
    if(videos.length == 0){
        videosContainer.classList.remove("grid")
        videosContainer.innerHTML = `
        <div class="min-h-[400px] w-full flex flex-col gap-5 justify-center items-center">
            <img src="assets/Icon.png"/>
            <h2 class="text-center text-xl font-bold">
                opps!! Sorry , There is no content here
            </h2>
        </div>
        `;
        return;
    }else{
        videosContainer.classList.add('grid')
    }
    // console.log(videos);
    videos.forEach(video => {
        // console.log(video);
        const card = document.createElement("div");
        card.classList = " card "
        card.innerHTML = `
    <figure class="h-[200px] relative">
    <img
      src=${video.thumbnail}
      class="h-full w-full object-cover"
      alt="Shoes" />
      ${video.others.posted_date?.length == 0 ? "" : `<span class="absolute right-2 bottom-2 bg-black rounded-lg p-2 text-xs text-white">${getTimeString(video.others.posted_date)}</span>`}
      
    </figure>
  <div class="px-0 py-2 flex gap-2">
        <div>
            <img class="w-10 h-10 rounded-full object-cover" src="${video.authors[0].profile_picture}"/>
        </div>
        <div>
            <h2 class="font-bold">${video.title}</h2>
            <div class="flex items-center gap-2">
                <p class="text-gray-400">${video.authors[0].profile_name}</p>

                ${video.authors[0].verified == true ? `<img class="w-5" src="https://img.icons8.com/?size=96&id=D9RtvkuOe31p&format=png"/>` : ""}
            
            </div>
                <p class="text-gray-400 ">${video.others.views} views</p>
            <div>
                <p><button onclick="loadDetails('${video.video_id}')" class="btn bg-red-400 btn-sm btn-error my-2">Details</button></p>
            </div>
        </div>
    </div>
  </div>
        
        `;
        videosContainer.append(card)

    })
}

const displayCategories = (categories) => {
    const categoryContainer = document.getElementById("categorys")
    categories.forEach((item) => {
        // console.log(item);
        const buttonContainer = document.createElement('div');
        buttonContainer.innerHTML = `
        <button  id="btn-${item.category_id}" onclick="loadCategoriesVideos(${item.category_id})" class="btn category-btn">
            ${item.category}
        </button>

        `
        categoryContainer.append(buttonContainer)
    })
}

document.getElementById("search-input").addEventListener("keyup",(e)=>{
loadVideos(e.target.value);
})
loadCategories()
loadVideos()