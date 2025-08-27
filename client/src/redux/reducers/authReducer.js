import { LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT, SET_ACCESS_TOKEN, SET_LOADING, SET_USER } from "../types/authTypes";

const initialState = {
  accessToken: null,
  user:null,
  loading: true,
  error: null, // optional, to store error messages
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_LOADING:
      return { ...state, loading: action.payload };
    case SET_ACCESS_TOKEN:
      return { ...state, accessToken: action.payload, loading: false };
    case LOGIN_SUCCESS:
      return { ...state, accessToken: action.payload, loading: false, error: null };
    case LOGIN_FAILURE:
      return { ...state, accessToken: null, loading: false, error: action.payload };
     case SET_USER:
      return { ...state, user: action.payload };
    case LOGOUT:
      return { ...state, accessToken: null,user:null, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default authReducer;
