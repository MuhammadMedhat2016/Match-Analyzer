import { openSync, writeFileSync } from 'fs';

export interface OutputChannel {
  print(report: string): void;
}

export class ConsoleOutputChannel implements OutputChannel {
  print(report: string): void {
    console.log(report);
  }
}

export class HtmlOutputChannel implements OutputChannel {
  outputFileName: string = 'report.html';
  constructor(outputFileName: string) {
    this.outputFileName = outputFileName;
  }
  print(report: string): void {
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
