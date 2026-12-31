import { 
    Counter, 
    HeroBlock, 
    Reviews, 
    TodoList 
} from "../../components"

export const HomePage = () => {
    return (
        <>
            <HeroBlock />
            <Counter />
            <TodoList />
            <Reviews />
        </>
    )
}