import NavigationProvider from "./nav-provider";
import { ThemeProvider } from "./theme-provider";

export const Provider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <NavigationProvider>{children}</NavigationProvider>
    </ThemeProvider>
  );
};
