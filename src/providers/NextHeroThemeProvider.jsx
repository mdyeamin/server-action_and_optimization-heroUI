import { ThemeProvider } from "next-themes";

const NextHeroThemeProvider = ({ children }) => {
  return (
    <div>
      <ThemeProvider attribute="class" defaultTheme="light">
        {children}
      </ThemeProvider>
    </div>
  );
};

export default NextHeroThemeProvider;
