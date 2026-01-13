// Definim state-ul initial
export const initialState ={
    // initial tema o sa fie light
    theme:'light'
}

export function themeReducer(state, action){
    // Setam state-ul pentru tema in functie de tipul actiunii
    switch(action.type){
        case "LIGHT":{
            return {
                theme:"light"
            }
        }
        case "DARK":{
            return {
                theme:"dark"
            }
        }
        default:{
            return state;
        }
    }
}