import { NextPage } from "next";
import Head from "next/head";

const Hello: NextPage = () => {
	return (
		<>
			<Head>
				<title>Hello World Page</title>
				<meta property="og:title" content="Hello World" key="title" />
			</Head>
			<p>Hello World!</p>
		</>
	);
};

export default Hello;
