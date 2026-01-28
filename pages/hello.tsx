import { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

import styles from "@/styles/hello.module.css";

const Hello: NextPage = () => {
	return (
		<div className={styles.page}>
			<Head>
				<title>Hello World Page</title>
				<meta property="og:title" content="Hello World" key="title" />
			</Head>
			<p>Hello World!</p>
			<div className="anchor-vs-Link">
				<a className={styles.anchor} href="https://ign.com" target="_blank">
					external link
				</a>
				<p>And the link for an </p>
				<Link className={styles.Link} href="/components/weather">
					internal page
				</Link>
			</div>
			<Image src="/vercel.svg" alt="Vercel Logo" width={72} height={16} />
		</div>
	);
};

export default Hello;
