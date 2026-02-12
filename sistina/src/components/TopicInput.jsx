import { useState } from "react";

export default function TopicInput({ onSubmit }) {
  const [topic, setTopic] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (topic.trim()) {
      onSubmit(topic.trim());
    }
  };

  return (
    <form className="topic-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="topic-input"
        placeholder="학습 주제를 입력하세요 (예: 1인 웹서비스 개발)"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />
      <button type="submit" className="topic-submit">
        생성
      </button>
    </form>
  );
}
