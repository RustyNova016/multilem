// import { createSlice } from '@reduxjs/toolkit';
// import { LemmyHttp } from 'lemmy-js-client';

// export const clientSlice = createSlice({
//     name: 'client',
//     initialState: {
//         client: undefined
//     },
//     reducers: {
//         add_instance: (state, action) => {
//             if (!state.client == undefined) {return}
//             state.client = new LemmyHttp(action)
//         }
//         increment: state => {
//             // Redux Toolkit allows us to write "mutating" logic in reducers. It
//             // doesn't actually mutate the state because it uses the Immer library,
//             // which detects changes to a "draft state" and produces a brand new
//             // immutable state based off those changes
//             state.value += 1;
//         },
//         decrement: state => {
//             state.value -= 1;
//         },
//         incrementByAmount: (state, action) => {
//             state.value += action.payload;
//         }
//     }
// });

// // Action creators are generated for each case reducer function
// export const { increment, decrement, incrementByAmount } = counterSlice.actions;

// export default counterSlice.reducer;