import useForm from '../hooks/formHooks.jsx';
import { useUser } from '../hooks/apiHooks.jsx';

const RegisterForm = () => {
  const { postUser } = useUser();

  const initValues = {
    username: "",
    email: "",
    password: "",
  };

  const doRegister = async () => {
    console.log(inputs);
    try {
      const registerResult = await postUser(inputs);
      console.log('Register result:', registerResult);
      alert('Registration successful! You can now login.');
    } catch (error) {
      console.error('Registration failed:', error.message);
      alert('Registration failed: ' + error.message);
    }
  };

  const { inputs, handleInputChange, handleSubmit } = useForm(
    doRegister,
    initValues
  );

  console.log(inputs);

  return (
    <>
      <h1>Create Account</h1>
      <form onSubmit={handleSubmit} style={{maxWidth: 520}}>
        <div className="form-group" style={{marginBottom: 12}}>
          <label htmlFor="registeruser">Username</label>
          <input
            name="username"
            type="text"
            id="registeruser"
            placeholder="choose a username"
            onChange={handleInputChange}
            autoComplete="username"
            style={{width: '100%', padding: 8}}
          />
        </div>
        <div className="form-group" style={{marginBottom: 12}}>
          <label htmlFor="registeremail">Email</label>
          <input
            name="email"
            type="email"
            id="registeremail"
            placeholder="email@example.com"
            onChange={handleInputChange}
            autoComplete="email"
            style={{width: '100%', padding: 8}}
          />
        </div>
        <div className="form-group" style={{marginBottom: 12}}>
          <label htmlFor="registerpassword">Password</label>
          <input
            name="password"
            type="password"
            id="registerpassword"
            placeholder="choose a strong password"
            onChange={handleInputChange}
            autoComplete="new-password"
            style={{width: '100%', padding: 8}}
          />
        </div>
        <button type="submit" style={{padding: '8px 14px'}}>Create Account</button>
      </form>
    </>
  );
};

export default RegisterForm;
