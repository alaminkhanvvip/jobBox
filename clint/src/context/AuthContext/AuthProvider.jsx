import React, { useEffect } from 'react';
import AuthContext from './AuthContext';
import auth from './../../Firebase/firebase.init';
import { createUserWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';

function AuthProvider({ children }) {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  useEffect(() => {
    const unsubscribed = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      console.log('state capture', currentUser);
      setLoading(false);
    });

    return () => unsubscribed();
  }, []);

  const authInfo = {
    user,
    loading,
    createUser,
  };
  return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
