import { Form } from "react-router";
import { isRouteErrorResponse, useRouteError, Link, data } from "react-router";
import { Icon } from "../components/icon";

export function meta() {
  return [
    { title: "Weather App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({ request }) {
  let city = new URL(request.url).searchParams.get("city") || "Nairobi";

  let apiUrl = new URL("https://api.openweathermap.org/data/2.5/weather");

  apiUrl.searchParams.set("q", city);
  apiUrl.searchParams.set("units", "metric");
  apiUrl.searchParams.set("appid", process.env.OPENWEATHER_API_KEY);

  let res = await fetch(apiUrl);
  let weatherData = await res.json();
  console.log({ weatherData });

  if (weatherData.message) {
    throw data(weatherData.message, {
      status: 404,
      statusText: "Not Found",
    });
  }

  return weatherData;
}

export default function Home({ loaderData }) {
  let weather = loaderData;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-900">
      <div
        className="w-225 h-125 rounded-xl overflow-hidden flex shadow-2xl bg-cover bg-center"
        style={{ backgroundImage: "url('/Weather.jpeg')" }}
      >
        <div className="flex-1 p-8 flex flex-col justify-end text-white bg-black/30">
          <h1 className="text-7xl font-bold">
            {Math.round(weather.main.temp)} &deg;
          </h1>

          <div className="flex items-center gap-3 mt-2">
            <h2 className="text-2xl font-semibold">{weather.name}</h2>

            <p className="text-sm opacity-80">{weather.weather[0].main} ☁️</p>
          </div>
        </div>

        <div className="w-75 bg-white/10 backdrop-blur-sm text-white p-6 flex flex-col gap-6">
          <Form method="get" className="flex items-center justify-between">
            <input
              type="search"
              name="city"
              aria-label="Search Location"
              placeholder="Search Location..."
              className="bg-transparent border-b border-gray-300 outline-none text-sm w-full text-orange-100"
            />

            <button type="submit" className="bg-orange-500 px-4 py-3 ml-3">
              <img src="/search.svg" alt="A search icon" className="w-5" />
            </button>
          </Form>

          <div className="mt-10">
            <h3 className="text-md mb-4">Weather details</h3>

            <div className="flex flex-col gap-3">
              <div className="flex justify-between text-xs text-slate-200">
                <p>Cloudiness</p>
                <p>{weather.clouds.all}%</p>
              </div>

              <div className="flex justify-between text-xs text-slate-200">
                <p>Humidity</p>
                <p>{weather.main.humidity}%</p>
              </div>

              <div className="flex justify-between text-xs text-slate-200">
                <p>Wind</p>
                <p>{weather.wind.speed} km/hr</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <>
        <div className="flex flex-col items-center justify-center min-h-screen h-screen">
          <div className="w-full max-w-md flex flex-col items-center gap-4">
            <div className="w-24">
              <Icon />
            </div>
            <h1 className="text-5xl text-red-500 font-bold">
              {error.status} {error.statusText}
            </h1>
            <p>{error.data}</p>
          </div>
        </div>
      </>
    );
  } else if (error instanceof Error) {
    console.error(error);
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="w-full max-w-md flex flex-col items-center gap-4">
          <div className="w-24">
            <Icon />
          </div>

          <h1 className="text-5xl text-red-500 font-bold">Error</h1>
          <p>{error.message}</p>
          <Link to="/" className="bg-white text-black px-4 py-2 rounded">
            Go back to home
          </Link>
        </div>
      </div>
    );
  } else {
    return <h1>Unknown Error</h1>;
  }
}
{
  /* <p>The stack trace is:</p>
        <pre>{error.stack}</pre> */
}
