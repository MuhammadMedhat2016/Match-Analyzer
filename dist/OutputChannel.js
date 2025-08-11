import { openSync, writeFileSync } from 'fs';
export class ConsoleOutputChannel {
    print(report) {
        console.log(report);
    }
}
export class HtmlOutputChannel {
    outputFileName = 'report.html';
    constructor(outputFileName) {
        this.outputFileName = outputFileName;
    }
    print(report) {
        const html = `
        <!doctype html>
        <html>
            <head>
                <title>${this.outputFileName.split('.')[0]}-report</title>
            </head>
            <body>
                <h1>REPORT</h1>
                <p>${report}</p>
            </body>
        <html>
    `;
        const file = openSync(this.outputFileName, 'w');
        writeFileSync(file, html, { encoding: 'utf-8' });
    }
}
//# sourceMappingURL=OutputChannel.js.map