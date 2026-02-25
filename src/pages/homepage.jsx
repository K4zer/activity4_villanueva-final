import { useEffect } from 'react';

function HomePage() {
  // Set document title when component mounts
  useEffect(() => {
    document.title = 'Home';
  }, []);

  return (
    <div>
        <h1>Welcome to the Price Checker App</h1>

      <section>
        <h2>Core React Concepts</h2>

        <h3>Conditional Rendering</h3>
        <p>
          Conditional rendering in React allows you to render different UI elements based on certain conditions.
        </p>

        <h3>useEffect Hook</h3>
        <p>
          The useEffect hook is used to perform side effects in functional components.
        </p>
      </section>

      <section>
        <h2>React Router Components</h2>
        <p>
          React Router provides components for handling navigation in single-page applications:
        </p>
        <ul>
          <li><strong>BrowserRouter:</strong> Uses the HTML5 history API to keep the UI in sync with the URL</li>
          <li><strong>Routes:</strong> Container for Route components, renders the first Route that matches the current location</li>
          <li><strong>Route:</strong> Defines a path and the component to render when that path matches</li>
          <li><strong>Link:</strong> Provides navigation to different routes without causing a full page reload</li>
          <li><strong>Outlet:</strong> Renders the matched child route component in a parent route</li>
        </ul>
      </section>
    </div>
  );
}

export default HomePage;