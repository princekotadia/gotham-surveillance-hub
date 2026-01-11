let time = document.querySelector('#tick')

function ticktick(){
    let now = new Date();
    time.innerText = `SYSTEM TIME: ${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`
}

setInterval(ticktick, 1000);

// ticktick();

let missionLogs = JSON.parse(localStorage.getItem('batLogs')) || []

let bgmusic1 = document.querySelector('#bgMusic1')
let bgmusic2 = document.querySelector("#bgMusic2")

let enterBtn = document.querySelector('.enter')
let login = document.querySelector('.login')
let loginPopUp = document.querySelector('.loginPop')
let user = document.querySelector('#user')
let loginSound = document.querySelector('#loginSound')
let loginSoundBoom = document.querySelector('#loginSoundBoom')


enterBtn.addEventListener('click', function(){
    
    loginPopUp.style.display = 'none';
    user.innerText = `USER: ${document.querySelector('#username').value.toUpperCase()}`
    loginSoundBoom.currentTime = 0.05;
    loginSoundBoom.play()

    let acsText = document.createElement('p')
    let acsInst = document.createElement('p')
    acsText.innerText = 'Accessing Secure Terminal... \n'
    acsInst.innerText = 'DIRECTIVE: Avoid Critical State and Guard Gotham City'
    acsText.classList.add('accessing')
    acsInst.classList.add('acsInst')
    login.appendChild(acsText)
    login.appendChild(acsInst)

    setTimeout(()=> {
        bgmusic1.play()
        bgmusic1.volume = 0.2
        bgmusic2.play()
        bgmusic2.volume = 0.5
        // loginSound.currentTime = 0.25;
        loginSound.play();
    }, 2800)

    setTimeout(() => {
        setInterval(critical, 20000)
        acsInst.style.display = 'none'
        acsText.style.display = 'none'
        login.style.display = 'none'
    },5000)
})

const surveillanceData = [
    { id: 1, location: "Arkham Asylum - East Wing", status: "SECURE", activity: "Routine patrol in progress." },
    { id: 2, location: "Wayne Tower - Penthouse", status: "SECURE", activity: "Motion sensors active." },
    { id: 3, location: "Gotham City Bank", status: "SUSPICIOUS", activity: "Unidentified vehicle in rear alley." },
    { id: 4, location: "The Iceberg Lounge", status: "ACTIVE", activity: "High volume of thermal signatures." },
    { id: 5, location: "Crime Alley", status: "SECURE", activity: "No activity detected." },
    { id: 6, location: "Gotham Docks - Sector 4", status: "OFFLINE", activity: "Unauthorized vessel docking." },
    { id: 7, location: "Ace Chemicals", status: "SECURE", activity: "Pressure levels normal." },
    { id: 8, location: "Blackgate Prison", status: "ACTIVE", activity: "Transfer in progress." },
    { id: 9, location: "Wayne Manor - Perimeter", status: "SECURE", activity: "Wildlife detected." },
    // { id: 10, location: "Old Gotham Subway", status: "OFFLINE", activity: "Signal interference detected." },
    // { id: 11, location: "Robinson Park", status: "SECURE", activity: "Greenery growth nominal." },
    // { id: 12, location: "GCPD Headquarters", status: "ACTIVE", activity: "Bat-Signal activation detected." },
    // { id: 13, location: "Burnley District", status: "SECURE", activity: "Street lights operational." },
    // { id: 14, location: "Amusement Mile", status: "SUSPICIOUS", activity: "Power spike in abandoned funhouse." },
    // { id: 15, location: "Falcon Heights", status: "SECURE", activity: "Cloud cover at 40%." },
    // { id: 16, location: "Batcave - Mainframe", status: "SECURE", activity: "Systems running at 100%." }
];

let state = []
for(let i=0; i<surveillanceData.length; i++){
    state.push(surveillanceData[i].status)
}

let parent = document.querySelector(".camFeed")

    for(let i=1; i<=surveillanceData.length; i++){
        let feed = document.createElement("div")
        feed.classList.add('box', `box${i}`);
        feed.dataset.id = i

        let head = document.createElement('p')
        head.innerText = `CAM-${i}: ${surveillanceData[i-1].location}`
        feed.appendChild(head)

        let pic = document.createElement('video')
        pic.setAttribute('src', `feedVideos/vdo${i%10}.mp4`)
        let div = document.createElement('div') 
        div.classList.add('rec')
        feed.appendChild(div)
        feed.appendChild(pic)
        
        parent.appendChild(feed)
    }


    let allVdos = document.querySelectorAll('video')
    allVdos.forEach(function(video){
        video.loop = true;
        video.autoplay = true;
        video.muted = true
    })

let ind;
let allImgs = parent.querySelectorAll('.box')
let btn = document.querySelector('#flag')
let click = document.querySelector("#click")

parent.addEventListener('click', function(e) {
   if(e.target.tagName === 'VIDEO'){
    click.play();
    for(let i=0; i<allImgs.length; i++){
        allImgs[i].classList.remove('active')
    }
    e.target.parentElement.classList.add("active")

    let index = e.target.parentElement.dataset.id;
    ind = index;

    // let div = document.createElement('div')
    let pic = document.querySelector("#image");
    let source = e.target.getAttribute('src');

    if(surveillanceData[index-1].status !== 'CRITICAL') {
        let things = document.querySelector('.things')
        pic.style.display = 'none'
        let load = document.createElement('p')
        load.innerText = 'ESTABLISHING SECURE CONNECTION...'
        load.classList.add('loadingText')
        things.insertBefore(load, pic)

        setTimeout(() => {
            load.style.display = 'none'
            pic.style.display = ''
            pic.setAttribute('src', source)
            pic.currentTime = e.target.currentTime+1;
            pic.classList.add('detailImg')
        },1000)
    }
        
    else{
        pic.setAttribute('src', source)
        pic.currentTime = e.target.currentTime+1;
        pic.classList.add('detailImg')
    }

    

    let loc = document.querySelector("#location")
    loc.innerText = `LOCATION: \n${surveillanceData[index-1].location}` 

    let stat = document.querySelector("#status")
    stat.innerText = `STATUS: \n${surveillanceData[index-1].status}`

    if(surveillanceData[index-1].status === 'FLAGGED'){
        btn.innerText = 'UNFLAG'
    }
    else if(surveillanceData[index-1].status === 'CRITICAL'){
        btn.innerText = 'RESOLVE'
    }
    else{
        btn.innerText = 'FLAG FOR REVIEW'
    }

    let act = document.querySelector("#action")
    act.innerText = `ACTIVITY: \n${surveillanceData[index-1].activity}`

    addLogs('ACCESSED', `CAM-${index} >> ${surveillanceData[index-1].location}`)
   }
})

let crtclAlrt = document.querySelector('#crtclAlrt')

function critical(){
    crtclAlrt.play()
    let n = Math.floor(Math.random()*allImgs.length)
    allImgs[n].classList.add('critical')
    surveillanceData[n].status = 'CRITICAL'
    btn.innerText = 'RESOLVE'
    addLogs('CRITICAL', `CAM-${n+1} *_* ${surveillanceData[n].location}`)
    // console.log( `CAM-${n+1} *_* ${surveillanceData[n].location}`)
    
}


let flag = document.querySelector("#flagSound")

btn.addEventListener('click', function(){
    if(ind == undefined){
        alert('Please Select a Camera! ')
    }

    if(surveillanceData[ind-1].status == 'CRITICAL'){
        let c=0
        for(let i=0; i<surveillanceData.length; i++){
            if(surveillanceData[i].status === 'CRITICAL'){
                c++;
            }
        }
        if(c==1){
            crtclAlrt.pause()
            crtclAlrt.currentTime=0
        }

        flag.play()

        surveillanceData[ind-1].status = `${state[ind-1]}`

        let stat = document.querySelector("#status")
        stat.innerText = `STATUS: \n${surveillanceData[ind-1].status}`

        btn.innerText = 'FLAG FOR REVIEW'

        allImgs[ind-1].classList.remove('critical')

        // allImgs[ind-1].querySelector('p').style.color = 'aqua'
        

        addLogs('RESOLVED', `CAM-${ind} :) ${surveillanceData[ind-1].location}`)
    }

    if(surveillanceData[ind-1].status != 'FLAGGED'){
    flag.play()
        surveillanceData[ind-1].status = 'FLAGGED'
        // console.log(surveillanceData[ind-1].status)

        let stat = document.querySelector("#status")
        stat.innerText = `STATUS: \n${surveillanceData[ind-1].status}`

        btn.innerText = 'UNFLAG'

        // allImgs[ind-1].querySelector('video').style.borderColor = 'red'
        allImgs[ind-1].querySelector('p').style.color = 'red'

        addLogs('FLAGGED', `CAM-${ind} ^^ ${surveillanceData[ind-1].location}`)
    }
    else{
    flag.play()

        surveillanceData[ind-1].status = `${state[ind-1]}`

        let stat = document.querySelector("#status")
        stat.innerText = `STATUS: \n${surveillanceData[ind-1].status}`

        btn.innerText = 'FLAG FOR REVIEW'

        allImgs[ind-1].querySelector('p').style.color = 'aqua'

        addLogs('UNFLAGGED', `CAM-${ind} vv ${surveillanceData[ind-1].location}`)
    }

})

function addLogs(task, name){
    let now = new Date();
    let entry = `[${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}] --> ${task}...${name} `
    missionLogs.push(entry)
    entry.scrollIntoView();
    localStorage.setItem('batLogs', JSON.stringify(missionLogs))
}


let closeBtn = document.querySelector('#close')
let terminal = document.querySelector('.terminal')
let back = document.querySelector('.logs')
let logSound = document.querySelector('#log')

back.style.display = 'none'
closeBtn.addEventListener('click', function(){
   back.style.display = 'none'
})

    let list = document.querySelector('#logsList')

terminal.addEventListener('click', function(){
    logSound.currentTime = 0.1
    logSound.play()
    back.style.display = ''
    list.innerHTML = '';
    for(let i=0; i<missionLogs.length; i++){
        let entry = document.createElement('p')
        entry.innerText = missionLogs[i]
        if(missionLogs[i].includes('UNFLAGGED')){
            entry.style.color = 'lightgreen'
        }
        else if (missionLogs[i].includes('FLAGGED')){
            entry.style.color = 'red'
        }
        list.appendChild(entry)
    }
})

let inp = document.querySelector('#srchLogs')
let srch = document.querySelector('#srchedLogs')
srch.style.display='none';
let search = document.querySelector("#srch")

inp.addEventListener('input', function(e){
    let srchList = missionLogs
    let val = e.target.value
    search.play()

    srchList = srchList.filter(function(vakya) {
        return vakya.toLowerCase().includes(val.toLowerCase())
    })
    console.log(val, srchList.length)
    if(val.length == 0 || srchList.length == 0){
        srch.style.display = 'none';
        list.style.display = 'block';
    }
    else{
        list.style.display = 'none';
        srch.style.display = 'block';
    }

    srch.innerHTML = ''

    for(let i=0; i<srchList.length; i++){
        let entry = document.createElement('p')
        entry.innerText = srchList[i]
        if(srchList[i].includes('UNFLAGGED')){
            entry.style.color = 'lightgreen'
        }
        else if (srchList[i].includes('FLAGGED')){
            entry.style.color = 'red'
        }
        srch.appendChild(entry)
    }
})

// let login = document.querySelector('.login')
let over = document.querySelector('.over')
over.style.display = 'none'

function chek(){
    let count=0;
    for(let i=0; i<allImgs.length; i++){
        if(surveillanceData[i].status === 'CRITICAL'){
            count++;
        }
    }
    if(count > 5){
        over.style.display = ""
    }
}
setInterval(chek, 20000)






