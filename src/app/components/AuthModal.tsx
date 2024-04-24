import { useState } from 'react';
import supabase from '../../../lib/supabaseClient';
import Button from '@mui/joy/Button';
import { TextField } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';

export const handleLogout = async ({ closeDialog }: any) => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
        //setUser(null);  // Clear user context on successful logout
        closeDialog();
    } else {
        alert('Logout failed: ' + error.message);
    }
};

function AuthModal({ closeDialog }: any) {
    const { user }:any = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = async () => {
    const action = isLogin
      ? supabase.auth.signInWithPassword({ email, password })
      : supabase.auth.signUp({ email, password });

    if(!isLogin){
        if ((await action).data.user) {
            console.log('adding to db');
            
            await supabase
              .from('Users')
              .insert([
                { 
                user_id: (await action).data.user?.id, 
                email: (await action).data.user?.email, 
                first_name:'tester', 
                last_name:'testing', 
                contact_information: {
                    phone_number: '1234567890',
                    address: '1234 Test St',
                    city: 'Test City',
                    state: 'TS',
                    zip_code: '12345'
                }, 
                role:'agent_admin' }
              ]);
          }
    }

    const { error } = await action;
    if (!error) closeDialog();
    else{
        console.log(error);
        alert(error.message)
    };  // In production, replace this with better error handling.
  };

  return (
    <div>
      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
      />
      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
      />
      <Button onClick={handleAuth}>{isLogin ? 'Log In' : 'Sign Up'}</Button>
      <Button onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? 'Need an account? Sign Up' : 'Already have an account? Log In'}
      </Button>
      {user ? <Button onClick={handleLogout}>Log Out</Button> : null}
    </div>
  );
}

export default AuthModal;
