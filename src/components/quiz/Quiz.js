import React, { useEffect, useState } from "react";
import Question from "../question/Question";
import styles from "./quiz.module.scss";
import classNames from "classnames/bind";

const cx = classNames.bind(styles);

export default function Quiz({ words, numQuestions }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    if (!words || words.length === 0) return;

    const shuffle = (array) => array.sort(() => Math.random() - 0.5);
    const limit = Math.min(numQuestions, words.length);
    const selectedWords = shuffle([...words]).slice(0, limit);

    const qs = selectedWords.map((word) => {
      const wrongOptions = shuffle(
        words.filter((w) => w.english !== word.english).map((w) => w.vietnamese)
      ).slice(0, 3);
      const options = shuffle([word.vietnamese, ...wrongOptions]);
      return { word, options, answer: word.vietnamese };
    });

    setQuestions(qs);
    setCurrentIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
  }, [words, numQuestions]);

  const handleSelect = (option) => {
    if (!questions[currentIndex]) return;

    setSelectedOption(option);
    if (option === questions[currentIndex].answer) setScore(score + 1);

    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 500);
  };

  if (!words || words.length === 0) return <p>Loading words...</p>;
  if (!questions || questions.length === 0) return <p>Preparing quiz...</p>;
  if (showResult)
    return (
      <div className={cx("quizContainer")}>
        <h2>
          Kết quả: {score} / {questions.length}
        </h2>
      </div>
    );

  const currentQuestion = questions[currentIndex];
  if (!currentQuestion) return <p>Loading question...</p>;

  return (
    <div className={cx("quizContainer")}>
      <p className={cx("score")}>Điểm hiện tại: {score}</p>
      <Question
        word={currentQuestion.word}
        options={currentQuestion.options}
        onSelect={handleSelect}
        selectedOption={selectedOption}
        correctAnswer={currentQuestion.answer}
      />
    </div>
  );
}
