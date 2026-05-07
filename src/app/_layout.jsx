import { observer } from "mobx-react-lite"
import { ThemeProvider } from "../theme/ThemeContext.js"
import { InnerLayout } from "./InnerLayout.jsx"
import { SignInUpView } from "../views/signInUpView.jsx"
import { reactiveModel } from "../mobxReactiveModel.js"


export default observer(
function RootLayout() {


    if (!reactiveModel.user) {
      return (
        <ThemeProvider>
          <SignInUpView />
        </ThemeProvider>
      );
    }
  
  return (
    <ThemeProvider>
      <InnerLayout />
    </ThemeProvider>
  );
});
