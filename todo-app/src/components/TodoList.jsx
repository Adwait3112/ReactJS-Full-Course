import { TodoCard } from "./TodoCard";

export function TodoList(props){
    const {todos,selectedTab}=props
    

    const fileteredTodosList=selectedTab==='All'?
        todos:
        selectedTab==='Completed'?
            todos.filter(val=>val.complete):
            todos.filter(val=>!val.complete)

    return (
        <>
        {fileteredTodosList.map((todo,todoIndex)=>{
            return(
                <TodoCard
                    key={todoIndex}
                    todoIndex={todos.findIndex(val=>val.input==todo.input)}
                    {...props}
                    todo={todo} />
            )
        })}
        </>
    )
}