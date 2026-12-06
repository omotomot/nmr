
export default function drawFFT(data, {
    config = {
        axis: {
            lineWidth: 1,//グラフの軸線の太さ
            color: "#000000"//グラフの軸線の色
        },
        data: {
            lineWidth: 2,//グラフの結果線の太さ
            color: "#0000ff"//グラフの結果線の色
        }
    }
} = {}) {
    const target = document.querySelector("#fft-graph");

    if (!target) {
        throw new Error("#fft-graph が見つかりません");
    }

    const canvas = document.createElement("canvas");
    const width = 400;
    const height = 300;

    canvas.style.width = "60%";
    canvas.style.maxWidth = "400px";
    canvas.style.maxHeight = "300px";

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        throw new Error("Canvasのコンテキストを取得できません");
    }

    // 最大値を取得
    const maxFrequency = data[data.length - 1].frequency;
    const maxAmplitude = Math.max(
        ...data.map(d => d.amplitude)
    );

    // 軸の描画
    ctx.lineWidth = config.axis.lineWidth;
    ctx.strokeStyle = config.axis.color;

    ctx.beginPath();
    ctx.moveTo(0, height - 1);
    ctx.lineTo(width, height - 1);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(config.axis.lineWidth/2, 0);
    ctx.lineTo(config.axis.lineWidth/2, height);
    ctx.stroke();

    // スペクトルの描画
    ctx.lineWidth = config.data.lineWidth;
    ctx.strokeStyle = config.data.color;

    ctx.beginPath();

    for (let i = 0; i < data.length; i++) {
        const x =
            (data[i].frequency / maxFrequency) * width;

        const y = maxAmplitude === 0
            ? height / 2
            : height - (data[i].amplitude / maxAmplitude) * height;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.stroke();

    target.append(canvas);

    return data;
}
