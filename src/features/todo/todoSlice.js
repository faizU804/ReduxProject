import { createSlice , nanoid } from "@reduxjs/toolkit";


const initialState = {
    
    todos : [
        {
            id : nanoid(),
            text : "todo one is here"
        }
    ]

}


export const todoSlice = createSlice({
    name : "Todos",
    initialState ,
    reducers : {
         addTodo : (state , action) => {
            const todo = {
                id : nanoid(),
                text : action.payload
            }
            state.todos.push(todo)
         },
         removeTodo : (state ,  action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload )
         },
        //  we try for update method also and then we commit it 

        // updatedTodo : (state , action ) => {
        //     state.todos = state.todos.map( (todo) => todo.id !== action.payload.id? {...todo , text :action.payload.text} : todo)
        // }
        
    }
})


// we export in two parts first we do fro method and then we do for all reducers

// first is given below and we use it indiviually 

export const {addTodo , removeTodo}  = todoSlice.actions


// second part is to export the all reducers to tell the about the store 

export default todoSlice.reducer