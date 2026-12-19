import picoStyles from "@picocss/pico/css/pico.red.min.css?url";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useRouteError,
  type LinksFunction,
} from "react-router";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: picoStyles },
];

export default function App() {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <Outlet />
        <ScrollRestoration />
        <Scripts />
        {/* Cloudflare Web Analytics. Automatic injection doesn't apply to
            Worker responses, so the beacon is added here. The token is public. */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "dc81b4e6cf9d473c989c166d7c5bdd8c"}'
        />
      </body>
    </html>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  const title = notFound ? "Page not found" : "Something went wrong";

  if (!notFound) {
    console.error(error);
  }

  return (
    <html lang="en" data-theme="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{`${title} - Nicholas Ferrara`}</title>
        <meta name="robots" content="noindex" />
        <Links />
      </head>
      <body>
        <main className="container" style={{ paddingTop: "2rem" }}>
          <h1>{title}</h1>
          <p>
            {notFound
              ? "The page you are looking for does not exist."
              : "Please try again in a moment."}
          </p>
          <p>
            <a href="/">Go to the home page</a>
          </p>
        </main>
        <Scripts />
      </body>
    </html>
  );
}
