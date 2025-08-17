import React, { useEffect, useState } from "react";
import axios from "axios";
import Quiz from "../quiz/Quiz";
import styles from "./home.module.scss";
import classNames from "classnames/bind";

const cx = classNames.bind(styles);
const API_URL =
  "https://script.google.com/macros/s/AKfycby9_stAksp9b2qxa3Loelk4tdzlW8ABw0YULT_ZTvN76HPevq3c3KjOoTOjYg8Mp_Bk/exec";

export default function Home() {
  const [words, setWords] = useState([]);
  const [numQuestions, setNumQuestions] = useState(10);
  const [wordsQuiz, setWordsQuiz] = useState([]);

  const getRandomElements = (arr, count) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const fetchWords = async () => {
    try {
      const res = await axios.get(API_URL);
      setWords(res.data);
    } catch (err) {
      console.error("Error fetching words:", err);
    }
  };

  useEffect(() => {
    fetchWords();
  }, []);

  useEffect(() => {
    if (words.length > 0) {
      setWordsQuiz(getRandomElements(words, numQuestions));
    }
  }, [words, numQuestions]);

  return (
    <div className={cx("container")}>
      <h2 className={cx("title")}>Vocabulary Quiz</h2>
      <div className={cx("selectWrapper")}>
        <div style={{ display: "flex", paddingRight: "20px" }}>
          <h3>Chọn số lượng câu hỏi</h3>
          <select
            className={cx("select")}
            value={numQuestions}
            onChange={(e) => setNumQuestions(Number(e.target.value))}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={30}>30</option>
          </select>
        </div>
        <div>
          <button onClick={() => window.location.reload()}>Làm lại</button>
        </div>
      </div>

      {wordsQuiz.length > 0 ? (
        <Quiz words={wordsQuiz} numQuestions={numQuestions} />
      ) : (
        <p>Loading quiz...</p>
      )}
    </div>
  );
}
