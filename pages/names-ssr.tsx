import { GetServerSideProps, InferGetServerSidePropsType, NextPage } from "next";
import { fetchNames, user } from "./util/fetch-names";

const NamesSSR: NextPage = ({ names }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
	const output = names.map((item: user, index: number) => {
		return (
			<li key={`name-${index}`}>
				{item.id} : {item.name}
			</li>
		);
	});

	return <ul>{output}</ul>;
};

const getServerSideProps: GetServerSideProps = async _context => {
	const names = await fetchNames();

	return {
		props: {
			names,
		},
	};
};

export default NamesSSR;
export { getServerSideProps };
