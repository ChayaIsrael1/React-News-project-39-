// Step 5: NewsList - the list of all the stories (the home screen).
import styles from './NewsList.module.css'
import {useNewsContext} from '../../context/NewsContext.js'
import NewsStory from '../NewsStory/NewsStory.jsx'
/**
 * Reads { stories, loading } with useContext(NewsContext).
 * @param {object} props
 * @param {(story: object) => void} props.onSelectStory - call it with the story whose card was clicked
 */
export default function NewsList({ onSelectStory }) {
  const { stories, loading } = useNewsContext()
  return (
    <>
    {loading ? (<p>loading...</p>) :
    (stories.map((story, key)=><NewsStory key={key} author={story.author} title={story.title} urlToImage={story.urlToImage} onClick={() => onSelectStory(story)} />))}    
  </>
  )
}
