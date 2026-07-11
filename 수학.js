// ===============================
// GeoMath 중2
// script.js ①
// ===============================

const canvas = document.getElementById("graph");
const ctx = canvas.getContext("2d");

const input = document.getElementById("equation");
const drawBtn = document.getElementById("drawBtn");

const SCALE = 25;

const OX = canvas.width/2;
const OY = canvas.height/2;

// ----------------
// 좌표평면
// ----------------

function drawGrid(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.strokeStyle="#e5e5e5";

ctx.lineWidth=1;

for(let x=0;x<=canvas.width;x+=SCALE){

ctx.beginPath();
ctx.moveTo(x,0);
ctx.lineTo(x,canvas.height);
ctx.stroke();

}

for(let y=0;y<=canvas.height;y+=SCALE){

ctx.beginPath();
ctx.moveTo(0,y);
ctx.lineTo(canvas.width,y);
ctx.stroke();

}

ctx.strokeStyle="black";
ctx.lineWidth=2;

ctx.beginPath();
ctx.moveTo(0,OY);
ctx.lineTo(canvas.width,OY);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(OX,0);
ctx.lineTo(OX,canvas.height);
ctx.stroke();

}

drawGrid();


// ----------------
// 식 자동 변환
// ----------------

function convert(exp){

exp=exp.replace(/\s/g,"");

exp=exp.replace(/^y=/,"");

exp=exp.replace(/\^/g,"**");

exp=exp.replace(/x²/g,"x**2");

exp=exp.replace(/(\d)x/g,"$1*x");

exp=exp.replace(/x(\d)/g,"x*$1");

exp=exp.replace(/(\d)\(/g,"$1*(");

exp=exp.replace(/\)\(/g,")*(");

exp=exp.replace(/\)x/g,")*x");

exp=exp.replace(/π/g,"Math.PI");

exp=exp.replace(/√\(/g,"Math.sqrt(");

exp=exp.replace(/sin/g,"Math.sin");

exp=exp.replace(/cos/g,"Math.cos");

exp=exp.replace(/tan/g,"Math.tan");

return exp;

}

// ----------------
// 그래프
// ----------------

function graph(func,color){

ctx.strokeStyle=color;

ctx.lineWidth=2;

ctx.beginPath();

let first=true;

for(let px=0;px<canvas.width;px++){

let x=(px-OX)/SCALE;

let y=func(x);

if(isNaN(y)) continue;

let py=OY-y*SCALE;

if(first){

ctx.moveTo(px,py);

first=false;

}else{

ctx.lineTo(px,py);

}

}

ctx.stroke();

}

// ----------------
// 그리기
// ----------------

function drawEquation(){

drawGrid();

let exp=convert(input.value);

try{

graph(function(x){

return eval(exp);

},"red");

}

catch{

alert("식을 확인하세요.");

}

}

drawBtn.onclick=drawEquation;


// ----------------
// 계산기
// ----------------

document.querySelectorAll(".calculator button").forEach(btn=>{

btn.onclick=function(){

let t=this.innerText;

if(t=="="){

drawEquation();

return;

}

if(t=="⌫"){

input.value=input.value.slice(0,-1);

return;

}

if(t=="×") t="*";

if(t=="÷") t="/";

if(t=="π") t="π";

if(t=="√") t="√(";

if(t=="x²") t="²";

if(t=="ans") return;

input.value+=t;

}

});


// ----------------
// 페이지 전환
// ----------------

function showPage(name){

document.querySelectorAll("#content > div").forEach(div=>{

div.style.display="none";

});

document.getElementById(name+"Page").style.display="block";

}

// ====================================
// script.js ②
// 도형 그리기
// ====================================

let tool = "move";

let points = [];
let segments = [];
let lines = [];
let circles = [];

let firstPoint = null;

// 도구 선택
document.getElementById("moveTool").onclick = () => tool = "move";
document.getElementById("pointTool").onclick = () => tool = "point";
document.getElementById("segmentTool").onclick = () => tool = "segment";
document.getElementById("lineTool").onclick = () => tool = "line";
document.getElementById("circleTool").onclick = () => tool = "circle";

// 다시 그리기
function redraw(){

    drawGrid();

    // 직선
    ctx.strokeStyle = "#00aa00";
    ctx.lineWidth = 2;

    lines.forEach(l=>{

        let dx=l.x2-l.x1;
        let dy=l.y2-l.y1;

        let len=Math.sqrt(dx*dx+dy*dy);

        let ux=dx/len;
        let uy=dy/len;

        ctx.beginPath();

        ctx.moveTo(
            l.x1-ux*2000,
            l.y1-uy*2000
        );

        ctx.lineTo(
            l.x2+ux*2000,
            l.y2+uy*2000
        );

        ctx.stroke();

    });

    // 선분
    ctx.strokeStyle="blue";

    segments.forEach(s=>{

        ctx.beginPath();

        ctx.moveTo(s.x1,s.y1);

        ctx.lineTo(s.x2,s.y2);

        ctx.stroke();

    });

    // 원
    ctx.strokeStyle="purple";

    circles.forEach(c=>{

        ctx.beginPath();

        ctx.arc(
            c.x,
            c.y,
            c.r,
            0,
            Math.PI*2
        );

        ctx.stroke();

    });

    // 점
    ctx.fillStyle="red";

    points.forEach(p=>{

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            5,
            0,
            Math.PI*2
        );

        ctx.fill();

    });

}

// 마우스 클릭

canvas.addEventListener("click",e=>{

    const rect=canvas.getBoundingClientRect();

    const x=e.clientX-rect.left;

    const y=e.clientY-rect.top;

    // 점

    if(tool=="point"){

        points.push({x,y});

        redraw();

        return;

    }

    // 선분

    if(tool=="segment"){

        if(firstPoint==null){

            firstPoint={x,y};

        }

        else{

            segments.push({

                x1:firstPoint.x,
                y1:firstPoint.y,

                x2:x,
                y2:y

            });

            firstPoint=null;

            redraw();

        }

        return;

    }

    // 직선

    if(tool=="line"){

        if(firstPoint==null){

            firstPoint={x,y};

        }

        else{

            lines.push({

                x1:firstPoint.x,
                y1:firstPoint.y,

                x2:x,
                y2:y

            });

            firstPoint=null;

            redraw();

        }

        return;

    }

    // 원

    if(tool=="circle"){

        if(firstPoint==null){

            firstPoint={x,y};

        }

        else{

            let r=Math.sqrt(

                (x-firstPoint.x)**2+

                (y-firstPoint.y)**2

            );

            circles.push({

                x:firstPoint.x,
                y:firstPoint.y,
                r:r

            });

            firstPoint=null;

            redraw();

        }

    }

});

// 그래프를 그린 뒤에도 도형 유지
const oldDraw = drawEquation;

drawEquation = function(){

    redraw();

    oldDraw();

};

// ====================================
// script.js ③
// 계산 기능
// ====================================

// ---------- 연립일차방정식 ----------

function solveSystem(){

    const e1=document.getElementById("eq1").value.replace(/\s/g,"");
    const e2=document.getElementById("eq2").value.replace(/\s/g,"");

    try{

        let r1=parseEquation(e1);
        let r2=parseEquation(e2);

        let D=r1.a*r2.b-r2.a*r1.b;

        if(D==0){

            document.getElementById("systemAnswer").innerHTML=
            "해가 없거나 무수히 많습니다.";

            return;

        }

        let Dx=r1.c*r2.b-r2.c*r1.b;
        let Dy=r1.a*r2.c-r2.a*r1.c;

        let x=Dx/D;
        let y=Dy/D;

        document.getElementById("systemAnswer").innerHTML=
        `
        <h3>정답</h3>
        x = ${x}<br>
        y = ${y}
        `;

    }catch{

        document.getElementById("systemAnswer").innerHTML=
        "식을 다시 입력하세요.<br><br>예 : 2x+y=5";

    }

}

// ax+by=c 형태 해석
function parseEquation(str){

    let s=str.split("=");

    let left=s[0];
    let right=Number(s[1]);

    left=left.replace(/-/g,"+-");

    let terms=left.split("+");

    let a=0;
    let b=0;

    terms.forEach(t=>{

        if(t.includes("x")){

            t=t.replace("x","");

            if(t=="") t=1;
            if(t=="-") t=-1;

            a+=Number(t);

        }

        else if(t.includes("y")){

            t=t.replace("y","");

            if(t=="") t=1;
            if(t=="-") t=-1;

            b+=Number(t);

        }

    });

    return {a,b,c:right};

}


// ---------- 경우의 수 ----------

function calcCase(){

    let shirt=Number(document.getElementById("shirt").value);

    let pants=Number(document.getElementById("pants").value);

    if(isNaN(shirt)||isNaN(pants)){

        document.getElementById("caseAnswer").innerHTML=
        "숫자를 입력하세요.";

        return;

    }

    document.getElementById("caseAnswer").innerHTML=

    `<h2>${shirt*pants} 가지</h2>`;

}


// ---------- 피타고라스 ----------

function calcPythagoras(){

let a=document.getElementById("a").value;
let b=document.getElementById("b").value;
let c=document.getElementById("c").value;

a=a==""?null:Number(a);
b=b==""?null:Number(b);
c=c==""?null:Number(c);

let ans="";

if(c==null){

c=Math.sqrt(a*a+b*b);

ans="빗변 = "+c.toFixed(2);

}

else if(a==null){

a=Math.sqrt(c*c-b*b);

ans="밑변 = "+a.toFixed(2);

}

else if(b==null){

b=Math.sqrt(c*c-a*a);

ans="높이 = "+b.toFixed(2);

}

document.getElementById("pythagorasAnswer").innerHTML=

"<h2>"+ans+"</h2>";

}


// ---------- 일차부등식 ----------
// 현재는 ax+b>c 또는 ax+b<c 형태 지원

function solveIneq(){

let txt=document.getElementById("ineqInput").value.replace(/\s/g,"");

let sign=">";

if(txt.includes("<")) sign="<";

let p=txt.split(sign);

let left=p[0];
let right=Number(p[1]);

let m=left.match(/^([+-]?\d*)x([+-]\d+)?$/);

if(!m){

document.getElementById("ineqAnswer").innerHTML=
"예) 2x+3>7";

return;

}

let a=m[1];

if(a=="") a=1;
if(a=="+") a=1;
if(a=="-") a=-1;

a=Number(a);

let b=Number(m[2]||0);

let x=(right-b)/a;

if(a<0){

sign=(sign==">")?"<":">";

}

document.getElementById("ineqAnswer").innerHTML=

`<h2>x ${sign} ${x}</h2>`;

}

// ====================================
// script.js ④
// 저장 / 불러오기 / 새 파일
// ====================================

// 좌표 표시
canvas.addEventListener("mousemove",function(e){

    const rect=canvas.getBoundingClientRect();

    const px=e.clientX-rect.left;
    const py=e.clientY-rect.top;

    const x=((px-OX)/SCALE).toFixed(2);
    const y=((OY-py)/SCALE).toFixed(2);

    canvas.title="("+x+", "+y+")";

});

// ----------------------
// 새 파일
// ----------------------

document.getElementById("newBtn").onclick=function(){

    if(!confirm("새 파일을 만드시겠습니까?")) return;

    points=[];
    segments=[];
    lines=[];
    circles=[];

    input.value="";

    redraw();

};

// ----------------------
// 저장
// ----------------------

document.getElementById("saveBtn").onclick=function(){

    const data={

        points:points,

        segments:segments,

        lines:lines,

        circles:circles,

        equation:input.value

    };

    localStorage.setItem("GeoMath",JSON.stringify(data));

    alert("저장되었습니다.");

};

// ----------------------
// 불러오기
// ----------------------

document.getElementById("loadBtn").onclick=function(){

    let txt=localStorage.getItem("GeoMath");

    if(!txt){

        alert("저장된 파일이 없습니다.");

        return;

    }

    let data=JSON.parse(txt);

    points=data.points||[];

    segments=data.segments||[];

    lines=data.lines||[];

    circles=data.circles||[];

    input.value=data.equation||"";

    redraw();

    if(input.value!=""){

        drawEquation();

    }

};

// ----------------------
// Delete 키로 전체 삭제
// ----------------------

document.addEventListener("keydown",function(e){

    if(e.key=="Delete"){

        if(confirm("모든 도형을 삭제할까요?")){

            points=[];
            segments=[];
            lines=[];
            circles=[];

            redraw();

        }

    }

});