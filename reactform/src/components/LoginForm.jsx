import useForm from '../hooks/formHooks.jsx';
import { useAuthentication } from '../hooks/apiHooks.jsx';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const navigate = useNavigate();
  const { postLogin } = useAuthentication();

  const initValues = {
    username: "",
    password: "",
  };

  const doLogin = async () => {
    console.log(inputs);
    try {
      const loginResult = await postLogin(inputs);
      console.log('Login result:', loginResult);

      if (loginResult.token) {
        localStorage.setItem('token', loginResult.token);
        navigate('/');
      }
    } catch (error) {
      console.error('Login failed:', error.message);
      alert('Login failed: ' + error.message);
    }
  };

  const { inputs, handleInputChange, handleSubmit } = useForm(
    doLogin,
    initValues
  );

  console.log(inputs);

  return (
    <>
      <h1>Sign In</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: 420 }}>
        <div className="form-group" style={{ marginBottom: 12 }}>
          <label htmlFor="loginuser">Username</label>
          <input
            name="username"
            type="text"
            id="loginuser"
            placeholder="your username"
            onChange={handleInputChange}
            autoComplete="username"
            className="form-input"
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div className="form-group" style={{ marginBottom: 12 }}>
          <label htmlFor="loginpassword">Password</label>
          <input
            name="password"
            type="password"
            id="loginpassword"
            placeholder="your password"
            onChange={handleInputChange}
            autoComplete="current-password"
            className="form-input"
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <button type="submit" style={{ padding: '8px 14px' }}>
          Sign In
        </button>
      </form>
    </>
  );
};

export default LoginForm;
