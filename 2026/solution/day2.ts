export function part1(inputData: string[]): void {
    for (const item of inputData) {
        let steps = 0;
        let waypoints = 'r' + item;
        for (let i = 0; i < waypoints.length - 1; i++) {
            steps += calculateDistance(waypoints[i], waypoints[i + 1]);
        }
        console.log(steps);
    }
}

export function part2(inputData: string[]): void {
    for (const item of inputData) {
        let current = 'r';
        let steps = 0;
        let available: {[key: string]: number} = parseInput(item);
        let canStop = false;
        while (!canStop) {
            let maxNext = 0;
            let maxNextChar = '';
            for (const char of Object.keys(available)) {
                if (calculateDistance(current, char) > maxNext && available[char] > 0) {
                    maxNext = calculateDistance(current, char);
                    maxNextChar = char;
                }
            }
            steps += calculateDistance(current, maxNextChar);
            current = maxNextChar;
            available[maxNextChar]--;
            if (Object.values(available).every(v => v === 0)) {
                canStop = true;
            }
        }
        console.log(steps);
    }
}

function calculateDistance(from: string, to: string): number {
    const waypoints = 'roygbvroygbv';
    const fromIndex = waypoints.indexOf(from);
    const toIndex = waypoints.substring(fromIndex + 1).indexOf(to) + fromIndex + 1;
    return toIndex - fromIndex;
}

function parseInput(line: string): {[key: string]: number} {
    let waypoints: {[key: string]: number} = {};
    for (const char of line) {
        if (!waypoints[char]) {
            waypoints[char] = 0;
        }
        waypoints[char]++;
    }
    return waypoints;
}