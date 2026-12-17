
export default function FFT(data, { dt } = {}) {
    const N = data.length;
    
    // データ数が2の累乗か確認
    if (N < 2 || (N & (N - 1)) !== 0) {
        throw new Error("データ数は2の累乗にしてください");
    }

    // 時間間隔を取得（単位 ms）
    if (dt === undefined) {
        dt = data[1].t - data[0].t;
    }

    if (!(dt > 0)) {
        throw new Error("dtは正の数にしてください");
    }

    // 入力データを複素数配列に変換
    const re = data.map(d =>
        typeof d === "number" ? d : d.fid
    );
    const im = new Array(N).fill(0);

    if (re.some(v => !Number.isFinite(v))) {
        throw new Error("入力データに不正な値があります");
    }

    // ビット反転による並べ替え
    let j = 0;

    for (let i = 1; i < N; i++) {
        let bit = N >> 1;

        while (j & bit) {
            j ^= bit;
            bit >>= 1;
        }

        j ^= bit;

        if (i < j) {
            [re[i], re[j]] = [re[j], re[i]];
            [im[i], im[j]] = [im[j], im[i]];
        }
    }

    // Cooley-Tukey FFT
    for (let size = 2; size <= N; size *= 2) {
        const half = size / 2;
        const angle = -2 * Math.PI / size;

        const wRe = Math.cos(angle);
        const wIm = Math.sin(angle);

        for (let start = 0; start < N; start += size) {
            let currentRe = 1;
            let currentIm = 0;

            for (let k = 0; k < half; k++) {
                const even = start + k;
                const odd = even + half;

                const oddRe =
                    re[odd] * currentRe -
                    im[odd] * currentIm;

                const oddIm =
                    re[odd] * currentIm +
                    im[odd] * currentRe;

                const evenRe = re[even];
                const evenIm = im[even];

                re[even] = evenRe + oddRe;
                im[even] = evenIm + oddIm;

                re[odd] = evenRe - oddRe;
                im[odd] = evenIm - oddIm;

                const nextRe =
                    currentRe * wRe - currentIm * wIm;

                const nextIm =
                    currentRe * wIm + currentIm * wRe;

                currentRe = nextRe;
                currentIm = nextIm;
            }
        }
    }

    // 周波数と正規化した振幅を計算
    const result = [];

    for (let k = 0; k <= N / 2; k++) {
        const magnitude = Math.sqrt(
            re[k] * re[k] + im[k] * im[k]
        );

        // 正規化
        const amplitude =
            magnitude / N * (k === 0 || k === N / 2 ? 1 : 2);

        result.push({
            frequency: k / (N * dt),
            amplitude,
            re: re[k],
            im: im[k]
        });
    }

    return result;
}
