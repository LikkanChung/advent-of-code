import {existsSync, writeFileSync, readFileSync, copyFileSync} from 'fs';
import {join} from 'path';

const USAGE = `
Advent of Code Utility:
To start a new day:
 > npm run init <day>
 Where <day> is the calendar day (1, 2, ... 25)
 This will create the template solution file and test/real data files 

To test a solution:
 > npm run test <day> <part> 
 Where <part> is either \`1\` or \`2\`

To solve a solution with the real data:
 > npm run solve <day> <part> 
 Where <part> is either \`1\` or \`2\`
`;

function init(day: string, realDataDir: string, testDataDir: string, solutionDir: string, templateFile: string): void {
    console.log(`Initialising Day ${day} solution files`);
    
    // Create data files
    const realDataPath = join(realDataDir, `day${day}.txt`);
    const testDataPath = join(testDataDir, `day${day}.txt`);
    
    if (!existsSync(realDataPath)) {
        writeFileSync(realDataPath, '');
    }
    if (!existsSync(testDataPath)) {
        writeFileSync(testDataPath, '');
    }
    
    // Copy template to solution file if it doesn't exist
    const solutionPath = join(solutionDir, `day${day}.ts`);
    if (!existsSync(solutionPath)) {
        const templatePath = join(solutionDir, templateFile);
        copyFileSync(templatePath, solutionPath);
        console.log(`Created ${solutionPath}`);
    } else {
        console.log(`${solutionPath} already exists`);
    }
}

async function solve(day: string, part: string, dataDir: string): Promise<void> {
    // Load the solution module dynamically
    const solutionPath = join(__dirname, 'solution', `day${day}.ts`);
    
    if (!existsSync(solutionPath)) {
        console.error(`Error: Solution file ${solutionPath} does not exist`);
        return;
    }
    
    const module = require(solutionPath);
    
    // Read the data file
    const dataFile = join(dataDir, `day${day}.txt`);
    const data = readFileSync(dataFile, 'utf-8').split('\n');
    
    // Call the appropriate part function
    if (part === '1') {
        module.part1(data);
    } else if (part === '2') {
        module.part2(data);
    } else {
        console.error('Error: Solution must be part 1 or 2');
    }
}

function main(): void {
    const args = process.argv.slice(2);
    
    if (args.length === 0) {
        console.log(USAGE);
        return;
    }
    
    const utility = args[0]; // init or test or solve
    const day = args[1]; // 1 to 25
    
    const TEST_DATA_DIR = 'test-input';
    const REAL_DATA_DIR = 'input';
    const SOLUTION_DIR = 'solution';
    const TEMPLATE_SOLUTION = 'template.ts';
    
    if (utility === 'init') {
        if (!day) {
            console.error('Error: Please provide a day number');
            return;
        }
        init(day, REAL_DATA_DIR, TEST_DATA_DIR, SOLUTION_DIR, TEMPLATE_SOLUTION);
    } else if (utility === 'test' || utility === 'solve') {
        let part : string | undefined = args[2];
        if (!day || !part) {
            console.error('Error: Please provide both day and part arguments');
            return;
        }
        solve(day, part, utility === 'test' ? TEST_DATA_DIR : REAL_DATA_DIR);
    } else {
        console.error('Error: argument must be init, test, or solve');
        console.log(USAGE);
    }
}

main();
