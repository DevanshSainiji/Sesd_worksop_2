#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const axios_1 = __importDefault(require("axios"));
class BaseCommand {
}
class GreetCommand extends BaseCommand {
    constructor() {
        super(...arguments);
        this.name = 'greet';
        this.description = 'Greet a person by name';
    }
    register(program) {
        program
            .command('greet <name>')
            .description(this.description)
            .action((name) => {
            console.log(`Hello ${name}`);
        });
    }
}
class AddCommand extends BaseCommand {
    constructor() {
        super(...arguments);
        this.name = 'add';
        this.description = 'Adding two Numbers';
    }
    register(program) {
        program
            .command('add <n1> <n2>')
            .description(this.description)
            .action((n1, n2) => {
            console.log(Number(n1) + Number(n2));
        });
    }
}
class SubCommand extends BaseCommand {
    constructor() {
        super(...arguments);
        this.name = 'sub';
        this.description = 'Subtract two Numbers';
    }
    register(program) {
        program
            .command('sub <n1> <n2>')
            .description(this.description)
            .action((n1, n2) => {
            console.log(Number(n1) - Number(n2));
        });
    }
}
class MulCommand extends BaseCommand {
    constructor() {
        super(...arguments);
        this.name = 'mul';
        this.description = 'Multiply Two Numbers';
    }
    register(program) {
        program
            .command('mul <n1> <n2>')
            .description(this.description)
            .action((n1, n2) => {
            console.log(Number(n1) * Number(n2));
        });
    }
}
class DivCommand extends BaseCommand {
    constructor() {
        super(...arguments);
        this.name = 'div';
        this.description = 'Divide two Numbers';
    }
    register(program) {
        program
            .command('div <n1> <n2>')
            .description(this.description)
            .action((n1, n2) => {
            if (Number(n2) === 0) {
                console.log("n2 Can't be Zero");
            }
            else {
                console.log(Number(n1) / Number(n2));
            }
        });
    }
}
class PokemonCommand extends BaseCommand {
    constructor() {
        super(...arguments);
        this.name = 'Pokemon';
        this.description = 'Pokemon Character';
    }
    register(program) {
        program
            .command('Pokemon')
            .description(this.description)
            .action(async () => {
            try {
                const res = await axios_1.default.get('https://pokeapi.co/api/v2/pokemon/pikachu');
                console.log(res.data.name);
            }
            catch (err) {
                console.log(err);
            }
        });
    }
}
class WordCountCommand extends BaseCommand {
    constructor() {
        super(...arguments);
        this.name = 'wordcount';
        this.description = 'Count words, characters and sentences in a text';
    }
    register(program) {
        program
            .command('wordcount <text>')
            .description(this.description)
            .action((text) => {
            const words = text.trim().split(/\s+/).filter(w => w.length > 0);
            const chars = text.length;
            const charsNoSpace = text.replace(/\s/g, '').length;
            const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
            console.log(`Words      : ${words.length}`);
            console.log(`Characters : ${chars}`);
            console.log(`Chars (no spaces): ${charsNoSpace}`);
            console.log(`Sentences  : ${sentences.length}`);
        });
    }
}
class ProperCommand extends BaseCommand {
    constructor() {
        super(...arguments);
        this.name = 'proper';
        this.description = 'Convert text to Proper Case (capitalize each word)';
    }
    register(program) {
        program
            .command('proper <text>')
            .description(this.description)
            .action((text) => {
            const result = text
                .toLowerCase()
                .split(' ')
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
            console.log(result);
        });
    }
}
class QuoteCommand extends BaseCommand {
    constructor() {
        super(...arguments);
        this.name = 'quote';
        this.description = 'Fetch a random inspirational quote';
    }
    register(program) {
        program
            .command('quote')
            .description(this.description)
            .action(async () => {
            try {
                const res = await axios_1.default.get('https://api.quotable.io/random');
                console.log(`"${res.data.content}"`);
                console.log(`  — ${res.data.author}`);
            }
            catch (err) {
                console.log('Could not fetch quote. Check internet connection.');
            }
        });
    }
}
class JokeCommand extends BaseCommand {
    constructor() {
        super(...arguments);
        this.name = 'joke';
        this.description = 'Fetch a random programming joke';
    }
    register(program) {
        program
            .command('joke')
            .description(this.description)
            .action(async () => {
            try {
                const res = await axios_1.default.get('https://v2.jokeapi.dev/joke/Programming?type=twopart');
                console.log(`Q: ${res.data.setup}`);
                console.log(`A: ${res.data.delivery}`);
            }
            catch (err) {
                console.log('Could not fetch joke. Check internet connection.');
            }
        });
    }
}
class CLI {
    constructor() {
        this.program = new commander_1.Command();
        this.commands = [
            new GreetCommand(),
            new AddCommand(),
            new SubCommand(),
            new MulCommand(),
            new DivCommand(),
            new PokemonCommand(),
            new WordCountCommand(),
            new ProperCommand(),
            new QuoteCommand(),
            new JokeCommand(),
        ];
    }
    registerAll() {
        for (const cmd of this.commands) {
            cmd.register(this.program);
        }
    }
    run() {
        this.registerAll();
        this.program.parse();
    }
}
const app = new CLI();
app.run();
