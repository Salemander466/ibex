define_ibex_controller({
      name: "MyPractice",

      jqueryWidget: {
          _init: function () {
                this.options.transfer = null;
                this.element.VBox({
                      options: this.options,
                      triggers: [1],
                      padding: "1em",
                      children: [
                            "Message", this.options,
                            "DashedSentence", this.options
                ]
                  });
          }
      },

      properties: { }
});

var exp = seq(sepWith("sep", seq("practice", "startexp", rshuffle(startsWith("dist"), startsWith("filler")))));
var shuffleSequence = seq("intro", "setcounter", "instructions", exp, "sr", "end");
var practiceItemTypes = ["practice"];

var ds = "DashedSentence";
var q = "Question";

var defaults = [
    "DashedSentence", {mode: "self-paced reading"},
    "Question", {autoFirstChar: true, hasCorrect: true, randomOrder: false, as: ["Yes", "No"], showNumbers: false},
    "Separator", {transfer: 1000, normalMessage: "Please wait for the next sentence.", errorMessage: "Wrong! Please wait for the next sentence."},
	"Message", {hideProgressBar: false, transfer: "click"}
];

var items = [

    ["sr", "__SendResults__", { }],

["sep", "Separator", { }],

    ["intro", "Form", {html: { include: "intro.html" }}],
    ["instructions", "Message", {html: { include: "instructions.html" }}],
    ["startexp", "Message", {html: "This is the end of the practice session. The experiment begins now."}],
    ["end", "Message", {html: { include: "end.html" }, transfer: null}],

    ["setcounter", "__SetCounter__", { }],

    ["practice", "MyPractice", {html: "<p style=\"text-align: center\">Use the spacebar to read the sentence.</p>",
                                s: "This is a practice item."}, "Message", {html: "Good. Most times a sentence will be followed by a question, which checks if you read and understood the sentence."}
                                 ],

    ["practice", "MyPractice", {html: "<p style=\"text-align: center\">Use the spacebar to read the sentence.</p>",
                                s: "Every violin in this orchestra is made by European craftsmen."},
     "Question", {q: "Does the orchestra have instruments from Europe?", hasCorrect: 0}],

    ["practice", "MyPractice", {html: "<p style=\"text-align: center\">Use the spacebar to read the sentence.</p>",
                                s: "This is the last practice item."}, "Message", {html: "Some of the sentences might be complicated. Make sure you understand the sentence, because often you will be asked a question about the sentence you read. If you answer incorrectly you will be notified about that. If you answer more than one fourth incorrectly, we cannot validate whether you actually read sentences and we will not compensate you for the experiment."}
                                 ],

[["dist-item1-indiv-UE", 1], ds, {s: "The teacher believes that the students\n borrowed a book when the class was in the library."}, q, {q: "Were the students in the library?", hasCorrect: 0}],
[["dist-item1-indiv-DE", 1], ds, {s: "The teacher doubts that the students\n borrowed a book when the class was in the library."}, q, {q: "Were the students in the library?", hasCorrect: 0}],

[["dist-item2-indiv-UE", 2], ds, {s: "The jury thinks that the girls\n wrote a sonnet after the class had read Shakespeare."}, q, {q: "Did the class read Dostojewski?", hasCorrect: 1}],
[["dist-item2-indiv-DE", 2], ds, {s: "The jury doesn't think that the girls\n wrote a sonnet after the class had read Shakespeare."}, q, {q: "Did the class read Dostojewski?", hasCorrect: 1}],

["filler1", ds, {s: "The gentleman read Dickens while waiting\n for a friend to arrive by train from London."}, q, {q: "Was the gentleman waiting for a friend?", hasCorrect: 0}],
["filler2", ds, {s: "The philanthropist published T.S.Eliot\n just two years before his death."}, q, {q: "Was T.S. Eliot published by a philanthropist?", hasCorrect: 0}]

];
