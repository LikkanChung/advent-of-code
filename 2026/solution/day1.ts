export function part1(inputData: string[]): void {
    let counts: {[key: string]: number} = {};
    inputData.forEach(line => {
        if (counts[line]) {
            counts[line]++;
        } else {
            counts[line] = 1;
        }
    });
    const sortedCounts = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    console.log(parseInt(sortedCounts[0][0], 10) * parseInt(sortedCounts[1][0], 10) * parseInt(sortedCounts[2][0], 10));
}

export function part2(inputData: string[]): void {
        let counts: {[key: string]: number} = {};
    inputData.forEach(line => {
        if (counts[line]) {
            counts[line]++;
        } else {
            counts[line] = 1;
        }
    });
    const sortedCounts = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    console.log(parseInt(sortedCounts[sortedCounts.length - 1][0], 10) * parseInt(sortedCounts[sortedCounts.length - 2][0], 10) * parseInt(sortedCounts[sortedCounts.length - 3][0], 10));
}
