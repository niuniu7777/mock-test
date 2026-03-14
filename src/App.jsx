import { useState } from 'react';
import './App.css';
import { API_BASE_URL } from './config';

function App() {
  const [step, setStep] = useState('upload');
  const [resumeFile, setResumeFile] = useState(null);
  const [jdContent, setJdContent] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [refinedScript, setRefinedScript] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (validTypes.includes(file.type)) {
        setResumeFile(file);
        setError('');
      } else {
        setError('请上传 PDF 或 Word 格式的简历');
      }
    }
  };

  const handleStartInterview = async () => {
    if (!resumeFile && !jdContent.trim()) {
      setError('请上传简历或填写JD');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      let resumeContent = resumeText;
      
      if (resumeFile && !resumeText) {
        const formData = new FormData();
        formData.append('resume', resumeFile);
        
        const response = await fetch(`${API_BASE_URL}/api/upload-resume`, {
          method: 'POST',
          body: formData
        });
        
        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.error || '简历解析失败');
        }
        const data = await response.json();
        resumeContent = data.content;
      }

      const interviewResponse = await fetch(`${API_BASE_URL}/api/start-interview`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resume: resumeContent,
          jd: jdContent
        })
      });

      if (!interviewResponse.ok) {
        const errData = await interviewResponse.json();
        throw new Error(errData.error || '启动面试失败');
      }
      const interviewData = await interviewResponse.json();
      
      setQuestions(interviewData.questions);
      setAnswers([]);
      setCurrentQuestionIndex(0);
      setStep('interview');
    } catch (err) {
      setError('启动面试失败: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!currentAnswer.trim()) return;

    setIsLoading(true);
    
    const newAnswers = [...answers, {
      question: questions[currentQuestionIndex],
      answer: currentAnswer
    }];
    setAnswers(newAnswers);
    setCurrentAnswer('');

    try {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        const finishResponse = await fetch(`${API_BASE_URL}/api/finish-interview`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            questions: questions,
            answers: newAnswers,
            resume: resumeText,
            jd: jdContent
          })
        });

        if (!finishResponse.ok) {
          const errData = await finishResponse.json();
          throw new Error(errData.error || '生成逐字稿失败');
        }
        const finishData = await finishResponse.json();
        
        setRefinedScript(finishData.refinedScript);
        setStep('result');
      }
    } catch (err) {
      setError('提交回答失败: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    setStep('upload');
    setResumeFile(null);
    setJdContent('');
    setResumeText('');
    setQuestions([]);
    setAnswers([]);
    setCurrentAnswer('');
    setRefinedScript(null);
    setError('');
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🎯 Mock Interview - AI 模拟面试</h1>
      </header>

      <main className="main">
        {error && <div className="error-message">{error}</div>}

        {step === 'upload' && (
          <div className="upload-section">
            <div className="upload-card">
              <h2>上传简历</h2>
              <p className="hint">支持 PDF 或 Word 格式</p>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="file-input"
              />
              {resumeFile && <p className="file-name">已选择: {resumeFile.name}</p>}
              
              <div className="divider">
                <span>或</span>
              </div>
              
              <h3>粘贴简历内容</h3>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="直接粘贴简历内容..."
                className="resume-textarea"
              />
            </div>

            <div className="upload-card">
              <h2>填写 JD (可选)</h2>
              <p className="hint">粘贴目标岗位的职位描述</p>
              <textarea
                value={jdContent}
                onChange={(e) => setJdContent(e.target.value)}
                placeholder="粘贴职位描述..."
                className="jd-textarea"
              />
            </div>

            <button 
              className="start-button"
              onClick={handleStartInterview}
              disabled={isLoading || (!resumeFile && !resumeText.trim() && !jdContent.trim())}
            >
              {isLoading ? '正在启动...' : '开始模拟面试'}
            </button>
          </div>
        )}

        {step === 'interview' && (
          <div className="interview-section">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
            <div className="progress-text">
              第 {currentQuestionIndex + 1} / {questions.length} 题
              {currentQuestionIndex < 6 && <span className="stage-tag">简历深挖</span>}
              {currentQuestionIndex >= 6 && currentQuestionIndex < 8 && <span className="stage-tag">业务题</span>}
              {currentQuestionIndex >= 8 && <span className="stage-tag">行业题</span>}
            </div>

            <div className="question-card">
              <h3 className="question-label">面试官提问:</h3>
              <p className="question-text">{questions[currentQuestionIndex]}</p>
            </div>

            <div className="answer-section">
              <textarea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="请输入你的回答..."
                className="answer-textarea"
                disabled={isLoading}
              />
              <button 
                className="submit-button"
                onClick={handleSubmitAnswer}
                disabled={isLoading || !currentAnswer.trim()}
              >
                {isLoading ? '处理中...' : '提交回答'}
              </button>
            </div>

            {answers.length > 0 && (
              <div className="history-section">
                <h4>已回答的问题:</h4>
                {answers.map((item, index) => (
                  <div key={index} className="history-item">
                    <p className="history-question">Q{index + 1}: {item.question}</p>
                    <p className="history-answer">A: {item.answer}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {step === 'result' && (
          <div className="result-section">
            <h2>✨ 面试完成! 以下是你的逐字稿</h2>
            <p className="result-hint">已由AI优化，可直接背诵</p>
            
            <div className="script-container">
              {refinedScript && refinedScript.map((item, index) => (
                <div key={index} className="script-item">
                  <h4 className="script-question">Q{index + 1}: {item.question}</h4>
                  <div className="script-answer">
                    {item.refinedAnswer}
                  </div>
                </div>
              ))}
            </div>

            <button className="retry-button" onClick={handleRetry}>
              重新开始面试
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
