/**
 * 감정일기 앱 '오늘 하루 어땠나요?' 로직
 * 
 * 주요 기능:
 * 1. 음성 입력 버튼 시뮬레이션
 * 2. AI 상담사 답변 생성 시뮬레이션 (텍스트 분석 흉내)
 */

document.addEventListener('DOMContentLoaded', () => {
    const diaryInput = document.getElementById('diaryInput');
    const voiceBtn = document.getElementById('voiceBtn');
    const aiBtn = document.getElementById('aiBtn');
    const aiContent = document.getElementById('aiContent');

    // CONFIG 확인 (보안 및 배포 환경 대응)
    if (typeof CONFIG === 'undefined') {
        console.error('설정 파일(config.js)을 찾을 수 없습니다. 배포 환경이라면 환경 변수 설정을 확인하세요.');
    }

    // 1. 음성 입력 기능 (Web Speech API 활용)
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    let isRecording = false;

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.lang = 'ko-KR'; // 한국어 설정
        recognition.interimResults = true; // 중간 결과 확인 가능
        recognition.continuous = false; // 한 문장씩 인식

        // 음성 인식 시작 시
        recognition.onstart = () => {
            isRecording = true;
            voiceBtn.classList.add('pulse-animation');
            voiceBtn.querySelector('span').textContent = '듣고 있어요...';
            voiceBtn.style.backgroundColor = '#ffeaa7';
        };

        // 음성 인식 결과 수신 시
        recognition.onresult = (event) => {
            const transcript = Array.from(event.results)
                .map(result => result[0].transcript)
                .join('');
            
            // 입력창에 실시간으로 반영 (기존 내용 뒤에 추가)
            diaryInput.value = transcript;
        };

        // 음성 인식 종료 시
        recognition.onend = () => {
            stopRecording();
        };

        // 에러 발생 시
        recognition.onerror = (event) => {
            console.error('음성 인식 에러:', event.error);
            stopRecording();
            alert('음성 인식을 시작할 수 없습니다. 마이크 권한을 확인해 주세요.');
        };
    } else {
        voiceBtn.style.display = 'none'; // 브라우저가 지원하지 않으면 버튼 숨김
        console.warn('이 브라우저는 음성 인식을 지원하지 않습니다.');
    }

    voiceBtn.addEventListener('click', () => {
        if (!recognition) return;

        if (isRecording) {
            recognition.stop();
        } else {
            recognition.start();
        }
    });

    function stopRecording() {
        isRecording = false;
        voiceBtn.classList.remove('pulse-animation');
        voiceBtn.querySelector('span').textContent = '음성 입력';
        voiceBtn.style.backgroundColor = 'white';
    }

    // 2. AI 상담사 버튼 클릭 이벤트 (실제 API 연동)
    aiBtn.addEventListener('click', async () => {
        const text = diaryInput.value.trim();
        
        if (!text) {
            alert('일기를 먼저 작성해 주세요! 작은 감정이라도 좋아요.');
            return;
        }

        // 답변 생성 중 효과
        aiContent.innerHTML = '<p class="ai-placeholder">AI 상담사가 일기를 읽고 생각 중입니다...</p>';
        aiBtn.disabled = true;
        aiBtn.style.opacity = '0.7';

        try {
            const response = await callGeminiAPI(text);
            
            // 결과 포맷팅 (감정 단어 강조 등)
            const formattedResponse = formatAIResponse(response);
            aiContent.innerHTML = formattedResponse;
            
        } catch (error) {
            console.error('API 호출 에러:', error);
            aiContent.innerHTML = '<p class="ai-placeholder" style="color: #ff7675;">상담사와 연결이 지연되고 있어요. 잠시 후 다시 시도해 주세요.</p>';
        } finally {
            aiBtn.disabled = false;
            aiBtn.style.opacity = '1';
            aiContent.style.animation = 'fadeIn 0.5s ease-in';
        }
    });

    /**
     * Gemini API 호출 함수
     */
    async function callGeminiAPI(diaryText) {
        // 사용자 요청 프롬프트 적용
        const systemPrompt = "너는 고등학생 전문 상담사야. 일기를 읽고, 감정을 한 단어로 표현해줘, 공감과 따뜻한 위로 담긴 메시지를 2~3문장으로 작성해줘. 출력 형식은 반드시 다음과 같이 해줘: [감정: 단어] 메시지";
        
        const payload = {
            contents: [{
                parts: [{
                    text: `${systemPrompt}\n\n사용자 일기: ${diaryText}`
                }]
            }]
        };

        const response = await fetch(`${CONFIG.API_URL}?key=${CONFIG.GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error('Network response was not ok');

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    }

    /**
     * AI 답변 텍스트를 보기 좋게 포맷팅하는 함수
     */
    function formatAIResponse(text) {
        // "[감정: 단어]" 부분을 찾아서 스타일링
        const emotionMatch = text.match(/\[감정:\s*([^\]]+)\]/);
        let message = text;
        let emotionHtml = "";

        if (emotionMatch) {
            const emotionWord = emotionMatch[1];
            emotionHtml = `<div style="font-weight: 700; color: #6c5ce7; margin-bottom: 5px;">오늘의 감정: ${emotionWord}</div>`;
            message = text.replace(emotionMatch[0], "").trim();
        }

        return `${emotionHtml}<p>${message}</p>`;
    }
});
