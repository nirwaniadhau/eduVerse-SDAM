import React, { createContext, useContext, useState } from "react";

const FeedbackContext = createContext();

export const FeedbackProvider = ({ children }) => {
  const [feedbackList, setFeedbackList] = useState([]);

  const submitFeedback = (feedback) => {
    setFeedbackList((prev) => [...prev, feedback]);
  };

  return (
    <FeedbackContext.Provider value={{ feedbackList, submitFeedback }}>
      {children}
    </FeedbackContext.Provider>
  );
};

export const useFeedback = () => useContext(FeedbackContext);
