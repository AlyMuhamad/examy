class Questions {
  constructor() {
    this.questTable = document.querySelectorAll('.questions')[0];
    this.editBtn = document.querySelectorAll('.btn-edit')[0];
    this.editSecondBtn = document.querySelectorAll('.second-edit-btn')[0];
    this.smallFontBtn = document.querySelectorAll('.small-font-btn')[0];
    this.largeFontBtn = document.querySelectorAll('.large-font-btn')[0];
    this.questionText = document.getElementsByClassName('question-text');
    this.answerText = document.getElementsByClassName('answer-text');
    this.secondQuestionText = document.getElementsByClassName(
      'second-question-text'
    );
    this.secondAnswerText =
      document.getElementsByClassName('second-answer-text');
    this.comprehTitle = document.querySelectorAll('.compreh-title')[0];
    this.comprehText = document.querySelectorAll('.compreh-text')[0];
    this.editComprehBtn = document.querySelectorAll('.compreh-edit-btn')[0];
    this.comprehQuestionText = document.getElementsByClassName(
      'compreh-question-text'
    );
    this.comprehAnswerText = document.getElementsByClassName(
      'compreh-answer-text'
    );
    this.smallCheck = document.querySelectorAll('.small-check')[0];
    this.largeCheck = document.querySelectorAll('.large-check')[0];
    this.editMatchingBtn = document.querySelectorAll('.matching-edit-btn')[0];
    this.matchingText = document.getElementsByClassName('matching-text');
    this.editCaliBtn = document.querySelectorAll('.cali-edit-btn')[0];
    this.caliTitle = document.querySelectorAll('.cali-title')[0];
    this.caliTextHead = document.querySelectorAll('.cali-text-head')[0];
    this.caliText = document.querySelectorAll('.cali-text')[0];
    this.editTrueFalseBtn = document.querySelectorAll('.true-false-btn')[0];
    this.trueFalseText = document.getElementsByClassName('true-question-text');
    this.editMemoryBtn = document.querySelectorAll('.memory-btn')[0];
    this.memoryTitle = document.querySelectorAll('.memory-title')[0];
    this.memoryText = document.querySelectorAll('.memory-text')[0];
    this.mapText = document.querySelectorAll('.map-text')[0];
    this.events();
  }

  events() {
    this.editBtn.addEventListener('click', () => {
      if (this.editBtn.classList.contains('edit__active')) {
        this.saveQuestions();
      } else {
        this.editQuestions();
      }
    });

    this.editSecondBtn.addEventListener('click', () => {
      if (this.editSecondBtn.classList.contains('second-edit__active')) {
        this.saveSecondQuestions();
      } else {
        this.editSecondQuestions();
      }
    });

    this.smallFontBtn.addEventListener('click', () => {
      if (this.smallFontBtn.classList.contains('btn-size__active')) {
        return;
      } else {
        this.makeFontSmaller();
      }
    });

    this.largeFontBtn.addEventListener('click', () => {
      if (this.largeFontBtn.classList.contains('btn-size__active')) {
        return;
      } else {
        this.makeFontLarger();
      }
    });

    this.editComprehBtn.addEventListener('click', () => {
      if (this.editComprehBtn.classList.contains('compreh-edit__active')) {
        this.saveComprehension();
      } else {
        this.editComprehension();
      }
    });

    this.editMatchingBtn.addEventListener('click', () => {
      if (this.editMatchingBtn.classList.contains('matching-edit__active')) {
        this.saveMatching();
      } else {
        this.editMatching();
      }
    });

    this.editCaliBtn.addEventListener('click', () => {
      if (this.editCaliBtn.classList.contains('cali-edit__active')) {
        this.saveCali();
      } else {
        this.editCali();
      }
    });

    this.editTrueFalseBtn.addEventListener('click', () => {
      if (this.editTrueFalseBtn.classList.contains('true-false-edit__active')) {
        this.saveTrueFalseText();
      } else {
        this.editTrueFalseText();
      }
    });
  }

  // methods
  makeFontSmaller() {
    this.largeFontBtn.classList.remove('btn-active');
    this.smallFontBtn.classList.add('btn-active');
    this.largeCheck.classList.add('check-hidden');
    this.smallCheck.classList.remove('check-hidden');
    this.questTable.classList.remove('questions__bigger');
    for (let item of this.questionText) {
      item.classList.remove('questions__bigger');
    }
    for (let item of this.answerText) {
      item.classList.remove('questions__bigger');
    }
    for (let item of this.secondQuestionText) {
      item.classList.remove('questions__bigger');
    }
    for (let item of this.secondAnswerText) {
      item.classList.remove('questions__bigger');
    }
    this.comprehTitle.classList.remove('questions__bigger');
    this.comprehText.classList.remove('questions__bigger');
    for (let item of this.comprehQuestionText) {
      item.classList.remove('questions__bigger');
    }
    for (let item of this.comprehAnswerText) {
      item.classList.remove('questions__bigger');
    }

    for (let item of this.matchingText) {
      item.classList.remove('questions__bigger');
    }
    this.caliTitle.classList.remove('questions__bigger');
    this.caliTextHead.classList.remove('questions__bigger');
    this.caliText.classList.remove('questions__bigger');
    for (let item of this.trueFalseText) {
      item.classList.remove('questions__bigger');
    }
    this.memoryTitle.classList.remove('questions__bigger');
    this.memoryText.classList.remove('questions__bigger');
    this.mapText.classList.remove('questions__bigger');
  }

  makeFontLarger() {
    this.largeFontBtn.classList.add('btn-active');
    this.smallFontBtn.classList.remove('btn-active');
    this.largeCheck.classList.remove('check-hidden');
    this.smallCheck.classList.add('check-hidden');
    this.questTable.classList.add('questions__bigger');
    for (let item of this.questionText) {
      item.classList.add('questions__bigger');
    }
    for (let item of this.answerText) {
      item.classList.add('questions__bigger');
    }
    for (let item of this.secondQuestionText) {
      item.classList.add('questions__bigger');
    }
    for (let item of this.secondAnswerText) {
      item.classList.add('questions__bigger');
    }
    this.comprehTitle.classList.add('questions__bigger');
    this.comprehText.classList.add('questions__bigger');
    for (let item of this.comprehQuestionText) {
      item.classList.add('questions__bigger');
    }
    for (let item of this.comprehAnswerText) {
      item.classList.add('questions__bigger');
    }

    for (let item of this.matchingText) {
      item.classList.add('questions__bigger');
    }
    this.caliTitle.classList.add('questions__bigger');
    this.caliTextHead.classList.add('questions__bigger');
    this.caliText.classList.add('questions__bigger');
    for (let item of this.trueFalseText) {
      item.classList.add('questions__bigger');
    }
    this.memoryTitle.classList.add('questions__bigger');
    this.memoryText.classList.add('questions__bigger');
    this.mapText.classList.add('questions__bigger');
  }

  editQuestions() {
    this.editBtn.classList.add('edit__active');
    this.editBtn.textContent = 'حفظ';
    console.log(this.questionText);
    for (let item of this.questionText) {
      item.removeAttribute('readonly');
    }
    for (let item of this.answerText) {
      item.removeAttribute('readonly');
    }
  }

  saveQuestions() {
    this.editBtn.classList.remove('edit__active');
    this.editBtn.textContent = 'تعديل';
    for (let item of this.questionText) {
      item.setAttribute('readonly', 'true');
    }
    for (let item of this.answerText) {
      item.setAttribute('readonly', 'true');
    }
  }

  editSecondQuestions() {
    this.editSecondBtn.classList.add('second-edit__active');
    this.editSecondBtn.textContent = 'حفظ';
    for (let item of this.secondQuestionText) {
      item.removeAttribute('readonly');
    }
    for (let item of this.secondAnswerText) {
      item.removeAttribute('readonly');
    }
  }

  saveSecondQuestions() {
    this.editSecondBtn.classList.remove('second-edit__active');
    this.editSecondBtn.textContent = 'تعديل';
    for (let item of this.secondQuestionText) {
      item.setAttribute('readonly', 'true');
    }
    for (let item of this.secondAnswerText) {
      item.setAttribute('readonly', 'true');
    }
  }

  editComprehension() {
    this.editComprehBtn.classList.add('compreh-edit__active');
    this.editComprehBtn.textContent = 'حفظ';
    this.comprehTitle.removeAttribute('readonly');
    this.comprehText.removeAttribute('readonly');
    for (let item of this.comprehQuestionText) {
      item.removeAttribute('readonly');
    }
    for (let item of this.comprehAnswerText) {
      item.removeAttribute('readonly');
    }
  }

  saveComprehension() {
    this.editComprehBtn.classList.remove('compreh-edit__active');
    this.editComprehBtn.textContent = 'تعديل';
    this.comprehTitle.setAttribute('readonly', 'true');
    this.comprehText.setAttribute('readonly', 'true');
    for (let item of this.comprehQuestionText) {
      item.setAttribute('readonly', 'true');
    }
    for (let item of this.comprehAnswerText) {
      item.setAttribute('readonly', 'true');
    }
  }

  editMatching() {
    this.editMatchingBtn.classList.add('matching-edit__active');
    this.editMatchingBtn.textContent = 'حفظ';
    for (let item of this.matchingText) {
      item.removeAttribute('readonly');
    }
  }

  saveMatching() {
    this.editMatchingBtn.classList.remove('matching-edit__active');
    this.editMatchingBtn.textContent = 'تعديل';
    for (let item of this.matchingText) {
      item.setAttribute('readonly', 'true');
    }
  }

  editCali() {
    this.editCaliBtn.classList.add('cali-edit__active');
    this.editCaliBtn.textContent = 'حفظ';
    this.caliText.removeAttribute('readonly');
    this.caliTextHead.removeAttribute('readonly');
    this.caliTitle.removeAttribute('readonly');
  }
  saveCali() {
    this.editCaliBtn.classList.remove('cali-edit__active');
    this.editCaliBtn.textContent = 'تعديل';
    this.caliText.setAttribute('readonly', 'true');
    this.caliTextHead.setAttribute('readonly', 'true');
    this.caliTitle.setAttribute('readonly', 'true');
  }

  editTrueFalseText() {
    this.editTrueFalseBtn.classList.add('true-false-edit__active');
    this.editTrueFalseBtn.textContent = 'حفظ';
    for (let item of this.trueFalseText) {
      item.removeAttribute('readonly');
    }
  }
  saveTrueFalseText() {
    this.editTrueFalseBtn.classList.remove('true-false-edit__active');
    this.editTrueFalseBtn.textContent = 'تعديل';
    for (let item of this.trueFalseText) {
      item.setAttribute('readonly', 'true');
    }
  }
}

// DRAG AND DROP
const list = document.querySelector('.sortable-list');
let draggingItem = null;
list.addEventListener('dragstart', e => {
  draggingItem = e.target;
  e.target.classList.add('dragging');
});
list.addEventListener('dragend', e => {
  e.target.classList.remove('dragging');
  document
    .querySelectorAll('.sortable-item')
    .forEach(item => item.classList.remove('over'));
  draggingItem = null;
});
list.addEventListener('dragover', e => {
  e.preventDefault();
  const draggingOverItem = getDragAfterElement(list, e.clientY);
  document
    .querySelectorAll('.sortable-item')
    .forEach(item => item.classList.remove('over'));
  if (draggingOverItem) {
    draggingOverItem.classList.add('over');
    list.insertBefore(draggingItem, draggingOverItem);
  } else {
    list.appendChild(draggingItem);
  }
});
function getDragAfterElement(container, y) {
  const draggableElements = [
    ...container.querySelectorAll('.sortable-item:not(.dragging)'),
  ];
  return draggableElements.reduce(
    (closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    },
    { offset: Number.NEGATIVE_INFINITY }
  ).element;
}

const question = new Questions();
