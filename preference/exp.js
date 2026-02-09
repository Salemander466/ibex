var shuffleSequence = seq("intro", "startpractice", sepWith("sep", seq("practice")), "startexp", sepWith("sep", rshuffle(startsWith("exp"), startsWith("filler"), startsWith("control"))));

var practiceItemTypes = ["practice"];

var q = "Question";

var defaults = [ "Separator", { transfer: 1000, normalMessage: "Please wait for the next sentence.", errorMessage: "Wrong. Please wait for the next sentence." },
"Question", {instructions: "Select the most appropriate paraphrase.", hasCorrect: false, randomOrder: true, showNumbers: false}, "Message", { hideProgressBar: true } ];

var items = [ ["sep", "Separator", { }],

["intro", "Form", { html: { include: "example_intro.html" } }],

["startexp", "Message", {html: "This is the end of the practice session. The experiment begins now."}],
["startpractice", "Message", {html: "We start with two practice items."}],
["practice", q, {q: "John likes a book.",
                 as: ["There is a book that John likes.", "There is a movie that John likes."], hasCorrect: 0}],
["practice", q, {q: "John is a bachelor.", 
                 as: ["John is an unmarried man.", "John is a married man."], hasCorrect: 0}],

[["exp-pass-item1", 1], q, {q: "A book was liked by a boy.", as: ["A boy liked a book.", "A book was liked by a boy."]}],
[["exp-active-item1", 1], q, {q: "A boy liked a book.", as: ["A boy liked a book.", "A book was liked by a boy."]}],

[["exp-pass-item2", 2], q, {q: "A movie was watched by a woman.", as: ["A movie was watched by a woman.", "A woman watched a movie."]}],
[["exp-active-item2", 2], q, {q: "A woman watched a movie.", as: ["A movie was watched by a woman.", "A woman watched a movie."]}],

["control-item1", q, {q: "Only John was sick.", as: ["Nobody but John was sick.", "Everybody except John was sick."]}],

["filler-item1", q, {q: "I enjoyed a show.", as: ["I enjoyed something.", "I did not enjoy a book."]}],



];
