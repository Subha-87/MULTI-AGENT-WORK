export const instant = false;
import Client from "./Client"
import LoginPage from "./LoginPage";
export default function Page() {
  return (
    <div>
      <h1>Welcome Back</h1>
      <p>Login to continue</p>

      {/* Firebase Login Component */}
      <LoginPage/>
    </div>
  );
}
