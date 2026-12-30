import { Reveal } from './Reveal'

export type Topic = { title: string; text: string }

/** Titled paragraphs in two columns, used on the text-led service pages. */
export function TopicList({ topics }: { topics: Topic[] }) {
  return (
    <div className="topic-list">
      {topics.map(({ title, text }, i) => (
        <Reveal as="article" key={title} delay={(i % 2) * 80}>
          <h3>{title}</h3>
          <p>{text}</p>
        </Reveal>
      ))}
    </div>
  )
}
