import { observer } from "mobx-react-lite"
import { ThemeProvider } from "../theme/ThemeContext.js"
import { InnerLayout } from "./InnerLayout.jsx"
import { SignInUpPresenter } from "../reactjs/signInUpPresenter.jsx"
import { reactiveModel } from "../mobxReactiveModel.js"


export default observer(
function RootLayout() {


    if (!reactiveModel.user) {
      return (
        <ThemeProvider>
          <SignInUpPresenter />
        </ThemeProvider>
      );
    }
  
  return (
    <ThemeProvider>
      <InnerLayout />
    </ThemeProvider>
  );
});
