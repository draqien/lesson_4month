import './App.css'
import { 
  Header, 
  HeroBlock, 
  InfoBlock, 
  Footer,
  Counter,
  TodoList,
  Reviews
} from './components'

export const App = () => {
  return (
    <>
      <Header />
      <HeroBlock />
      <InfoBlock />
      <Counter />
      <TodoList />
      <Reviews />
      <Footer />
    </>
  )
}