import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

function Welcome() {
  const navigate = useNavigate()

  return (
    <div className="welcome-page">
      <div>
        <h1>Welcome to PopX</h1>
        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>
      </div>

      <div className="btn-group">
        <Button
          text="Create Account"
          bgColor="#6C25FF"
          onClick={() => navigate('/signup')}
        />
        <Button
          text="Already Registered? Login"
          bgColor="#cebafb"
          color="#1D1D1D"
          onClick={() => navigate('/login')}
        />
      </div>
    </div>
  )
}

export default Welcome
