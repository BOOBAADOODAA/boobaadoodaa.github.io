//This Is a list of all the images that will be used in the quiz.
const quiz_images = {
  "blue_tit.jpg": "Blue Tit",
  "great_tit.jpg": "Great Tit",
  "goldfinch.jpg": "European Goldfinch",
  "chaffinch.jpg": "Chaffinch",
  "robin.jpg": "European Robin",
  "blackbird.jpg": "Common Blackbird",
  "song_thrush.jpg": "Song Thrush",
  "house_sparrow.jpg": "House Sparrow",
  "wren.jpg": "Eurasian Wren",
  "dunnock.jpg": "Dunnock",
  "greenfinch.jpg": "European Greenfinch",
  "great_spotted_woodpecker.jpg": "Great Spotted Woodpecker",
  "long_tailed_tit.jpg": "Long-tailed Tit",
  "nuthatch.jpg": "Eurasian Nuthatch",
  "bullfinch.jpg": "Eurasian Bullfinch",
  "starling.jpg": "Common Starling",
  "woodpigeon.jpg": "Common Woodpigeon",
  "magpie.jpg": "Eurasian Magpie",
  "jay.jpg": "Eurasian Jay",
};
//This is a list of all the decoys that will be used in the quiz.
const decoys = [
  "Coal Tit",
  "Marsh Tit",
  "Willow Tit",
  "Mistle Thrush",
  "Redwing",
  "Fieldfare",
  "Tree Sparrow",
  "Pied Wagtail",
  "Grey Wagtail",
  "Siskin",
  "Linnet",
  "Brambling",
  "Hawfinch",
  "Collared Dove",
  "Stock Dove",
  "Carrion Crow",
  "Jackdaw",
  "Rook",
  "Goldcrest",
  "Firecrest",
  "Treecreeper",
  "Green Woodpecker",
  "Lesser Spotted Woodpecker",
  "Blackcap",
  "Chiffchaff",
  "Spotted Flycatcher",
  "Avocado",
];
//The document gets add event listener when the page is loaded.(Rephrase it)
document.addEventListener("DOMContentLoaded", () => {
  const startQuiz = document.getElementById("start-quiz");
  if (startQuiz) {
    startQuiz.addEventListener("click", (e) => {
      document.getElementById("good").className = "hidden";
      document.getElementById("bad").className = "hidden";
      const qset = new Set();
      const keys = Object.keys(quiz_images);
      while (qset.size < 5) {
        var idx = Math.floor(Math.random() * keys.length);
        qset.add(idx);
      }
      const quiz_form = document.getElementById("quiz");
      quiz_form.replaceChildren();
      const question_template = document.getElementById("questions");
      var answer_1 = true;
      for (const id of qset) {
        const question = question_template.content.cloneNode(true);
        if (answer_1) {
          question.querySelector("fieldset").disabled = false;
          answer_1 = false;
        }
        const stride = id * 5 + 1;
        const img = keys[id];
        const dset = new Set();
        while (dset.size < 2) {
          var idx = Math.floor(Math.random() * decoys.length);
          dset.add(decoys[idx]);
        }
        dset.add(quiz_images[img]);
        const random_decoys = [...dset];
        var correct = 0;
        const answer_buttons = question.querySelectorAll(".a");
        question.querySelector(".quiz-img").src = `img/${img}`;
        for (let idx = 0; idx < 3; idx++) {
          answer_buttons[idx].value = random_decoys[(idx + stride) % 3];
          answer_buttons[idx].id = img;
          answer_buttons[idx].addEventListener("click", (e) => {
            if (quiz_images[e.target.id] == e.target.value) {
              correct = correct + 1;
              console.log("correct");
            }
            const nextElementSibling =
              e.target.closest("fieldset").nextElementSibling;
            if (nextElementSibling) {
              nextElementSibling.disabled = false;
              nextElementSibling.scrollIntoView({
                behavior: "smooth",
              });
            } else {
              if (correct >= 4) {
                document.getElementById("score_good").innerText = correct;
                document.getElementById("good").className = "show";
                document.getElementById("good").scrollIntoView({
                  behavior: "smooth",
                });
              } else {
                document.getElementById("score_bad").innerText = correct;
                document.getElementById("bad").className = "show";
                document.getElementById("bad").scrollIntoView({
                  behavior: "smooth",
                });
              }
            }
            e.target.closest("fieldset").disabled = true;
          });
        }
        quiz_form.appendChild(question);
      }
    });
  }
});
