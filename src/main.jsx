import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createStore } from 'redux';

const reducerData = (state = 0, action) => {
  switch (action.type) {
       case 'INCREMENT':
       return state + action.payload;

    case 'DECREMENT':
      if (action.payload > state) {
        return (state = "olmaz");
      } else {
        return state - 1;
      }
   
    default:
      return state;
  }
};

const incrementAction = (count) => ({
  type: 'INCREMENT',
  payload: count,
});

const decrementAction = (count) => ({
  type: 'DECREMENT',
  payload: count,
});

const store = createStore(reducerData);

store.subscribe(() => {
  console.log(store.getState());
});


store.dispatch(incrementAction(20));
store.dispatch(decrementAction(40));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>Hello Redux</h1>
  </StrictMode>
);