export default function createFID({
    freq = 2, // スピン周波数との差(単位kHz)
    decay = 300,// スピンの減衰
    tMax = 10.24,// どの時間まで計算するのか（ms）
    dt = 0.01,// 時間の刻み幅（ms）
    config= {
        axis: {
            lineWidth: 1, //グラフの軸線の太さ
            color: "#000000" //グラフの軸線の色
        },
        data: {
            lineWidth:  2, //グラフの結果線の太さ
            color: "#FF0000" //グラフの結果線の色
        }
    }
} = {}
){
    const target = document.querySelector("#fid-graph")
    function fid(t) {
        return Math.cos(freq * t * 2 * Math.PI) * Math.exp(-decay * t * 0.001);
    }

    const canvas = document.createElement("canvas")
    const width = 400;
    const height = 300;
    canvas.style.width = "60%"
    canvas.width = width;
    canvas.height = height;
    canvas.style.maxWidth = '400px';
    canvas.style.maxHeight = '300px';

    const ctx = canvas.getContext("2d")

    ctx.lineWidth = config.axis.lineWidth
    ctx.strokeStyle = config.axis.color
    
    ctx.beginPath()
    ctx.moveTo(0,height/2)
    ctx.lineTo(width,height/2)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(config.axis.lineWidth/2,0)
    ctx.lineTo(config.axis.lineWidth/2,height)
    ctx.stroke()

    const data = [];
    for(let i=0; i < tMax/dt; i++){
        const t = dt * i
        data.push({
            t: t,
            fid: fid(t),
        })
    }

    function toX(i, data){
        return (width / data.length)*i 
    }

    function toY(i, data){
        return -(height / 2) * data[i].fid + height/2
    }
    ctx.lineWidth = config.data.lineWidth
    ctx.strokeStyle = config.data.color

    for (let i=0; i < data.length-1; i++){
        ctx.beginPath()
        ctx.moveTo(toX(i, data), toY(i, data))
        ctx.lineTo(toX(i + 1, data),toY(i + 1, data))
        ctx.stroke()
    }
    target.append(canvas)
    return data;
}


