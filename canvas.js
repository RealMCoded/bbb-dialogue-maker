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
        offx-=(80/200)
        offy+=(70/200)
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

    for (let i = 0; i < lines.length; i++) 
        ctx.fillText(lines[i], 168+8, 39 + (i * lineheight));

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