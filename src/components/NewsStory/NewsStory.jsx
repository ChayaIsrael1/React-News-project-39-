// Step 4: NewsStory - the card of one story.
import styles from './NewsStory.module.css'
import defaultNewsImg from '../../assets/default-news.svg'

/**
 * @param {object} props
 * @param {string} props.author     - the writer or the source of the story
 * @param {string} props.title      - the title
 * @param {string|null} props.urlToImage - the image (null -> show the default image src/assets/default-news.svg)
 * @param {() => void} props.onClick - call it when the card is clicked
 */
export default function NewsStory({ author, title, urlToImage='src/assets/default-news.svg', onClick }) {
  const imageSrc = urlToImage || defaultNewsImg
return(
  <article className={styles.card} onClick={onClick}>
    <p>{author}</p>
    <h1>{title}</h1>
    <img src={imageSrc} alt="" />
  </article>
)
}
