import { configureStore } from '@reduxjs/toolkit';
import exampleUpdateReducer, { ExampleState } from './ExampleSlice';

export interface RootState {
  exampleUpdate: ExampleState;
}

export const store = configureStore({
  reducer: {
    exampleUpdate: exampleUpdateReducer,
  },
});
