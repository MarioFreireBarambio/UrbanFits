import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import '@fortawesome/fontawesome-free/css/fontawesome.css';
import '@fortawesome/fontawesome-free/css/solid.css';
import 'bootstrap';
import 'bootstrap/dist/css/bootstrap.css';
import app from './modules/app';

import backend, { NetworkError } from './backend';
import { App } from './modules/app';
import store from './store';
import './styles.css';

/* Configure backend proxy. */
backend.init(() => store.dispatch(app.actions.error(new NetworkError())));

/* Render application. */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);