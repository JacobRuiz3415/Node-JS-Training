process.stdout.write("Hello \n \n");

const questions = [
    "What is ypur name?",
    "What would you reather be doing",
    "What is your preferred programming language"
];

const answers = [];

function ask(i = 0) {
    process.stdout.write(`\n\n\n ${questions[i]}`);
    process.stdout.write(` > `);
}


process.stdin.on("data", function (data){
    answers.push(data.toString().trim());
    if (answers.length < questions.length){
        ask(answers.length);
    }
    else{
        process.exit();
    }});

process.on("exit", function(){
    process.stdout.write("\n\n\n\n");
    process.stdout.write(`Go ${answers[1]} ${answers[0]} you cam finish writing ${answers[2]} later`);
});

//ask(answer.length);

