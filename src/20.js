// 퀴즈 데이터 객체 배열 (Data Layer)
const quizzes = [
    {   // q1
        q: `"오랫동안 읽었다 책을 나는."`,
        hints: {
            rule: '🔑 숨겨진 규칙 : 순서 바꾸기',
            guide: '문장의 핵심 주어와 목적어를 제자리로 이동시키세요.'
        },
        answers: [
            '오랫동안 나는 책을 읽었다',
            '나는 오랫동안 책을 읽었다'
        ],
        gateOpacity: '0.1', // q1이 정답이면 -> q2 퀴즈와 함께 gate, gatelight 보임

        gatelightStyle: {  // gatelight : gate 위에 라인 빛 처리 위해서 배치
            opacity: '1',
            borderColor: 'rgba(255, 255, 255, 0.925)',
            borderWidth: '5px',
            borderStyle: 'solid',
            filter: 'blur(10px)',
            backgroundColor: 'rgba(255, 255, 255, 0.2)'
        }
    },
    {   // q2
        q: `"나 그녀는 어제 봤다."`,
        hints: {
            rule: '🔑 숨겨진 규칙 : 조사 오류',
            guide: '조사가 틀린 두 단어를 찾아 올바르게 고쳐보세요.'
        },
        answers: [
            '나는 그녀를 어제 봤다',
            '나는 어제 그녀를 봤다'
        ],
        gateOpacity: '0.2', 

        gatelightStyle: {
            opacity: '0.9',
            borderColor: 'rgba(255, 255, 255, 0.935)',
            borderWidth: '5px',
            borderStyle: 'solid',
            filter: 'blur(10px)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)'
        }
    },
    {   // q3
        q: `"그는 쵸콜릿케잌을 좋아한다."`,
        hints: {
            rule: '🔑 숨겨진 규칙 : 외래어 표기 오류',
            guide: '헷갈리기 쉬운 한 단어를 찾아 바르게 고쳐보세요.(조사 변경 허용)'
        },
        answers: [
             '그는 초콜릿케이크를 좋아한다'
        ],
        gateOpacity: '0.3', 
        gatelightStyle: {
            opacity: '0.8',
            borderColor: 'rgba(255, 255, 255, 0.945)',
            borderWidth: '5px',
            borderStyle: 'solid',
            filter: 'blur(7px)',
            backgroundColor: 'rgba(255, 69, 0, 0.3)'
        }
    },
    {   // q4
        q: `"밤의 등불이 하늘의 조각을 삼킨 날, 네 개의 숫자가 드러난다."`,
        hints: {
            rule: '🔑 숨겨진 규칙 : 은유적 표현',
            guide: '은유적 표현이 된 두 곳(숫자는 제외)이 지칭하는 실제 단어로 고쳐보세요.'
        },
        answers: [
            '달이 별을 삼킨 날, 네 개의 숫자가 드러난다'
        ],
        gateOpacity: '0.4', 
        gatelightStyle: {
            opacity: '0.7',
            borderColor: 'rgba(255, 255, 255, 0.955)',
            borderWidth: '5px',
            borderStyle: 'solid',
            filter: 'blur(5px)',
            backgroundColor: 'rgba(255, 69, 0, 0.2)'
        }
    },
    {   // q5
        q: `"어제 아침, 나는 서쪽에서 해가 지는 것을 보았다."`,
        hints: {
            rule: '🔑 숨겨진 규칙 : 문맥/논리 오류',
            guide: '어제 아침에 맞추어 상식이나 문맥에 맞지 않는 곳을 찾아 고쳐보세요. '
        },
        answers: [
            '어제 아침, 나는 동쪽에서 해가 뜨는 것을 보았다',
            '어제 아침, 나는 해가 동쪽에서 뜨는 것을 보았다'
        ],
        gateOpacity: '0.5', 
        gatelightStyle: {
            opacity: '0.6',
            borderColor: 'rgba(255, 255, 255, 0.965)',
            borderWidth: '4px',
            borderStyle: 'solid',
            filter: 'blur(3px)',
            backgroundColor: 'rgba(255, 0, 127, 0.2)'
        }
    },
    {   // q6
        q: `"그대로 나둬라. 함부로 만져서는 안되."`,
        hints: {
            rule: '🔑 숨겨진 규칙 : 정확한 단어 선택/띄어쓰기 오류',
            guide: '발음이 유사하여 혼동하기 쉬운 두 곳을 수정하고, 띄어쓰기도 바르게 고쳐보세요.'
        },
        answers: [
            '그대로 놔둬라. 함부로 만져서는 안 돼',
            '그대로 놔두어라. 함부로 만져서는 안 돼'
        ],
        gateOpacity: '0.6', 
        gatelightStyle: {
            opacity: '0.5',
            borderColor: 'rgba(255, 255, 255, 0.975)',
            borderWidth: '2px',
            borderStyle: 'solid',
            filter: 'blur(3px)',
            backgroundColor: 'rgba(255, 0, 255, 0.1)'
        }
    },
    {   // q7
        q: `"그들은 서로의 견해차이를 좁히지 못했읍니다."`,
        hints: {
            rule: '🔑 숨겨진 규칙 : 띄어쓰기/맞춤법 오류',
            guide: '틀린 두 곳을 찾아 바르게 고쳐보세요.'
        },
        answers: [
            '그들은 서로의 견해 차이를 좁히지 못했습니다'
        ],
        gateOpacity: '0.7', 
        gatelightStyle: {
            opacity: '0.4',
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderWidth: '0px',
            borderStyle: 'solid',
            filter: 'blur(1px)',
            backgroundColor: 'rgba(128, 0, 255, 0.1)'
        }
    },
    {   // q8
        q: `"나는 이러케 숨바꼭질을 몇일째 하는 것이다."`,
        hints: {
            rule: '🔑 숨겨진 규칙 : 맞춤법 오류',
            guide: '틀린 두 곳을 찾아 바르게 고쳐보세요.'
        },
        answers: [
            '나는 이렇게 숨바꼭질을 며칠째 하는 것이다'
        ],
        gateOpacity: '0.8', 
        gatelightStyle: {
            opacity: '0.3',
            borderColor: 'rgba(255, 255, 255, 0.05)',
            borderWidth: '0px',
            borderStyle: 'solid',
            filter: 'blur(0px)',
            backgroundColor: 'rgba(0, 0, 255, 0.05)'
        }
    },
    {   // q9
        q: `"지금으로부터 십년 전으로 돌아 갈 수 있다."`,
        hints: {
            rule: '🔑 숨겨진 규칙 : 띄어쓰기',
            guide: '틀린 두 곳을 찾아 바르게 고쳐보세요.'
        },
        answers: [
            '지금으로부터 십 년 전으로 돌아갈 수 있다'
        ],
        gateOpacity: '0.9', 
        gatelightStyle: {
            opacity: '0.2',
            borderColor: 'rgba(0, 255, 0, 0.05)',
            borderWidth: '0px',
            borderStyle: 'solid',
            filter: 'blur(0px)',
            backgroundColor: 'rgba(0, 255, 0, 0.05)'
        }
    },
    {   // q10
        q: `"문을, 암호, 알아야, 단 하나의, 열, 수, 있다"`,
        hints: {
            rule: '🔑 숨겨진 규칙 : 단어 재배열 논리',
            guide: '아래 단어들을 모두 사용하여 문맥과 논리가 맞는 하나의 문장을 만드세요. (조사 추가/변경 허용)'
        },
        answers: [
            '단 하나의 암호를 알아야 문을 열 수 있다'
        ],
        gateOpacity: '1', 
        gatelightStyle: {
            opacity: '0.1',
            borderColor: 'rgba(0, 255, 255, 0.05)',
            borderWidth: '0px',
            borderStyle: 'solid',
            filter: 'blur(0px)',
            backgroundColor: 'rgba(0, 255, 255, 0.05)'
        }
    }
    // 여기에 퀴즈를 계속 추가할 수 있음
];

// --- 1. DOM 요소 상수 선언 ---
const intro = document.querySelector('#intro');
const start = document.querySelector('#start');
const gate = document.querySelector('#gate');
const gatelight = document.querySelector('#gatelight'); // ⭐ gatelight 추가
const gateout = document.querySelector('#gateout'); // gatelight와 같은 위치에 gate 뒤에서 흰 빛 탈출 성공시 보임
const text1 = document.getElementById('text1');
const check = document.getElementById('check');
const hint11 = document.getElementById('hint11');
const hint111 = document.getElementById('hint111');
const q1 = document.getElementById('q1');
const restart = document.getElementById('restart'); // 다시 시작 버튼

let currentQuizIndex = 0; // 현재 퀴즈 인덱스


// --- 2. 함수 정의 ---

// 퀴즈 로드 함수
const loadQuiz = (index) => {
    const quiz = quizzes[index];
    if (!quiz) return;

    // 퀴즈 관련 요소 다시 보이게 설정
    [text1, check, hint11, hint111, q1].forEach(el => el.style.visibility = 'visible');
    gatelight.style.visibility = 'visible'; // ⭐ gatelight도 보이게 설정
    restart.style.visibility = 'hidden'; // 재시작 시 버튼 숨김

    q1.style.fontSize = '1em'; // 폰트 크기 초기화
    q1.style.top = ''; // 탈출 성공 후 위치 초기화

    text1.placeholder = '힌트를 보고 문장을 수정하세요';
    hint11.innerText = quiz.hints.rule;
    hint111.innerText = quiz.hints.guide;
    q1.innerText = quiz.q;
    text1.value = ''; // 입력창 초기화
    text1.style.backgroundColor = 'white';
}

// 탈출 성공 화면 처리 함수
const escapeSuccess = () => {
    // 1. 퀴즈 관련 요소 숨기기 및 정리
    text1.style.visibility = 'hidden';
    check.style.visibility = 'hidden';
    hint11.style.visibility = 'hidden';
    hint111.style.visibility = 'hidden';

    // 2. 문(gate) 완전 개방
    gate.style.opacity = '1';
    // 👇 문 개방 순간 열리는 모습 기울기 추가
    gate.style.transform = 'skewY(10deg)';
    // 👇 문 개방 순간 열린 문 뒤 흰 빛 들어오는 모습 추가
    gateout.style.opacity = '1';
    gateout.style.borderColor = 'rgba(255, 255, 255, 0.925)';
    gateout.style.borderWidth = '5px';
    gateout.style.filter = 'blur(5px)';
    gateout.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
    gateout.style.borderStyle = 'solid'; // ⭐ 추가
    gateout.style.visibility = 'visible';

    // ⭐ gatelight 스타일 초기화 (성공 시 빛 효과 제거)
    gatelight.style.opacity = '0';
    gatelight.style.borderColor = '';
    gatelight.style.borderWidth = '';
    gatelight.style.filter = '';
    gatelight.style.backgroundColor = '';
    gatelight.style.borderStyle = ''; // ⭐ 추가
    gatelight.style.visibility = 'hidden';

    // 3. 탈출 성공 메시지 및 다시 시작 버튼 표시
    q1.style.top = '-100px';  // 탈출 성공 메시지 위치 위로 올림 
    q1.style.visibility = 'visible';
    q1.style.fontSize = '2em';
    q1.innerText = '🔓 탈출 성공! 축하합니다! 🎉';

    restart.style.visibility = 'visible'; // 다시 시작 버튼 표시
}

// 게임 초기화 및 재시작 함수
const restartGame = () => {
    // 1. 게임 상태 초기화
    currentQuizIndex = 0;
    gate.style.opacity = '0'; // 문을 다시 닫음
    gateout.style.opacity = '0'; // 문 열리고 들어온 흰 빛 닫음

    // ⭐ gatelight 스타일 초기화
    gatelight.style.opacity = '0';
    gatelight.style.borderColor = '';
    gatelight.style.borderWidth = '';
    gatelight.style.filter = '';
    gatelight.style.backgroundColor = '';
    gatelight.style.borderStyle = ''; // ⭐ 추가
    gatelight.style.visibility = 'hidden';

    // 2. 시작 화면 다시 표시
    intro.style.visibility = 'visible';
    start.style.visibility = 'visible';

    // 3. 퀴즈 관련 요소 정리
    [text1, check, hint11, hint111, q1].forEach(el => el.style.visibility = 'hidden');
    q1.style.top = '';
    restart.style.visibility = 'hidden';
}


// --- 3. 이벤트 리스너 설정 ---

// 시작 버튼 이벤트
start.addEventListener('touchstart', (e) => {
    e.preventDefault(); // 모바일 환경에서 터치 이벤트가 클릭 이벤트로 이어지는 것을 방지
    start.style.visibility = 'hidden';
    intro.style.visibility = 'hidden';

    // 시작 시점에 초기화 로직을 확실히 적용
    restartGame(); 
    intro.style.visibility = 'hidden'; // restartGame에서 다시 보이게 했으므로 한 번 더 숨김
    start.style.visibility = 'hidden';
    
    loadQuiz(currentQuizIndex); // 첫 번째 퀴즈 로드
});

// 체크 버튼 이벤트
check.addEventListener('touchstart', (e) => {
    e.preventDefault(); // 모바일 환경에서 터치 이벤트가 클릭 이벤트로 이어지는 것을 방지
    const currentQuiz = quizzes[currentQuizIndex];
    // gatelightStyle이 없으면 오류 방지
    const gatelightStyle = currentQuiz.gatelightStyle || {}; 

    // ⭐ 입력값 정규화: 마침표, 쉼표 등 제거, 공백은 유지, 소문자로 변환
    const normalizedInput = text1.value.replace(/[.,?!]/g, '').toLowerCase();

    // 정답 체크 로직
    const isCorrect = currentQuiz.answers.some(answer =>

    // ⭐ 정답 배열의 값도 공백은 유지하고 마침표, 쉼표 등 제거하여 비교
        answer.replace(/[.,?!]/g, '').toLowerCase() === normalizedInput
    );

    if (isCorrect) {
    // 정답 처리
        text1.value = '축하합니다!';
        text1.style.backgroundColor = 'pink';
        text1.blur();

        // gate 투명도만 적용
        gate.style.opacity = currentQuiz.gateOpacity; 

        // ⭐ gatelight 모든 스타일 적용 (borderWidth 추가 -> 안보여서 borderStyle 추가)
        gatelight.style.opacity = gatelightStyle.opacity || '';
        gatelight.style.borderColor = gatelightStyle.borderColor || '';
        gatelight.style.borderWidth = gatelightStyle.borderWidth || ''; 
        gatelight.style.filter = gatelightStyle.filter || '';
        gatelight.style.backgroundColor = gatelightStyle.backgroundColor || '';
        gatelight.style.borderStyle = gatelightStyle.borderStyle || ''; // ⭐ 추가  

        currentQuizIndex++;

        setTimeout(() => {
            if (currentQuizIndex < quizzes.length) {
                // 다음 퀴즈 로드
                loadQuiz(currentQuizIndex);
            } else {
            // 모든 퀴즈 완료 시 탈출 성공 처리
            escapeSuccess();
            }
        }, 500);

    } else {
    // 오답 처리 수정 : value 값 초기화하고 placeholder 추가
        text1.placeholder = '다시 시도해 보세요';
        text1.value = '';
        text1.style.backgroundColor = 'white';
    }
});


// 다시 시작 버튼 이벤트
restart.addEventListener('touchstart', (e) => {
    e.preventDefault(); // 모바일 환경에서 터치 이벤트가 클릭 이벤트로 이어지는 것을 방지
    restartGame();
});

// --- 4. 초기 로드 설정 ---

// 페이지 로드 시 초기 상태 설정
document.addEventListener('DOMContentLoaded', () => {
    // restartGame()을 호출하여 모든 요소를 숨기고 초기화
    restartGame();
    
    // 인트로와 시작 버튼만 표시 상태로 설정
    intro.style.visibility = 'visible';
    start.style.visibility = 'visible';
});