import { useReducer } from 'react';


function reducer( state , action){
  console.log('state',state);
  console.log('action',action);

  switch (action.type){
    case 'INCREMENT':
      return state + 1;
      default:
        return state;
  }

}
export default function Counter(){
 //const [count, setCount] = useState(0)
  const [state, dispatch] = useReducer(reducer,0);

  return (
    <>
      {/* <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button> */}
        <button onClick={() => dispatch ({type: 'INCREMENT'})}> count is {state}</button>
    </>
  );
}