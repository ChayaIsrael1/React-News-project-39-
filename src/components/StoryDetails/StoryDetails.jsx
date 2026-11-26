/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 6: StoryDetails - the page of one story.
import styles from './StoryDetails.module.css'
import defaultNewsImg from '../../assets/default-news.svg'
  
/**
 * @param {object} props
 * @param {{ title: string, author: string, description: string, content: string, urlToImage: string|null }} props.story
 */
export default function StoryDetails({ story }) {
  const imageSrc = story.urlToImage || defaultNewsImg
  return(
    <>
    <img src={imageSrc} alt="" />
    <h1>{story.title }</h1>
    <p>{story.description }</p>
    <p>{story.content }</p>
    </>
  )
  // TODO: show the image (or the default image), the description and the content (the title is welcome too)
  return null
}
