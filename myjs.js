
let currentQuestionIndex = 0;
let score = 0;
const total = questions.length;

const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const endScreen = document.getElementById('end-screen');
const endTitle = document.getElementById('end-title');
const endText = document.getElementById('end-text');
const tryAgain = document.getElementById('try-again');

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderQuestion(idx) {
  const q = questions[idx];
  questionEl.innerText = (idx+1) + '. ' + q.question;
  answerEl.innerHTML = '';
  const answers = shuffleArray(q.answer.map(a => ({...a})));
  
  answers.forEach(ans => {
    const btn = document.createElement('button');
    btn.className = 'btn';
    btn.innerText = ans.text;
    btn.dataset.correct = ans.correct;
    btn.addEventListener('click', ()=>{
      const isCorrect = btn.dataset.correct === 'true';
      Array.from(answerEl.children).forEach(b=>{
        b.disabled=true;
        if(b.dataset.correct==='true') b.classList.add('correct');
      });
      if(isCorrect) { btn.classList.add('correct'); score++;nextBtn.classList.add('pulse');
  setTimeout(()=> nextBtn.classList.remove('pulse'), 1000); }
      else { btn.classList.add('incorrect'); }
      nextBtn.disabled=false;
    });
    answerEl.appendChild(btn);
  });

  nextBtn.disabled = true;
  prevBtn.disabled = idx===0;
   // ✅ Add counter update here
  const counterEl = document.getElementById('counter');
  if (counterEl) counterEl.innerText = `Question ${idx + 1} / ${questions.length}`;
  questionEl.style.display='block';
  answerEl.style.display='grid';
  endScreen.style.display='none';
    // newly added
    // console.log(idx,'kkk');
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) {
    const percent = Math.round(((idx + 1) / questions.length) * 100);
    progressBar.style.transition = 'width 0.3s ease';
    progressBar.style.width = `${percent}%`;
    }
    
}

nextBtn.addEventListener('click', ()=>{
  if(currentQuestionIndex>=total-1) return showResults();
  currentQuestionIndex++;
  renderQuestion(currentQuestionIndex);
});

prevBtn.addEventListener('click', ()=>{
  if(currentQuestionIndex>0) {
    currentQuestionIndex--;
    renderQuestion(currentQuestionIndex);
  }
});

function showResults() {
  questionEl.style.display='none';
  answerEl.style.display='none';
  endScreen.style.display='block';
  endTitle.innerText = `You scored ${score} / ${total}`;
  if(score===0) endText.innerText='Oof — time to hit the basics!';
  else if(score<5) endText.innerText='Nice try! A little more practice and you\'ll nail it.';
  else if(score<8) endText.innerText='Good job — solid Python basics!';
  else endText.innerText='Excellent — you\'re on fire!';
}

tryAgain.addEventListener('click', ()=>{
  score=0;
  currentQuestionIndex=0;
  renderQuestion(0);
});

renderQuestion(0);
    