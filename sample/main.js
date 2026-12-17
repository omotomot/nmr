import NMR from "../src/index.js"

const fid = NMR.createFID({
    freq: 2,     // スピン周波数との差(kHz)
    decay: 300,  // スピンの減衰
    tMax: 10.24, // どの時間まで計算するのか（ms）
    dt: 0.01,    // 時間の刻み幅（ms）
    config: {
        axis: {
            lineWidth: 1, //グラフの軸線の太さ
            color: "#000000" //グラフの軸線の色
        },
        data: {
            lineWidth:  2, //グラフの結果線の太さ
            color: "#ff0000" //グラフの結果線の色
        }
    }
});

const fftData = NMR.fft(fid)

NMR.drawFFT(fftData,{
    config :{
        axis: {
            lineWidth: 1,//グラフの軸線の太さ
            color: "#000000"//グラフの軸線の色
        },
        data: {
            lineWidth: 2,//グラフの結果線の太さ
            color: "#0000ff"//グラフの結果線の色
        }
    }
})