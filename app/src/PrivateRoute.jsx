import { Navigate } from 'react-router-dom';
import Cookie from './utils/cookie';

const PrivateRoute = ({ children }) => {
  const auth = Cookie.exists("token");
  // return auth ? children : <Navigate to="/" replace />;
  return children; 
};

export default PrivateRoute;