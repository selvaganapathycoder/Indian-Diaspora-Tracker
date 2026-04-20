import {MAP_STYLE} from '../actions/constants';

const initialState = {
  style: 'mapbox://styles/mapbox/dark-v10',
};

const mapStyleReducer = (state = initialState, action) => {
    switch (action.type) {
      case MAP_STYLE: {
        const newState = {
          ...state,
          style: action.payload.style,
        };
        return newState;
      }
      default:
        return state;
    }
  };
  
  export default mapStyleReducer;