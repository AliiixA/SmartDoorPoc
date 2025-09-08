import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import App from './App';
import ReactDOM from 'react-dom/client';
import './index.css';
import './App.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider theme={theme}>
    <App />
  </ThemeProvider>
);
