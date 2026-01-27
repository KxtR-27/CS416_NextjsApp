import { NextPage } from "next";
import { useEffect, useState } from "react";

const PageComponentWeather: NextPage = () => {
	interface WeatherProps {
		weather: string;
	}

	const WeatherComponent = ({ weather }: WeatherProps) => {
		const [count, setCount] = useState(0);

		useEffect(() => {
			setCount(1);
		}, []);

		return (
			<h1 onClick={() => setCount(count + 1)}>
				The weather is {weather}, and the counter shows {count}
			</h1>
		);
	};

	return <WeatherComponent weather="sunny" />;
};

export default PageComponentWeather;
