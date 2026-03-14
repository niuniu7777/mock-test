import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);
  
  const response = await axios.post(`${API_BASE_URL}/upload-resume`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

export const startInterview = async (resumeContent, jdContent) => {
  const response = await axios.post(`${API_BASE_URL}/start-interview`, {
    resume: resumeContent,
    jd: jdContent
  });
  return response.data;
};

export const askQuestion = async (questionId, userAnswer, history) => {
  const response = await axios.post(`${API_BASE_URL}/ask-question`, {
    questionId,
    userAnswer,
    history
  });
  return response.data;
};

export const finishInterview = async (history) => {
  const response = await axios.post(`${API_BASE_URL}/finish-interview`, {
    history
  });
  return response.data;
};
