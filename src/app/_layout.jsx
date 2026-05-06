import { observer } from "mobx-react-lite";
import { ThemeProvider } from "../theme/ThemeContext.js";
import { InnerLayout } from "./InnerLayout.jsx";

export default observer(function RootLayout() {
  return (
    <ThemeProvider>
      <InnerLayout />
    </ThemeProvider>
  );
});
