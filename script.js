document.addEventListener('DOMContentLoaded',()=>{

    const questionContainer = document.getElementById("question-container")
    const questionText = document.getElementById("question-text")
    const choicesList = document.getElementById("choices-list")
    const nextBtn = document.getElementById("next-btn")
    const resultContainer = document.getElementById("result-container")
    const scoreDisplay = document.getElementById("score")
    const restartBtn = document.getElementById("restart-btn")
    const startBtn = document.getElementById("start-btn")

    const questions = [
    {
      question: "What is the capital of France?",
      choices: ["Paris", "London", "Berlin", "Madrid"],
      answer: "Paris",
    },
    {
      question: "Which planet is known as the Red Planet?",
      choices: ["Mars", "Venus", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      question: "Who wrote 'Hamlet'?",
      choices: [
        "Charles Dickens",
        "Jane Austen",
        "William Shakespeare",
        "Mark Twain",
      ],
      answer: "William Shakespeare",
    },
    ]

    let questionCount = 0
    let currScore = 0
    let alreadyAnswered = false
    startBtn.addEventListener('click', startQuiz)

    nextBtn.addEventListener('click', ()=>{
      questionCount++
      if(questionCount < questions.length){
        showQuestion()
      }
      else{
        showResult()
      }
    })


    restartBtn.addEventListener('click', ()=>{
      questionCount = 0
      currScore = 0
      startQuiz()
    })

    function startQuiz(){
        startBtn.classList.add("hidden")
        resultContainer.classList.add("hidden")
        questionContainer.classList.remove("hidden")
        showQuestion()
    }
    
    function showQuestion(){
        alreadyAnswered = false 
        nextBtn.classList.add("hidden")
        questionText.textContent = questions[questionCount].question
        choicesList.innerHTML = ""
        for(const choice of questions[questionCount].choices){
          const li = document.createElement("li")
          li.textContent = choice
          li.addEventListener('click', ()=> selectAnswer(choice))
          choicesList.appendChild(li)
        }
    }

    function selectAnswer(choice){
      if(alreadyAnswered) return
      else{
        alreadyAnswered = true
        const correctAnswer = questions[questionCount].answer
        if(choice === correctAnswer) currScore++ 
        nextBtn.classList.remove("hidden")
      }
      
    }

    function showResult(){
      questionContainer.classList.add('hidden')
      resultContainer.classList.remove('hidden')
      scoreDisplay.textContent = `${currScore} of ${questions.length}`
    }
})