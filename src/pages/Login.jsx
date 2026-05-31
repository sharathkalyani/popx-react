import { useNavigate } from 'react-router-dom'
import InputField from '../components/InputField'
import Button from '../components/Button'

function Login() {
  const navigate = useNavigate()

  return (
    <div className="page">
      <h1>
        Signin to your
        <br />
        PopX account
      </h1>

      <p className="subtitle">
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>

      <InputField label="Email Address" placeholder="Enter email address" />
      <InputField label="Password" placeholder="Enter password" type="password" />

      <Button
        text="Login"
        bgColor="#CBCBCB"
        onClick={() => navigate('/account')}
      />
    </div>
  )
}

export default Login
