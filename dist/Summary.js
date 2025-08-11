export class Summary {
    matches;
    analyzer;
    outputChannel;
    constructor(matches, analyzer, outputChannel) {
        this.matches = matches;
        this.analyzer = analyzer;
        this.outputChannel = outputChannel;
    }
    buildAndReport() {
        const output = this.analyzer.run(this.matches);
        this.outputChannel.print(output);
    }
}
//# sourceMappingURL=Summary.js.map