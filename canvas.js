//I FUCKING HATE CANVASES!!!!!!
//AAAAAAHHHHHHHH
//there are probably better ways to do this. i do not care.

const c = document.getElementById("diag")
let ctx = c.getContext("2d");

const bg = document.getElementById("imgbg");
const face = document.getElementById("imgico");
const skull = document.getElementById("imgskull");
const text = document.getElementById("theText");
const faceindexObj = document.getElementById("pfpindex");  
let offx = 0, offy = 0;

//VisuMZ_1_MessageCore.js
//i couldnt find the colors in the mv src so i got them from an image online
const color = [
    "#FFFFFF",
    "#1F9FD6",
    "#FF784B",
    "#66CB40",
    "#99CCFF",
    "#CBBFFF",
    "#FFFFA0",
    "#808080",

    "#C0C0C0",
    "#1F80CC",
    "#FF380C",
    "#00A00A",
    "#3E9ADE",
    "#A098FF",
    "#FFCC1F",
    "#000000",

    "#84AAFF",
    "#FEFF41",
    "#FF201F",
    "#202040",
    "#E08040",
    "#F0C041",
    "#4080C0",
    "#40C0F0",
    
    "#80FF80",
    "#C0807F",
    "#8080FF",
    "#FF80FF",
    "#00A040",
    "#00E060",
    "#A060E0",
    "#C080FF",
]

function render()
{
    ctx.clearRect(0, 0, c.width, c.height);

    //background
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, c.width, c.height);
   
    if (encoder != undefined)
    {
        //speed it up ONLY if we are recording we dont have all day
        offx-=(80/25)
        offy+=(70/25)
    }
    else
    {
        //slow it down to the proper speed if not recording (its ok)
        offx-=(80/150)
        offy+=(70/150)
    }

    for(let i=0; i < 12; i++)
    {
        for(let j=-2; j < 3; j++)
            ctx.drawImage(bg, (i*80)+offx, (j*70)+offy);
    }

    if (offx < -80)
        offx = 0

    if (offy > 70)
        offy = 0

    //border
    ctx.strokeStyle = "#0f0434";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, c.width-4, c.height-4); 

    //face
    if (current.single)
        ctx.drawImage(face, 16, 12, 144, 144)
    else
    {
        let faceoffx = 0, faceoffy = 0, faceindex = faceindexObj.value-1;
        faceoffx = (faceindex % 4) * 144
        faceoffy = Math.floor((faceindex / 4))* 144 
        ctx.drawImage(face, faceoffx, faceoffy, 144, 144, 16, 12, 144, 144)
    }

    //text
    ctx.font = "26px mplus";
    ctx.fillStyle = "white";
    const txt = text.value;
    const lineheight = 36;
    const lines = txt.split('\n');

    for (const i in lines) 
    {
        //split each line into sublines if they include the RPGMaker color format \C[n]
        let _sub = lines[i].split(/(\\C\[\d+\])/gm)
        let x = 168+8
        
        //there is definitely a cleaner way to implement this, this is how i chose to do it however
        for (let line of _sub)
        {
            let colorIndex = line.match(/\\C\[\d+\]/gm)
            if (colorIndex != null)
            {
                colorIndex = +colorIndex[0].substring(3, colorIndex[0].length-1)
                ctx.fillStyle = color[colorIndex]
            }
            line = line.replace(/\\C\[\d+\]/gm, "")

            ctx.fillText(line, x, 39 + (i * lineheight));
            x += ctx.measureText(line).width;
        }
        ctx.fillStyle = "white"

        //ctx.fillText(lines[i], 168+8, 39 + (i * lineheight));
    }

    requestAnimationFrame(render)

    //gif encoder
    if (encoder != undefined)
    {
        encoder.addFrame(ctx)

        if (offy > 69)
        {
            encoder.finish()
            encoder.download("bbb-dialogue.gif")
            toggleAll(false)
            encoder = undefined
        }
    }
}
render();